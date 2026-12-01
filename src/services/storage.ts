import AsyncStorage from "@react-native-async-storage/async-storage";
import type { FeedbackCorrection, Profil, WodDecode } from "../types";

const K_WODS = "wodlens:wods";
const K_PROFIL = "wodlens:profil";
const K_FEEDBACK = "wodlens:feedback";
const K_SEED = "wodlens:seeded";

export async function listerWods(): Promise<WodDecode[]> {
  const raw = await AsyncStorage.getItem(K_WODS);
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw) as WodDecode[];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export async function sauvegarderWod(wod: WodDecode): Promise<void> {
  const wods = await listerWods();
  wods.unshift(wod);
  await AsyncStorage.setItem(K_WODS, JSON.stringify(wods.slice(0, 50)));
}

export async function trouverWod(id: string): Promise<WodDecode | null> {
  const wods = await listerWods();
  return wods.find((w) => w.id === id) ?? null;
}

export async function mettreAJourWod(wod: WodDecode): Promise<void> {
  const wods = await listerWods();
  const i = wods.findIndex((w) => w.id === wod.id);
  if (i >= 0) wods[i] = wod;
  else wods.unshift(wod);
  await AsyncStorage.setItem(K_WODS, JSON.stringify(wods.slice(0, 50)));
}

export async function marquerSeed(): Promise<void> {
  await AsyncStorage.setItem(K_SEED, "1");
}

export async function estSeed(): Promise<boolean> {
  return (await AsyncStorage.getItem(K_SEED)) === "1";
}

export async function getProfil(): Promise<Profil> {
  const defaut: Profil = { niveau: "débutant", tailleTexte: "normal" };
  const raw = await AsyncStorage.getItem(K_PROFIL);
  if (raw) {
    try {
      return { ...defaut, ...(JSON.parse(raw) as Partial<Profil>) };
    } catch {
      // ignore
    }
  }
  return defaut;
}

export async function setProfil(profil: Profil): Promise<void> {
  await AsyncStorage.setItem(K_PROFIL, JSON.stringify(profil));
}

export async function ajouterFeedback(f: FeedbackCorrection): Promise<void> {
  const raw = await AsyncStorage.getItem(K_FEEDBACK);
  const arr: FeedbackCorrection[] = raw ? JSON.parse(raw) : [];
  arr.unshift(f);
  await AsyncStorage.setItem(K_FEEDBACK, JSON.stringify(arr.slice(0, 100)));
}
