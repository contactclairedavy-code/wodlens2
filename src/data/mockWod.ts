import type { WodJsonBrut } from "../types";

export const MOCK_WOD_JSON: WodJsonBrut = {
  format: { type: "AMRAP", duration: 18 },
  exercices: [
    { raw: "12 T2B", slug: "toes-to-bar", reps: 12, charge: null, confiance: 0.94 },
    { raw: "15 WB 9 kg", slug: "wall-ball", reps: 15, charge: "9 kg", confiance: 0.91 },
    { raw: "200 m run", slug: "run", reps: 200, charge: "m", confiance: 0.88 },
  ],
  termes_non_reconnus: ["EM0M"],
  texte_brut:
    "WOD — AMRAP 18'\n12 T2B\n15 WB 9 kg\n200 m run\nEM0M = toutes les minutes",
};

export const MOCK_WOD_JSON_2: WodJsonBrut = {
  format: { type: "FOR_TIME", timeCap: 12 },
  exercices: [
    { raw: "21-15-9 THR 40 kg", slug: "thruster", reps: "21-15-9", charge: "40 kg", confiance: 0.9 },
    { raw: "21-15-9 PU", slug: "pull-up", reps: "21-15-9", charge: null, confiance: 0.93 },
  ],
  termes_non_reconnus: [],
  texte_brut: "FOR TIME — cap 12'\n21-15-9 thrusters 40 kg\n21-15-9 pull-ups",
};
