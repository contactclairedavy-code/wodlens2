import { EXERCICES, ficheParSlug } from "../data/exercices";
import { TERRMES } from "../data/termes";
import type { ExerciceFiche, Terme } from "../types";

export function normaliser(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9&+]/g, "");
}

export function rechercherTermes(query: string): Terme[] {
  const q = normaliser(query);
  if (!q) return TERRMES;
  return TERRMES.filter(
    (t) =>
      normaliser(t.abrev).includes(q) ||
      normaliser(t.signification).includes(q),
  );
}

export function trouverTerme(raw: string): Terme | undefined {
  const n = normaliser(raw);
  return TERRMES.find((t) => normaliser(t.abrev) === n);
}

export function trouverFiche(raw: string): ExerciceFiche | undefined {
  const n = normaliser(raw);
  if (!n) return undefined;
  return EXERCICES.find(
    (e) =>
      normaliser(e.slug) === n ||
      normaliser(e.nomEn) === n ||
      normaliser(e.nomFr) === n ||
      e.alias.some((a) => normaliser(a) === n),
  );
}

export function ficheOuAlias(slug: string, raw: string): ExerciceFiche | null {
  return ficheParSlug(slug) ?? trouverFiche(raw) ?? null;
}
