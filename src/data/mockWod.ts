import type { WodJsonBrut } from "../types";

export const MOCK_WOD_JSON: WodJsonBrut = {
  format: { type: "AMRAP", duration: 20 },
  exercices: [
    { raw: "10 T2B", slug: "toes-to-bar", reps: 10, charge: null, confiance: 0.94 },
    { raw: "15 KBS 24 kg", slug: "kettlebell-swing", reps: 15, charge: "24 kg", confiance: 0.93 },
    { raw: "12 WB 9 kg", slug: "wall-ball", reps: 12, charge: "9 kg", confiance: 0.91 },
    { raw: "10 burpees", slug: "burpee", reps: 10, charge: null, confiance: 0.9 },
    { raw: "400 m run", slug: "run", reps: 400, charge: "m", confiance: 0.88 },
    { raw: "8 pull-ups", slug: "pull-up", reps: 8, charge: null, confiance: 0.92 },
    { raw: "12 box jumps", slug: "box-jump", reps: 12, charge: "60 cm", confiance: 0.87 },
    { raw: "20 DU", slug: "double-under", reps: 20, charge: null, confiance: 0.85 },
    { raw: "15 push-ups", slug: "push-up", reps: 15, charge: null, confiance: 0.9 },
    { raw: "15 GHD sit-ups", slug: "ghd-sit-up", reps: 15, charge: null, confiance: 0.83 },
    { raw: "20 m walking lunges", slug: "walking-lunge", reps: 20, charge: "m", confiance: 0.86 },
    { raw: "15 cal row", slug: "row", reps: 15, charge: "cal", confiance: 0.84 },
  ],
  termes_non_reconnus: ["EM0M"],
  texte_brut:
    "WOD — AMRAP 20'\n10 T2B\n15 KBS 24 kg\n12 WB 9 kg\n10 burpees\n400 m run\n8 pull-ups\n12 box jumps\n20 DU\n15 push-ups\n15 GHD sit-ups\n20 m walking lunges\n15 cal row\nEM0M = toutes les minutes",
};

export const MOCK_WOD_JSON_2: WodJsonBrut = {
  format: { type: "FOR_TIME", timeCap: 15 },
  exercices: [
    { raw: "30 thrusters 30 kg", slug: "thruster", reps: 30, charge: "30 kg", confiance: 0.9 },
    { raw: "20 pull-ups", slug: "pull-up", reps: 20, charge: null, confiance: 0.93 },
    { raw: "40 double-unders", slug: "double-under", reps: 40, charge: null, confiance: 0.88 },
    { raw: "30 wall-balls 6 kg", slug: "wall-ball", reps: 30, charge: "6 kg", confiance: 0.9 },
    { raw: "20 box jumps", slug: "box-jump", reps: 20, charge: "50 cm", confiance: 0.86 },
    { raw: "400 m run", slug: "run", reps: 400, charge: "m", confiance: 0.87 },
    { raw: "15 burpees", slug: "burpee", reps: 15, charge: null, confiance: 0.91 },
    { raw: "10 KBS 16 kg", slug: "kettlebell-swing", reps: 10, charge: "16 kg", confiance: 0.89 },
  ],
  termes_non_reconnus: [],
  texte_brut:
    "FOR TIME — cap 15'\n30 thrusters 30 kg\n20 pull-ups\n40 double-unders\n30 wall-balls 6 kg\n20 box jumps\n400 m run\n15 burpees\n10 KBS 16 kg",
};
