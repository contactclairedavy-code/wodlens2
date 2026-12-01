import type { TailleTexte } from "./types";

export const colors = {
  bg: "#0B0D12",
  bgElevated: "#10131A",
  card: "#161A23",
  cardBorder: "#242B3A",
  text: "#F4F5F7",
  textMuted: "#98A2B3",
  accent: "#FF6A1A",
  accentSoft: "rgba(255,106,26,0.14)",
  success: "#34D399",
  warning: "#FBBF24",
  danger: "#F87171",
  info: "#60A5FA",
} as const;

export const spacing = {
  xs: 4,
  s: 8,
  m: 12,
  l: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  s: 8,
  m: 12,
  l: 16,
  xl: 24,
  pill: 999,
} as const;

const FONT_SIZES_BASE = {
  xs: 14,
  s: 16,
  m: 18,
  l: 23,
  xl: 30,
  xxl: 36,
} as const;

export type FontSizeKey = keyof typeof FONT_SIZES_BASE;

export const fontSizes: Record<FontSizeKey, number> = { ...FONT_SIZES_BASE };

export const TAILLE_SCALES: Record<TailleTexte, number> = {
  petit: 0.88,
  normal: 1,
  grand: 1.18,
};

export function applyTailleTexte(taille: TailleTexte): void {
  const scale = TAILLE_SCALES[taille];
  (Object.keys(FONT_SIZES_BASE) as FontSizeKey[]).forEach((k) => {
    fontSizes[k] = Math.round(FONT_SIZES_BASE[k] * scale);
  });
}
