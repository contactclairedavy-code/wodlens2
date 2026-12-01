export type Niveau = "débutant" | "intermédiaire" | "confirmé";

export type WodFormatType =
  | "AMRAP"
  | "EMOM"
  | "FOR_TIME"
  | "RFT"
  | "TABATA"
  | "CHIPPER"
  | "LADDER"
  | "AUTRE";

export interface WodFormatBrut {
  type: WodFormatType;
  duration?: number;
  rounds?: number;
  timeCap?: number;
  repScheme?: number[];
}

export interface ExerciceBrut {
  raw: string;
  slug: string;
  reps?: number | string;
  charge?: string | null;
  confiance: number;
}

export interface WodJsonBrut {
  format: WodFormatBrut;
  exercices: ExerciceBrut[];
  termes_non_reconnus?: string[];
  texte_brut?: string;
}

export interface Video {
  youtubeId: string;
  titre: string;
  chaine: string;
  dureeS: number;
  langue: "FR" | "EN";
  curated: boolean;
  recherche?: string;
}

export interface Adaptation {
  nom: string;
  description: string;
  niveau: Niveau;
  ordre: number;
}

export interface ExerciceFiche {
  slug: string;
  nomEn: string;
  nomFr: string;
  description: string;
  difficulte: 1 | 2 | 3 | 4 | 5;
  muscles: string[];
  equipement: string[];
  alias: string[];
  adaptations: Adaptation[];
  erreurs: string[];
  videos: Video[];
}

export interface Terme {
  abrev: string;
  signification: string;
  note?: string;
}

export interface ExerciceDecode extends ExerciceBrut {
  fiche: ExerciceFiche | null;
}

export interface TermeDecode {
  raw: string;
  signification: string | null;
}

export interface WodFormatDecode extends WodFormatBrut {
  description: string;
}

export interface WodDecode {
  id: string;
  dateScan: string;
  photoUri: string | null;
  format: WodFormatDecode;
  exercices: ExerciceDecode[];
  termes: TermeDecode[];
  texteBrut: string | null;
  confianceMoyenne: number;
  source: "api" | "mock";
}

export type TailleTexte = "petit" | "normal" | "grand";

export interface Profil {
  niveau: Niveau;
  tailleTexte: TailleTexte;
  backendUrl?: string;
}

export interface FeedbackCorrection {
  wodId: string;
  texteBrut: string;
  date: string;
}
