import { z } from "zod";

export const WodFormatBrutSchema = z.object({
  type: z.enum([
    "AMRAP",
    "EMOM",
    "FOR_TIME",
    "RFT",
    "TABATA",
    "CHIPPER",
    "LADDER",
    "AUTRE",
  ]),
  duration: z.number().int().positive().optional(),
  rounds: z.number().int().positive().optional(),
  timeCap: z.number().int().positive().optional(),
  repScheme: z.array(z.number().int().positive()).optional(),
});

export const ExerciceBrutSchema = z.object({
  raw: z.string().min(1),
  slug: z.string().optional().default(""),
  reps: z.union([z.number(), z.string()]).optional(),
  charge: z.string().nullable().optional(),
  confiance: z.number().min(0).max(1),
});

export const WodJsonBrutSchema = z.object({
  format: WodFormatBrutSchema,
  exercices: z.array(ExerciceBrutSchema).min(1),
  termes_non_reconnus: z.array(z.string()).optional(),
  texte_brut: z.string().optional(),
});

export type WodJsonBrutValide = z.infer<typeof WodJsonBrutSchema>;
