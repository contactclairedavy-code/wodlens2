// WODLens — backend de décodage local (dev).
// Reçoit une photo du tableau (base64), l'envoie à un modèle de vision Mistral,
// et renvoie un WOD structuré en JSON strict.
//
// Lancement :
//   1. Créer un fichier .env à la racine du projet :  MISTRAL_API_KEY=ta_cle
//      (clé gratuite sur https://console.mistral.ai → API Keys ; ne JAMAIS committer .env)
//   2. node server/decode.mjs        (écoute sur 0.0.0.0:3000, joignable depuis le téléphone en Wi-Fi)
//   3. Mode démo sans clé :  DECODE_MOCK=1 node server/decode.mjs
//
// En production : porter ce handler dans une fonction serverless (Vercel / Cloudflare Worker)
// avec la même logique + cache par hash persistant (Redis/DB) et quota par utilisateur.
import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Charge .env (sans dépendance)
if (existsSync(path.join(__dirname, "..", ".env"))) {
  for (const line of readFileSync(path.join(__dirname, "..", ".env"), "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const PORT = Number(process.env.PORT || 3000);
const API_KEY = process.env.MISTRAL_API_KEY || "";
const MOCK = process.env.DECODE_MOCK === "1" || !API_KEY;
// Pixtral est retiré de l'API Mistral en 2026 : on essaie les modèles vision actuels,
// du plus économique au plus puissant. Surcharge possible via VISION_MODEL=...
const MODEL_CANDIDATES = process.env.VISION_MODEL
  ? [process.env.VISION_MODEL]
  : ["mistral-small-latest", "ministral-14b-latest", "mistral-large-latest"];
const MISTRAL_URL = "https://api.mistral.ai/v1/chat/completions";

const context = JSON.parse(readFileSync(path.join(__dirname, "wodlens-context.json"), "utf8"));
const slugsList = context.slugs
  .map((s) => `- ${s.slug} (${s.nomEn} / ${s.nomFr})${s.alias?.length ? ` — alias: ${s.alias.join(", ")}` : ""}`)
  .join("\n");
const termesList = context.termes.join(", ");

const SYSTEM_PROMPT = `Tu es WODLens, un extracteur expert de tableaux de WOD CrossFit écrits à la main (craie ou marqueur) sur un tableau blanc, parfois en colonnes, parfois inclinés.

Lis l'image et renvoie UNIQUEMENT un objet JSON strict (aucun texte avant/après, pas de markdown), conforme à ce schéma :
{
  "format": {
    "type": "AMRAP" | "EMOM" | "FOR_TIME" | "RFT" | "TABATA" | "CHIPPER" | "LADDER" | "AUTRE",
    "duration"?: number,      // minutes, ex. "AMRAP 40'" -> 40
    "rounds"?: number,        // ex. "5 RFT" -> 5
    "timeCap"?: number,       // minutes, ex. "cap 15'" ou "time cap 15" -> 15
    "repScheme"?: number[]    // ex. "21-15-9" -> [21,15,9]
  },
  "exercices": [
    { "raw": string,          // texte exact de la ligne lue
      "slug": string,         // slug connu (voir liste) en kebab-case
      "reps"?: number | string, // nombre, ou schéma "21-15-9", ou distance "400 m"
      "charge"?: string | null, // ex. "24 kg", "40 lb", "9 kg", "60 cm", "m", "cal"
      "confiance": number     // 0..1 selon la lisibilité de la ligne
    }
  ],
  "termes_non_reconnus"?: string[],  // abréviations lues mais hors liste connue
  "texte_brut"?: string              // transcription complète du tableau
}

Règles de décodage :
- LIRE D'ABORD L'EN-TÊTE DU TABLEAU (titre en haut, souvent « WOD », « AMRAP 40' », « FOR TIME », « EMOM 20 »...). Le format et sa durée viennent de là, PAS des lignes d'exercices. Ne jamais déduire le format d'un nombre de reps.
- "AMRAP 40'" ou "max tours en 40 min" -> type AMRAP, duration 40. Ne confonds JAMAIS avec un for time. "40" se lit quarante, pas 6.
- "For time", "chronométré", "le plus vite possible" -> FOR_TIME. "cap 15'" / "time cap 15 min" -> timeCap 15.
- "EMOM 12", "OTM 12", "every 12 min" -> EMOM, duration 12. "E2MOM" -> EMOM avec duration = nombre de minutes totales si lisible.
- "5 RFT", "3 rounds for time" -> RFT, rounds 5 (ou 3).
- "21-15-9" -> repScheme [21,15,9] (LADDER si c'est toute la structure).
- Tabata -> TABATA. Longue liste d'exercices en un seul passage -> CHIPPER.
- Si AUCUN format n'est écrit sur le tableau (pas d'en-tête AMRAP/EMOM/For Time/RFT/Tabata) : type "AUTRE" et OMets le champ duration (ne devine pas).
- Chaque ligne d'exercice du tableau -> UN objet dans "exercices", dans l'ordre de lecture.
- reps : nombre simple ("12 T2B" -> 12), schéma ("21-15-9"), ou unité cardio ("400 m run" -> reps 400, charge "m" ; "15 cal row" -> reps 15, charge "cal").
- charge : garde l'unité telle quelle ("24 kg", "40 lb", "9 kg", "60 cm box").
- slug : choisis UNIQUEMENT dans la liste ci-dessous (kebab-case exact). Les alias sont acceptés.
- Si AUCUN slug ne correspond vraiment (exercice absent de la liste, ex. Russian Twist) : mets "slug": "" (chaîne VIDE) et confiance <= 0.5. NE FORCE JAMAIS un slug approchant (ne mappe pas Russian Twist sur ghd-sit-up). Le client gérera les exercices inconnus autrement.
- termes_non_reconnus : toute abréviation lue qui n'est PAS dans la liste des abréviations connues.

Slugs connus (exercice - slug - alias) :
${slugsList}

Abréviations connues : ${termesList}`;

const DEMO_WOD = {
  format: { type: "AMRAP", duration: 20 },
  exercices: [
    { raw: "10 T2B", slug: "toes-to-bar", reps: 10, charge: null, confiance: 0.94 },
    { raw: "15 KBS 24 kg", slug: "kettlebell-swing", reps: 15, charge: "24 kg", confiance: 0.93 },
    { raw: "12 WB 9 kg", slug: "wall-ball", reps: 12, charge: "9 kg", confiance: 0.91 },
  ],
  termes_non_reconnus: [],
  texte_brut: "WOD — AMRAP 20' (mode démo, backend IA non configuré)\n10 T2B\n15 KBS 24 kg\n12 WB 9 kg",
};

const cache = new Map(); // hash image -> réponse (évite les appels payants répétés)

function send(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" });
  res.end(body);
}

async function callVisionOnce(model, imageBase64, mimeType, signal) {
  const resp = await fetch(MISTRAL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: [
            { type: "text", text: "Décode ce tableau de WOD. Réponds UNIQUEMENT en JSON strict selon le schéma demandé." },
            { type: "image_url", image_url: { url: `data:${mimeType};base64,${imageBase64}` } },
          ],
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0,
      max_tokens: 2000,
    }),
    signal,
  });
  if (!resp.ok) {
    const txt = await resp.text();
    const err = new Error(`Mistral ${resp.status} (${model}): ${txt.slice(0, 300)}`);
    err.status = resp.status;
    err.invalidModel = resp.status === 400 && txt.includes("Invalid model");
    throw err;
  }
  const data = await resp.json();
  const content = data.choices?.[0]?.message?.content ?? "";
  return { wod: JSON.parse(content), model };
}

