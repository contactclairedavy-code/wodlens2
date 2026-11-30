import type { WodFormatBrut, WodFormatDecode } from "../types";

export function formatBadgeLabel(type: WodFormatBrut["type"]): string {
  switch (type) {
    case "AMRAP":
      return "AMRAP";
    case "EMOM":
      return "EMOM";
    case "FOR_TIME":
      return "FOR TIME";
    case "RFT":
      return "RFT";
    case "TABATA":
      return "TABATA";
    case "CHIPPER":
      return "CHIPPER";
    case "LADDER":
      return "LADDER";
    default:
      return "WOD";
  }
}

export function formatDescription(f: WodFormatBrut): string {
  switch (f.type) {
    case "AMRAP":
      return `AMRAP ${f.duration ?? "?"} min : autant de tours que possible en ${f.duration ?? "?"} minutes. Le score est le nombre de tours + reps effectués.`;
    case "EMOM":
      return `EMOM ${f.duration ?? f.rounds ?? "?"} : à chaque minute, démarre la série prescrite. Le score est le nombre de séries réussies.`;
    case "FOR_TIME":
      return `For Time${f.timeCap ? ` (time cap ${f.timeCap} min)` : ""} : termine le WOD le plus vite possible. Le temps est ton score.`;
    case "RFT":
      return `Rounds For Time — ${f.rounds ?? "?"} tour(s) : le nombre de tours est fixé, le temps est ton score.`;
    case "TABATA":
      return "Tabata : 20 s d'effort maximal, 10 s de repos, répété 8 fois (4 min au total).";
    case "CHIPPER":
      return "Chipper : un seul tour de la liste, dans l'ordre indiqué. Le temps est ton score.";
    case "LADDER":
      return `Ladder ${f.repScheme && f.repScheme.length > 0 ? f.repScheme.join("-") : ""} : échelle de répétitions, le plus souvent décroissante.`;
    default:
      return "Format personnalisé. Lis le tableau avec ton coach.";
  }
}

export function enrichirFormat(f: WodFormatBrut): WodFormatDecode {
  return { ...f, description: formatDescription(f) };
}

export function dureeFormatee(secondes: number): string {
  const m = Math.floor(secondes / 60);
  const s = secondes % 60;
  return m > 0 ? `${m} min ${String(s).padStart(2, "0")}` : `${s} s`;
}
