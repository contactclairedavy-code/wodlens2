import Constants from "expo-constants";
import { File } from "expo-file-system/next";
import { Platform } from "react-native";
import { MOCK_WOD_JSON, MOCK_WOD_JSON_2 } from "../data/mockWod";
import { WodJsonBrutSchema } from "../schemas";
import { ficheOuAlias, trouverTerme } from "./dictionary";
import { enrichirFormat } from "./format";
import { getProfil, marquerSeed, sauvegarderWod, estSeed } from "./storage";
import type { WodDecode, WodJsonBrut } from "../types";

export const ETAPES_ANALYSE = [
  { id: "image", label: "Lecture de la photo (vision IA)" },
  { id: "termes", label: "Reconnaissance des termes" },
  { id: "videos", label: "Recherche des vidéos" },
  { id: "adaptations", label: "Génération des adaptations" },
] as const;

export type EtapeAnalyse = (typeof ETAPES_ANALYSE)[number]["id"];

function delai(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

function nouvelId(): string {
  return `wod_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

async function backendBaseUrl(): Promise<string> {
  const p = await getProfil();
  const manuel = p.backendUrl?.trim();
  if (manuel) return manuel.replace(/\/$/, "");
  const override = process.env.EXPO_PUBLIC_DECODE_API_URL;
  if (override) return override.replace(/\/$/, "");
  const hostUri = Constants.expoConfig?.hostUri ?? "";
  const host = hostUri.split(":")[0] || "localhost";
  return `http://${host}:3000`;
}

const B64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function base64Encode(bytes: Uint8Array): string {
  let out = "";
  const len = bytes.length;
  for (let i = 0; i < len; i += 3) {
    const b0 = bytes[i];
    const b1 = i + 1 < len ? bytes[i + 1] : 0;
    const b2 = i + 2 < len ? bytes[i + 2] : 0;
    out += B64_CHARS[b0 >> 2];
    out += B64_CHARS[((b0 & 0x03) << 4) | (b1 >> 4)];
    out += i + 1 < len ? B64_CHARS[((b1 & 0x0f) << 2) | (b2 >> 6)] : "=";
    out += i + 2 < len ? B64_CHARS[b2 & 0x3f] : "=";
  }
  return out;
}

async function lireImageBase64(uri: string): Promise<{ base64: string; mimeType: string }> {
  if (Platform.OS === "web") {
    const resp = await fetch(uri);
    const blob = await resp.blob();
    const buf = new Uint8Array(await blob.arrayBuffer());
    return { base64: base64Encode(buf), mimeType: blob.type || "image/jpeg" };
  }
  const file = new File(uri);
  const buf = new Uint8Array(await file.arrayBuffer());
  return { base64: base64Encode(buf), mimeType: "image/jpeg" };
}

interface ReponseBackend {
  wod: WodJsonBrut;
  source: "api" | "mock";
}

/**
 * Appelle le backend de décodage (server/decode.mjs sur le réseau local, ou
 * EXPO_PUBLIC_DECODE_API_URL en prod). Si le backend est indisponible ou en
 * erreur, retombe sur le WOD mock et marque source = "mock".
 */
async function appelBackend(photoUri: string): Promise<ReponseBackend> {
  const base = await backendBaseUrl();
  try {
    const { base64, mimeType } = await lireImageBase64(photoUri);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 45000);
    let resp: Response;
    try {
      resp = await fetch(`${base}/decode`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: base64, mimeType }),
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = (await resp.json()) as { wod?: WodJsonBrut; mock?: boolean };
    if (!data.wod || typeof data.wod !== "object") throw new Error("Réponse invalide");
    return { wod: data.wod, source: data.mock ? "mock" : "api" };
  } catch (e) {
    console.warn(`Backend IA indisponible (${base}), fallback mock:`, e);
    await delai(400);
    const seeded = await estSeed();
    return { wod: seeded ? MOCK_WOD_JSON_2 : MOCK_WOD_JSON, source: "mock" };
  }
}

export function enrichirWod(
  brut: WodJsonBrut,
  opts: { id: string; dateScan: string; photoUri: string | null; source: "api" | "mock" },
): WodDecode {
  const exercices = brut.exercices.map((e) => {
    const fiche = ficheOuAlias(e.slug, e.raw);
    if (!fiche && !brut.termes_non_reconnus?.includes(e.raw)) {
      brut.termes_non_reconnus = [...(brut.termes_non_reconnus ?? []), e.raw];
    }
    return { ...e, fiche };
  });

  const termes = (brut.termes_non_reconnus ?? []).map((raw) => {
    const t = trouverTerme(raw);
    return { raw, signification: t ? `${t.abrev} — ${t.signification}` : null };
  });

  const confianceMoyenne =
    brut.exercices.reduce((acc, e) => acc + e.confiance, 0) /
    Math.max(1, brut.exercices.length);

  return {
    id: opts.id,
    dateScan: opts.dateScan,
    photoUri: opts.photoUri,
    format: enrichirFormat(brut.format),
    exercices,
    termes,
    texteBrut: brut.texte_brut ?? null,
    confianceMoyenne,
    source: opts.source,
  };
}

export class ErreurDecodage extends Error {}

/**
 * Pipeline complet : photo -> backend vision (JSON) -> validation Zod ->
 * enrichissement éditorial (fiches locales) -> persistance locale.
 * `onEtape` est appelé à chaque étape pour l'écran d'analyse.
 */
export async function runPipeline(
  photoUri: string,
  onEtape?: (etape: EtapeAnalyse, index: number) => void,
): Promise<WodDecode> {
  const id = nouvelId();
  onEtape?.("image", 0);
  await delai(650);

  onEtape?.("termes", 1);
  const { wod: brut, source } = await appelBackend(photoUri);
  const valide = WodJsonBrutSchema.safeParse(brut);
  if (!valide.success) {
    throw new ErreurDecodage("Le JSON retourné ne respecte pas le schéma attendu.");
  }
  await delai(650);

  onEtape?.("videos", 2);
  await delai(600);

  onEtape?.("adaptations", 3);
  const wod = enrichirWod(valide.data, {
    id,
    dateScan: new Date().toISOString(),
    photoUri,
    source,
  });
  await delai(550);

  await marquerSeed();
  await sauvegarderWod(wod);
  return wod;
}

export function nouveauSessionId(): string {
  return nouvelId();
}