async function callVision(imageBase64, mimeType) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 90000);
  try {
    let lastErr;
    for (const model of MODEL_CANDIDATES) {
      try {
        return await callVisionOnce(model, imageBase64, mimeType, controller.signal);
      } catch (e) {
        lastErr = e;
        if (!e.invalidModel) throw e; // vraie erreur (clé, quota, image) : on ne réessaie pas
        console.log(`[decode] modèle ${model} invalide, essai du suivant...`);
      }
    }
    throw lastErr;
  } finally {
    clearTimeout(timer);
  }
}

const server = createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    res.end();
    return;
  }

  if (req.method === "GET" && req.url === "/health") {
    send(res, 200, { ok: true, models: MODEL_CANDIDATES, mock: MOCK, keyConfigured: Boolean(API_KEY), cacheSize: cache.size });
    return;
  }

  if (req.method === "POST" && req.url === "/decode") {
    let body = "";
    for await (const chunk of req) body += chunk;
    if (body.length > 15 * 1024 * 1024) return send(res, 413, { error: "Image trop lourde (>15 Mo)" });
    let payload;
    try {
      payload = JSON.parse(body);
    } catch {
      return send(res, 400, { error: "JSON invalide" });
    }
    const { imageBase64, mimeType = "image/jpeg" } = payload;
    if (!imageBase64 || typeof imageBase64 !== "string") {
      return send(res, 400, { error: "imageBase64 requis" });
    }
    const hash = createHash("sha256").update(imageBase64).digest("hex");
    if (cache.has(hash)) {
      console.log(`[decode] cache hit ${hash.slice(0, 12)}`);
      return send(res, 200, { wod: cache.get(hash), cached: true, mock: MOCK });
    }
    try {
      const result = MOCK ? { wod: structuredClone(DEMO_WOD), model: "mock" } : await callVision(imageBase64, mimeType);
      cache.set(hash, result.wod);
      if (cache.size > 200) cache.delete(cache.keys().next().value);
      console.log(`[decode] ok (${result.model}) ${hash.slice(0, 12)} — ${result.wod.exercices?.length ?? 0} exercices`);
      send(res, 200, { wod: result.wod, cached: false, mock: MOCK, model: result.model });
    } catch (e) {
      console.error("[decode] erreur:", e.message);
      send(res, 502, { error: `Échec du décodage IA: ${e.message}` });
    }
    return;
  }

  send(res, 404, { error: "Not found" });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`WODLens decode server sur http://0.0.0.0:${PORT}`);
  console.log(`  modèles (essayés dans l'ordre): ${MODEL_CANDIDATES.join(", ")} | mock: ${MOCK ? "OUI (DECODE_MOCK ou pas de clé)" : "non"} | clé: ${API_KEY ? "configurée" : "ABSENTE"}`);
  if (MOCK) console.log("  → crée un .env avec MISTRAL_API_KEY=... (console.mistral.ai) pour le vrai décodage");
});
