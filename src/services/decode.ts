import { MOCK_WOD_JSON, MOCK_WOD_JSON_2 } from "../data/mockWod";
import { WodJsonBrutSchema } from "../schemas";
import { ficheOuAlias, trouverTerme } from "./dictionary";
import { enrichirFormat } from "./format";
import { marquerSeed, sauvegarderWod, estSeed } from "./storage";
import type { WodDecode, WodJsonBrut } from "../types";

export const ETAPES_ANALYSE = [
  { id: "image", label: "Analyse de l'image" },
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

/**
 * Stub du backend : dans la vraie version, la photo est envoyée à un modèle
 * vision (route API) qui renvoie le JSON brut du WOD. Ici, on simule la
 * latence réseau et on renvoie un WOD d'exemple, en alternance pour varier.
 */
async function appelBackendStub(photoUri: string): Promise<WodJsonBrut> {
  void photoUri;
  await delai(900 + Math.random() * 500);
  const seeded = await estSeed();
  return seeded ? MOCK_WOD_JSON_2 : MOCK_WOD_JSON;
}

export function enrichirWod(
  brut: WodJsonBrut,
  opts: { id: string; dateScan: string; photoUri: string | null },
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
  };
}

export class ErreurDecodage extends Error {}

/**
 * Pipeline complet : photo -> modèle vision (stub) -> JSON validé (Zod)
 * -> enrichissement éditorial (fiches locales) -> persistance locale.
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
  const brut = await appelBackendStub(photoUri);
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
  });
  await delai(550);

  await marquerSeed();
  await sauvegarderWod(wod);
  return wod;
}

export function nouveauSessionId(): string {
  return nouvelId();
}
