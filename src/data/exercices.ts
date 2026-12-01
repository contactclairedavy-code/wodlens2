import type { ExerciceFiche } from "../types";

function ex(f: ExerciceFiche): ExerciceFiche {
  return f;
}

function v(youtubeId: string, titre: string, chaine: string, dureeS: number, langue: "FR" | "EN" = "FR", curated = false) {
  return { youtubeId, titre, chaine: curated ? chaine : "Recherche YouTube", dureeS, langue, curated };
}

export const EXERCICES: ExerciceFiche[] = [
  ex({
    slug: "air-squat",
    nomEn: "Air Squat",
    nomFr: "Squat sans charge",
    description:
      "Le mouvement de base du CrossFit : pieds largeur de hanches, pointes de pieds légèrement ouvertes, tu descends en poussant les genoux vers l'extérieur jusqu'à ce que les hanches passent sous le niveau des genoux, puis tu remontes en poussant dans les talons.",
    difficulte: 1,
    muscles: ["quadriceps", "fessiers", "ischio-jambiers"],
    equipement: [],
    alias: ["squat", "air squat", "bodyweight squat"],
    adaptations: [
      { nom: "Squat sur box", description: "Descends jusqu'à toucher une box réglée à hauteur de chaise, puis remonte.", niveau: "débutant", ordre: 1 },
      { nom: "Squat avec élastique", description: "Un élastique autour des genoux t'oblige à pousser vers l'extérieur.", niveau: "débutant", ordre: 2 },
      { nom: "Squat tempo 3-1-3", description: "3 s en descente, 1 s en bas, 3 s en montée pour contrôler le mouvement.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Genoux qui rentrent vers l'intérieur à la remontée.",
      "Talons qui se lèvent : manque de mobilité de chevilles.",
      "Dos qui s'arrondit en bas du mouvement.",
    ],
    videos: [v("dQw4w9WgXcQ", "Air squat — démonstration", "WODLens", 42)],
  }),
  ex({
    slug: "front-squat",
    nomEn: "Front Squat",
    nomFr: "Squat avant",
    description:
      "Squat avec la barre posée sur les épaules, devant le corps (position « front rack »), coudes hauts. Le buste reste très droit, ce qui sollicite fortement les quadriceps et le gainage.",
    difficulte: 3,
    muscles: ["quadriceps", "fessiers", "gainage"],
    equipement: ["barre", "disques"],
    alias: ["FS"],
    adaptations: [
      { nom: "Front squat avec élastique autour des poignets", description: "Aide à garder les coudes hauts si la mobilité des épaules manque.", niveau: "débutant", ordre: 1 },
      { nom: "Goblet squat avec kettlebell", description: "Squat en tenant une kettlebell contre la poitrine, mouvement très proche.", niveau: "débutant", ordre: 2 },
      { nom: "Front squat tempo", description: "Descente en 3 s pour renforcer le contrôle.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Coudes qui tombent : la barre glisse vers l'avant.",
      "Buste qui penche en avant sous charge.",
      "Talons qui se lèvent en bas du squat.",
    ],
    videos: [v("dQw4w9WgXcQ", "Front squat — exécution", "WODLens", 65)],
  }),
  ex({
    slug: "back-squat",
    nomEn: "Back Squat",
    nomFr: "Squat arrière",
    description:
      "Squat avec la barre sur le haut du dos (trapèzes). Pieds un peu plus écartés que les hanches, tu descends en gardant le poids sur les talons, le dos droit, jusqu'aux hanches sous les genoux.",
    difficulte: 3,
    muscles: ["quadriceps", "fessiers", "ischio-jambiers", "dos"],
    equipement: ["barre", "disques", "rack"],
    alias: ["BS", "squat"],
    adaptations: [
      { nom: "Squat sur box", description: "Descends jusqu'à toucher la box, idéal pour apprendre la profondeur.", niveau: "débutant", ordre: 1 },
      { nom: "Air squat", description: "Sans charge, pour travailler la technique avant de charger.", niveau: "débutant", ordre: 2 },
      { nom: "Squat tempo ou pause 2 s en bas", description: "Renforce le contrôle et la position basse.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Dos qui s'arrondit sous la charge (manque de gainage).",
      "Genoux qui rentrent à la remontée.",
      "Charge trop lourde qui fait perdre la technique.",
    ],
    videos: [v("dQw4w9WgXcQ", "Back squat — technique", "WODLens", 70)],
  }),
  ex({
    slug: "overhead-squat",
    nomEn: "Overhead Squat",
    nomFr: "Squat avec barre au-dessus de la tête",
    description:
      "Squat effectué avec la barre maintenue bras tendus au-dessus de la tête. C'est le mouvement le plus technique : il exige mobilité d'épaules, de hanches et un gainage parfait.",
    difficulte: 4,
    muscles: ["épaules", "quadriceps", "fessiers", "gainage"],
    equipement: ["barre", "disques"],
    alias: ["OHS"],
    adaptations: [
      { nom: "PVC pipe ou bâton", description: "Travaille la mobilité et la position sans charge.", niveau: "débutant", ordre: 1 },
      { nom: "Overhead squat avec élastique", description: "Élastique au-dessus de la tête pour forcer les coudes à rester rentrés.", niveau: "débutant", ordre: 2 },
      { nom: "Sots press puis squat", description: "Enchaînement pour chauffer les épaules avant de charger.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Bras qui se replient ou barre qui part derrière la tête.",
      "Dos qui s'arrondit sous la barre.",
      "Charge trop lourde pour la mobilité actuelle.",
    ],
    videos: [v("dQw4w9WgXcQ", "Overhead squat — mobilité et exécution", "WODLens", 80)],
  }),
  ex({
    slug: "deadlift",
    nomEn: "Deadlift",
    nomFr: "Soulevé de terre",
    description:
      "La barre au sol, pieds largeur de hanches : tu pousses dans le sol, tu montes en gardant la barre collée aux jambes, le dos neutre, jusqu'à la station debout bras tendus. Redescente contrôlée.",
    difficulte: 2,
    muscles: ["ischio-jambiers", "fessiers", "dos", "avant-bras"],
    equipement: ["barre", "disques"],
    alias: ["DL", "soulevé de terre"],
    adaptations: [
      { nom: "Soulevé de terre roumain (RDL)", description: "Barre tenue bras tendus, tu descends en poussant les fesses en arrière. Excellent pour la chaîne postérieure.", niveau: "débutant", ordre: 1 },
      { nom: "Kettlebell deadlift", description: "Même schéma avec une kettlebell, charge plus facile à contrôler.", niveau: "débutant", ordre: 2 },
      { nom: "Soulevé de terre avec élastique aux chevilles", description: "Résistance qui t'oblige à pousser fort dans le sol.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Dos qui s'arrondit dès le départ (risque de blessure).",
      "Barre qui s'éloigne du corps à la montée.",
      "Hyperextension des lombaires en haut du mouvement.",
    ],
    videos: [v("dQw4w9WgXcQ", "Soulevé de terre — bases", "WODLens", 75)],
  }),
  ex({
    slug: "sumo-deadlift-high-pull",
    nomEn: "Sumo Deadlift High Pull",
    nomFr: "Soulevé de terre sumo tiré haut",
    description:
      "Pieds très écartés, pointes vers l'extérieur, prise entre les jambes : tu montes la barre le long du corps jusqu'à hauteur de clavicules, coudes hauts et écartés, puis tu redescends.",
    difficulte: 3,
    muscles: ["quadriceps", "fessiers", "trapèzes", "épaules"],
    equipement: ["barre", "disques"],
    alias: ["SDHP"],
    adaptations: [
      { nom: "SDHP avec kettlebell", description: "Même mouvement, prise plus haute et charge plus légère.", niveau: "débutant", ordre: 1 },
      { nom: "High pull avec élastique", description: "Tire un élastique fixé bas jusqu'aux clavicules.", niveau: "débutant", ordre: 2 },
      { nom: "SDHP tempo", description: "Montée en 2 s pour bien sentir les coudes hauts.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Dos qui s'arrondit au lieu de tirer avec les jambes d'abord.",
      "Coudes qui ne montent pas assez haut.",
      "Barre qui s'éloigne du corps.",
    ],
    videos: [v("dQw4w9WgXcQ", "SDHP — exécution", "WODLens", 55)],
  }),
  ex({
    slug: "power-clean",
    nomEn: "Power Clean",
    nomFr: "Épaulé debout",
    description:
      "La barre passe du sol aux épaules en un mouvement explosif, sans passer en squat : tu tires, tu sotes sous la barre et tu la bloques en position « front rack », jambes seulement légèrement fléchies.",
    difficulte: 4,
    muscles: ["chaîne postérieure", "trapèzes", "quadriceps", "avant-bras"],
    equipement: ["barre", "disques"],
    alias: ["PC"],
    adaptations: [
      { nom: "Hang power clean", description: "Même mouvement mais démarré depuis la position suspendue : moins d'amplitude, plus de contrôle.", niveau: "débutant", ordre: 1 },
      { nom: "Muscle clean", description: "Réception bras fléchis, coudes hauts : étape intermédiaire avant le clean complet.", niveau: "débutant", ordre: 2 },
      { nom: "Power clean avec élastique", description: "Travail de la triple extension sans charge.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Tirer avec les bras au lieu d'exploser avec les hanches.",
      "Ne pas tourner les coudes assez vite sous la barre (la barre tombe devant).",
      "Réception jambes trop tendues : manque de « plongeon » sous la barre.",
    ],
    videos: [v("Io4QsuRnhZg", "Power clean — le tutoriel complet (WODMOOV, FR)", "WODMOOV", 85, "FR", true)],
  }),
  ex({
    slug: "hang-clean",
    nomEn: "Hang Clean",
    nomFr: "Épaulé depuis la position suspendue",
    description:
      "La barre démarre en position « hang » (bras tendus, barre au niveau des cuisses) et monte aux épaules. Moins d'amplitude que le clean depuis le sol, mais même exigence d'explosivité.",
    difficulte: 4,
    muscles: ["chaîne postérieure", "trapèzes", "quadriceps"],
    equipement: ["barre", "disques"],
    alias: ["HC"],
    adaptations: [
      { nom: "Hang power clean", description: "Réception en power position (sans squat) pour commencer.", niveau: "débutant", ordre: 1 },
      { nom: "High hang clean", description: "Départ barre au-dessus des genoux, amplitude réduite.", niveau: "débutant", ordre: 2 },
      { nom: "Hang clean pull", description: "Même tirage mais sans réception : travaille la phase de traction.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Barre qui s'éloigne du corps pendant le tirage.",
      "Tirage avec les bras avant l'extension des hanches.",
      "Réception sur les pointes de pieds.",
    ],
    videos: [v("dQw4w9WgXcQ", "Hang clean — exécution", "WODLens", 78)],
  }),
  ex({
    slug: "squat-clean",
    nomEn: "Squat Clean",
    nomFr: "Épaulé en squat",
    description:
      "La barre passe du sol aux épaules en passant sous la barre en squat complet. C'est le clean de compétition : la version la plus puissante mais aussi la plus exigeante techniquement.",
    difficulte: 5,
    muscles: ["chaîne postérieure", "quadriceps", "trapèzes", "gainage"],
    equipement: ["barre", "disques"],
    alias: ["SC"],
    adaptations: [
      { nom: "Power clean", description: "Réception sans squat complet : étape obligatoire avant le squat clean.", niveau: "débutant", ordre: 1 },
      { nom: "Muscle clean + front squat séparés", description: "Décompose : réception en muscle clean, puis front squat pour finir.", niveau: "débutant", ordre: 2 },
      { nom: "Squat clean depuis des blocs", description: "Barre surélevée pour réduire l'amplitude.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Ne pas aller assez bas sous la barre : réception en demi-squat instable.",
      "Coudes qui ne tournent pas assez vite.",
      "Charge choisie pour l'ego plutôt que pour la technique.",
    ],
    videos: [v("dQw4w9WgXcQ", "Squat clean — compétition", "WODLens", 90)],
  }),
  ex({
    slug: "clean-and-jerk",
    nomEn: "Clean and Jerk",
    nomFr: "Épaulé-jeté",
    description:
      "Deux mouvements olympiques enchaînés : la barre du sol aux épaules (clean), puis des épaules au-dessus de la tête bras tendus (jerk). Le mouvement le plus complet avec l'arraché.",
    difficulte: 4,
    muscles: ["tout le corps", "épaules", "chaîne postérieure"],
    equipement: ["barre", "disques"],
    alias: ["C&J", "CJ"],
    adaptations: [
      { nom: "Power clean + push press", description: "Décompose le jerk en développé simple pour commencer.", niveau: "débutant", ordre: 1 },
      { nom: "Hang clean + push jerk", description: "Amplitude réduite des deux côtés.", niveau: "débutant", ordre: 2 },
      { nom: "Split jerk", description: "Réception du jerk en fente, plus stable que le push jerk pour débuter.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Jerk poussé avec les bras seuls, sans l'impulsion des jambes.",
      "Barre qui part devant au jerk (poussée plutôt que verticale).",
      "Oublier de verrouiller les bras au-dessus de la tête.",
    ],
    videos: [v("dQw4w9WgXcQ", "Clean and jerk — mouvement olympique", "WODLens", 88)],
  }),
  ex({
    slug: "snatch",
    nomEn: "Snatch",
    nomFr: "Arraché",
    description:
      "La barre passe du sol au-dessus de la tête bras tendus en un seul mouvement, généralement en passant en squat sous la barre. Le mouvement le plus rapide et le plus technique de l'haltérophilie.",
    difficulte: 5,
    muscles: ["tout le corps", "épaules", "chaîne postérieure", "gainage"],
    equipement: ["barre", "disques"],
    alias: ["SN"],
    adaptations: [
      { nom: "Power snatch", description: "Réception sans squat complet, pour apprendre la trajectoire.", niveau: "débutant", ordre: 1 },
      { nom: "Hang snatch", description: "Départ en position suspendue, amplitude réduite.", niveau: "débutant", ordre: 2 },
      { nom: "Snatch balance", description: "La barre est placée derrière la tête puis on plonge en squat : travaille la réception.", niveau: "intermédiaire", ordre: 3 },
      { nom: "Overhead squat", description: "Squat avec la barre au-dessus de la tête : prérequis indispensable.", niveau: "intermédiaire", ordre: 4 },
    ],
    erreurs: [
      "Barre qui part loin devant (trajectoire courbe).",
      "Bras qui se plient à la réception.",
      "Ne pas verrouiller au-dessus de la tête avant de se relever.",
    ],
    videos: [v("dQw4w9WgXcQ", "Snatch — technique olympique", "WODLens", 92)],
  }),
  ex({
    slug: "push-press",
    nomEn: "Push Press",
    nomFr: "Développé avec impulsion",
    description:
      "Barre sur les épaules (front rack) : une petite impulsion des jambes (dip) aide à pousser la barre au-dessus de la tête bras tendus. Plus de charge possible que le strict press.",
    difficulte: 3,
    muscles: ["épaules", "triceps", "quadriceps"],
    equipement: ["barre", "disques"],
    alias: ["PP"],
    adaptations: [
      { nom: "Strict press", description: "Développé strict, sans impulsion des jambes : la base avant le push press.", niveau: "débutant", ordre: 1 },
      { nom: "Push press avec kettlebell", description: "Même schéma, une kettlebell dans chaque main, plus léger.", niveau: "débutant", ordre: 2 },
      { nom: "Push press tempo", description: "Descente contrôlée en 3 s pour renforcer le strict.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Impulsion trop profonde qui devient un front squat + press.",
      "Barre qui part devant la tête.",
      "Oublier de verrouiller les bras en haut.",
    ],
    videos: [v("dQw4w9WgXcQ", "Push press — exécution", "WODLens", 60)],
  }),
  ex({
    slug: "push-jerk",
    nomEn: "Push Jerk",
    nomFr: "Jeté depuis les épaules",
    description:
      "Depuis le front rack, impulsion des jambes plus prononcée que le push press, tu plonges sous la barre pour la recevoir bras tendus au-dessus de la tête, souvent jambes en fente ou légèrement fléchies.",
    difficulte: 4,
    muscles: ["épaules", "quadriceps", "triceps"],
    equipement: ["barre", "disques"],
    alias: ["PJ"],
    adaptations: [
      { nom: "Push press", description: "Impulsion moins profonde, réception jambes presque tendues.", niveau: "débutant", ordre: 1 },
      { nom: "Split jerk", description: "Réception en fente jambes écartées : plus stable pour apprendre.", niveau: "débutant", ordre: 2 },
      { nom: "Jerk depuis des blocs", description: "Barre surélevée pour travailler uniquement la phase de réception.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Pousser la barre vers l'avant au lieu de monter verticalement.",
      "Ne pas assez plonger sous la barre à la réception.",
      "Réception sur la pointe des pieds.",
    ],
    videos: [v("dQw4w9WgXcQ", "Push jerk — exécution", "WODLens", 72)],
  }),
  ex({
    slug: "thruster",
    nomEn: "Thruster",
    nomFr: "Squat + développé enchaînés",
    description:
      "Le mouvement signature du CrossFit : front squat complet dont la remontée enchaîne directement sur un push press, la barre passant des épaules au-dessus de la tête sans pause.",
    difficulte: 3,
    muscles: ["quadriceps", "épaules", "fessiers", "gainage"],
    equipement: ["barre", "disques"],
    alias: ["THR"],
    adaptations: [
      { nom: "Goblet thruster avec kettlebell", description: "Kettlebell contre la poitrine : squat + développé, mouvement très proche et plus léger.", niveau: "débutant", ordre: 1 },
      { nom: "Front squat + push press séparés", description: "Fais les deux mouvements en deux temps, sans enchaîner.", niveau: "débutant", ordre: 2 },
      { nom: "Thruster avec élastique aux poignets", description: "Aide à garder les coudes hauts pendant le squat.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Coudes qui tombent pendant le squat : la barre roule vers l'avant.",
      "Press fait avant d'avoir fini la remontée du squat.",
      "Dos qui s'arrondit en bas du squat.",
    ],
    videos: [v("RfPBzUcMluE", "Tutoriel thruster — travail technique (FR)", "YouTube", 68, "FR", true)],
  }),
  ex({
    slug: "wall-ball",
    nomEn: "Wall Ball",
    nomFr: "Lancer de ballon au mur",
    description:
      "Squat complet avec un med ball tenu contre la poitrine, puis en remontant tu lances le ballon sur une cible à 3 m de haut (hommes) / 2,75 m (femmes). La réception se fait en squat.",
    difficulte: 2,
    muscles: ["quadriceps", "fessiers", "épaules"],
    equipement: ["med ball", "mur avec cible"],
    alias: ["WB"],
    adaptations: [
      { nom: "Squat + lancer sans viser la cible", description: "Lance le ballon vers le haut sans cible : travaille le rythme.", niveau: "débutant", ordre: 1 },
      { nom: "Wall ball avec ballon plus léger", description: "Ballon de 4-6 kg pour apprendre le mouvement.", niveau: "débutant", ordre: 2 },
      { nom: "Thruster sans ballon", description: "Mouvement de bras identique avec une barre légère ou un bâton.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Squat pas assez profond : la rep ne compte pas.",
      "Ballon relâché avant la fin de la remontée du squat.",
      "Lancer depuis la poitrine au lieu de depuis la position basse du squat.",
    ],
    videos: [v("6BDpPsE5Uxo", "Comment faire des WALLBALL SHOTS — tutoriel CrossFit (FR)", "YouTube", 58, "FR", true)],
  }),
  ex({
    slug: "kettlebell-swing",
    nomEn: "Kettlebell Swing",
    nomFr: "Balancé de kettlebell",
    description:
      "Pieds écartés, kettlebell entre les jambes : tu pousses les fesses en arrière (hinge), puis tu exploses les hanches vers l'avant pour envoyer la kettlebell à hauteur de poitrine (version russe) ou au-dessus de la tête (américaine). Le mouvement vient des hanches, pas des bras.",
    difficulte: 2,
    muscles: ["fessiers", "ischio-jambiers", "gainage", "épaules"],
    equipement: ["kettlebell"],
    alias: ["KBS", "KB swing"],
    adaptations: [
      { nom: "Kettlebell deadlift", description: "Juste monter et descendre la kettlebell, bras tendus : apprend le hinge.", niveau: "débutant", ordre: 1 },
      { nom: "Swing russe (hauteur poitrine)", description: "Moins d'amplitude que le swing américain, idéal pour débuter.", niveau: "débutant", ordre: 2 },
      { nom: "Swing à un bras", description: "Une kettlebell dans une main, en alternant. Niveau avancé.", niveau: "confirmé", ordre: 3 },
    ],
    erreurs: [
      "Squat au lieu de hinge : le mouvement vient des genoux, pas des hanches.",
      "Bras qui tirent la kettlebell au lieu des hanches qui la propulsent.",
      "Dos arrondi pendant le mouvement.",
    ],
    videos: [v("RkcZ1BzYl_M", "Les 2 techniques du Kettlebell Swing en WOD — tuto CrossFit (FR)", "YouTube", 62, "FR", true)],
  }),
  ex({
    slug: "dumbbell-snatch",
    nomEn: "Dumbbell Snatch",
    nomFr: "Arraché avec haltère",
    description:
      "Un haltère du sol au-dessus de la tête en un seul mouvement, bras tendu. Tu peux changer de main en haut ou en l'air. Souvent prescrit en alternance des bras.",
    difficulte: 3,
    muscles: ["épaules", "chaîne postérieure", "gainage"],
    equipement: ["haltère"],
    alias: ["DB snatch"],
    adaptations: [
      { nom: "Arraché en deux temps (clean puis press)", description: "Haltère aux épaules, puis développé au-dessus de la tête.", niveau: "débutant", ordre: 1 },
      { nom: "Power snatch sans squat", description: "Réception bras tendus sans passer sous l'haltère en squat.", niveau: "débutant", ordre: 2 },
      { nom: "Snatch alterné avec charge plus légère", description: "Travaille le changement de main en l'air.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Haltère qui part en arc devant le corps au lieu de monter droit.",
      "Bras qui se plie à la réception.",
      "Oublier de verrouiller l'épaule au-dessus de la tête.",
    ],
    videos: [v("dQw4w9WgXcQ", "Dumbbell snatch — alterné", "WODLens", 55)],
  }),
  ex({
    slug: "pull-up",
    nomEn: "Pull-Up",
    nomFr: "Traction",
    description:
      "En suspension à la barre, paumes vers l'avant (pronation) : tu tires ton corps jusqu'à ce que le menton passe au-dessus de la barre, puis tu redescends bras tendus. Version kipping (balancée) autorisée dans la plupart des WOD.",
    difficulte: 3,
    muscles: ["dorsaux", "biceps", "avant-bras"],
    equipement: ["barre de traction"],
    alias: ["PU", "traction"],
    adaptations: [
      { nom: "Traction avec élastique", description: "Un élastique sous les pieds t'aide à monter.", niveau: "débutant", ordre: 1 },
      { nom: "Traction négative", description: "Monte avec un appui (box), descends lentement en 3-5 s.", niveau: "débutant", ordre: 2 },
      { nom: "Ring row", description: "Row horizontal avec les pieds au sol, corps incliné : même tirage, plus facile.", niveau: "débutant", ordre: 3 },
      { nom: "Traction kipping", description: "Utilise l'impulsion des hanches pour enchaîner les reps.", niveau: "intermédiaire", ordre: 4 },
    ],
    erreurs: [
      "Ne pas descendre bras tendus entre les reps (demi-reps).",
      "Menton qui ne passe pas la barre.",
      "Épaules qui montent vers les oreilles au lieu de rester basses.",
    ],
    videos: [v("ump8cp3Mhbc", "Technique CrossFit — le kipping pull up (FR)", "YouTube", 75, "FR", true)],
  }),
  ex({
    slug: "chest-to-bar",
    nomEn: "Chest to Bar",
    nomFr: "Traction poitrine à la barre",
    description:
      "Traction où la poitrine doit toucher la barre, pas seulement le menton. Généralement en kipping. Plus exigeant que la pull-up standard.",
    difficulte: 4,
    muscles: ["dorsaux", "biceps", "abdominaux", "avant-bras"],
    equipement: ["barre de traction"],
    alias: ["C2B", "CTB", "CTP"],
    adaptations: [
      { nom: "Pull-up standard", description: "Menton au-dessus de la barre : valide si le WOD autorise le scaling.", niveau: "débutant", ordre: 1 },
      { nom: "C2B avec élastique", description: "Élastique pour t'aider à amener la poitrine à la barre.", niveau: "débutant", ordre: 2 },
      { nom: "Traction kipping + lever de jambes", description: "Travaille séparément l'impulsion du kipping et la tension du core.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Passer le menton mais pas la poitrine : rep non valide.",
      "Kipping sans contrôler la descente (risque pour les épaules).",
      "Ne pas revenir bras tendus entre les reps.",
    ],
    videos: [v("dQw4w9WgXcQ", "Chest to bar — kipping", "WODLens", 70)],
  }),
  ex({
    slug: "toes-to-bar",
    nomEn: "Toes to Bar",
    nomFr: "Orteils à la barre",
    description:
      "En suspension à la barre, tu montes les jambes tendues (ou fléchies au début) jusqu'à ce que les orteils touchent la barre au-dessus de toi, puis tu redescends de façon contrôlée.",
    difficulte: 4,
    muscles: ["abdominaux", "fléchisseurs de hanche", "dorsaux", "avant-bras"],
    equipement: ["barre de traction"],
    alias: ["T2B", "TTB"],
    adaptations: [
      { nom: "Knees to elbows (KTE)", description: "Les genoux montent toucher les coudes : amplitude réduite, même travail des abdominaux.", niveau: "débutant", ordre: 1 },
      { nom: "Hanging knee raises (HKR)", description: "Genoux levés en suspension, sans toucher les coudes.", niveau: "débutant", ordre: 2 },
      { nom: "Traction + T2B décomposés", description: "Fais la traction, redescends bras tendus, puis fais le mouvement de jambes seul.", niveau: "intermédiaire", ordre: 3 },
      { nom: "T2B kipping", description: "Impulsion des hanches pour enchaîner, une fois le strict maîtrisé.", niveau: "intermédiaire", ordre: 4 },
    ],
    erreurs: [
      "Orteils qui ne touchent pas la barre : rep non valide.",
      "Balancé incontrôlé qui sollicite les épaules plus que les abdos.",
      "Lâcher la barre entre les reps.",
    ],
    videos: [v("g8dUsASDcqQ", "Tutoriel TOES-TO-BAR : exercices et conseils (FR)", "WODMOOV", 82, "FR", true)],
  }),
  ex({
    slug: "knees-to-elbows",
    nomEn: "Knees to Elbows",
    nomFr: "Genoux aux coudes",
    description:
      "En suspension, tu montes les genoux fléchis jusqu'à ce qu'ils touchent tes coudes. C'est la progression classique vers les toes to bar.",
    difficulte: 3,
    muscles: ["abdominaux", "fléchisseurs de hanche", "avant-bras"],
    equipement: ["barre de traction"],
    alias: ["KTE"],
    adaptations: [
      { nom: "Hanging knee raises", description: "Monte les genoux sans chercher à toucher les coudes.", niveau: "débutant", ordre: 1 },
      { nom: "KTE assis sur un banc", description: "Assis, tu montes les genoux vers la poitrine : même contraction, sans tenir ton poids.", niveau: "débutant", ordre: 2 },
      { nom: "KTE kipping", description: "Avec impulsion des hanches pour enchaîner les reps.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Genoux qui ne touchent pas les coudes : rep non valide.",
      "Épaules qui montent vers les oreilles (tension inutile).",
      "Balancé des jambes sans contrôle.",
    ],
    videos: [v("dQw4w9WgXcQ", "Knees to elbows — progression", "WODLens", 60)],
  }),
  ex({
    slug: "muscle-up",
    nomEn: "Muscle-Up",
    nomFr: "Passage de barre / anneaux",
    description:
      "Le mouvement qui fait passer de sous la barre (ou des anneaux) à au-dessus, bras tendus, en un seul geste : traction + transition + poussée (dip). En kipping dans la plupart des WOD.",
    difficulte: 5,
    muscles: ["dorsaux", "pectoraux", "triceps", "épaules", "gainage"],
    equipement: ["barre de traction ou anneaux"],
    alias: ["MU", "BMU", "RMU"],
    adaptations: [
      { nom: "Chest to bar + dip séparés", description: "Traction C2B, puis pieds sur une box pour faire le dip. Décompose le mouvement.", niveau: "débutant", ordre: 1 },
      { nom: "Muscle-up avec élastique", description: "Élastique sous les aisselles pour t'aider dans la transition.", niveau: "débutant", ordre: 2 },
      { nom: "Muscle-up négatif", description: "Descends lentement d'au-dessus de la barre bras tendus jusqu'en suspension.", niveau: "intermédiaire", ordre: 3 },
      { nom: "Muscle-up strict", description: "Sans kipping, le niveau supérieur.", niveau: "confirmé", ordre: 4 },
    ],
    erreurs: [
      "Transition faite avec les bras seuls : épuise les épaules et rate le mouvement.",
      "Ne pas engager les hanches dans le kipping.",
      "Bras pas verrouillés au-dessus de la barre.",
    ],
    videos: [v("dQw4w9WgXcQ", "Muscle-up — décomposition", "WODLens", 88)],
  }),
  ex({
    slug: "hspu",
    nomEn: "Handstand Push-Up",
    nomFr: "Pompe en équilibre sur les mains",
    description:
      "Pompe réalisée en équilibre sur les mains contre un mur (ou en libre), tête vers le sol, jusqu'à ce que le dessus de la tête touche doucement le sol, puis poussée jusqu'aux bras tendus.",
    difficulte: 5,
    muscles: ["épaules", "triceps", "gainage"],
    equipement: ["mur"],
    alias: ["HSPU"],
    adaptations: [
      { nom: "Pike push-up", description: "Pieds sur une box, fesses en l'air : pompe verticale qui imite le HSPU.", niveau: "débutant", ordre: 1 },
      { nom: "HSPU avec abmat et mains surélevées", description: "Mains sur des disques ou un abmat : moins d'amplitude, la tête ne touche pas le sol.", niveau: "débutant", ordre: 2 },
      { nom: "HSPU strict contre le mur", description: "Sans kipping, le mouvement de base avant la version kipping.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Tête qui cogne le sol (manque de contrôle en descente).",
      "Coudes qui s'écartent trop largement.",
      "Dos creusé en équilibre (risque pour les lombaires).",
    ],
    videos: [v("dQw4w9WgXcQ", "HSPU — progressions", "WODLens", 85)],
  }),
  ex({
    slug: "push-up",
    nomEn: "Push-Up",
    nomFr: "Pompe",
    description:
      "En appui sur les mains et les pointes de pieds, corps bien aligné : tu descends la poitrine au sol (ou presque), coudes à environ 45° du corps, puis tu pousses jusqu'aux bras tendus.",
    difficulte: 1,
    muscles: ["pectoraux", "triceps", "épaules", "gainage"],
    equipement: [],
    alias: ["pompe"],
    adaptations: [
      { nom: "Pompe sur les genoux", description: "Même mouvement, appui sur les genoux pour alléger.", niveau: "débutant", ordre: 1 },
      { nom: "Pompe mains surélevées", description: "Mains sur une box : amplitude réduite.", niveau: "débutant", ordre: 2 },
      { nom: "Pompe tempo", description: "Descente en 3 s pour renforcer le contrôle.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Fesses en l'air ou dos creusé : perte de gainage.",
      "Poitrine qui ne touche pas le sol : rep non valide en compétition.",
      "Coudes complètement écartés (90°), contraignant pour les épaules.",
    ],
    videos: [v("dQw4w9WgXcQ", "Pompe — standards et variantes", "WODLens", 50)],
  }),
  ex({
    slug: "dip",
    nomEn: "Dip",
    nomFr: "Dips aux barres",
    description:
      "En appui sur deux barres parallèles ou des anneaux : tu descends en fléchissant les coudes jusqu'à ce que les épaules passent sous les coudes, puis tu pousses jusqu'aux bras tendus.",
    difficulte: 3,
    muscles: ["triceps", "pectoraux", "épaules"],
    equipement: ["barres parallèles ou anneaux"],
    alias: ["dips"],
    adaptations: [
      { nom: "Dip avec élastique", description: "Élastique sous les genoux pour t'aider à monter.", niveau: "débutant", ordre: 1 },
      { nom: "Dip négatif", description: "Monte avec un appui, descends lentement en 3-5 s.", niveau: "débutant", ordre: 2 },
      { nom: "Dip sur banc", description: "Mains sur un banc, pieds au sol : version allégée.", niveau: "débutant", ordre: 3 },
    ],
    erreurs: [
      "Descente trop courte : les épaules ne passent pas sous les coudes.",
      "Coudes qui partent très en avant (tension sur les épaules).",
      "Balancé des jambes incontrôlé.",
    ],
    videos: [v("dQw4w9WgXcQ", "Dips — exécution", "WODLens", 52)],
  }),
  ex({
    slug: "burpee",
    nomEn: "Burpee",
    nomFr: "Burpee",
    description:
      "Enchaînement complet : debout, tu poses les mains au sol, tu jettes les pieds en arrière (position de pompe), tu fais une pompe, tu ramènes les pieds, et tu finis par un saut vertical bras au-dessus de la tête.",
    difficulte: 2,
    muscles: ["tout le corps", "pectoraux", "gainage"],
    equipement: [],
    alias: ["burpee", "bpee"],
    adaptations: [
      { nom: "Burpee sans pompe", description: "Supprime la pompe : version cardio pure, souvent autorisée en scaling.", niveau: "débutant", ordre: 1 },
      { nom: "Burpee sans saut", description: "Termine debout sans saut vertical.", niveau: "débutant", ordre: 2 },
      { nom: "Step back burpee", description: "Ramène les pieds un par un au lieu de sauter : moins d'impact.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Saut final sans extension complète des hanches.",
      "Pompe sautée ou poitrine qui ne touche pas le sol.",
      "Pieds qui atterrissent trop loin des mains.",
    ],
    videos: [v("mZBpQ6WUyQM", "CROSSFIT BURPEES — améliorez votre technique en WOD (FR)", "YouTube", 48, "FR", true)],
  }),
  ex({
    slug: "box-jump",
    nomEn: "Box Jump",
    nomFr: "Saut sur la box",
    description:
      "Deux pieds joints, tu sautes sur la box et tu atterris dessus jambes tendues, hanches ouvertes (position debout complète), puis tu redescends. Hauteur standard : 60 cm hommes, 50 cm femmes.",
    difficulte: 2,
    muscles: ["quadriceps", "fessiers", "mollets"],
    equipement: ["box"],
    alias: ["BJ"],
    adaptations: [
      { nom: "Box plus basse", description: "Commence à 30-40 cm pour maîtriser la réception.", niveau: "débutant", ordre: 1 },
      { nom: "Box step-up", description: "Monte sur la box une jambe après l'autre, sans saut.", niveau: "débutant", ordre: 2 },
      { nom: "Saut + réception jambes tendues", description: "En compétition, hanches et genoux doivent être ouverts en haut.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Atterrir jambes fléchies sans ouvrir les hanches : rep non valide.",
      "Sauter vers l'avant au lieu de monter droit.",
      "Redescendre en sautant en arrière (risque de chute).",
    ],
    videos: [v("dQw4w9WgXcQ", "Box jump — réception", "WODLens", 45)],
  }),
  ex({
    slug: "box-step-up",
    nomEn: "Box Step-Up",
    nomFr: "Montée sur la box",
    description:
      "Un pied après l'autre sur la box, jusqu'à être debout dessus jambes tendues, puis redescente contrôlée. Mouvement unilatéral qui travaille chaque jambe indépendamment.",
    difficulte: 2,
    muscles: ["quadriceps", "fessiers"],
    equipement: ["box"],
    alias: ["BSU"],
    adaptations: [
      { nom: "Box plus basse", description: "Hauteur réduite pour commencer.", niveau: "débutant", ordre: 1 },
      { nom: "Step-up avec haltères légers", description: "Charge légère tenue dans les mains une fois le mouvement maîtrisé.", niveau: "intermédiaire", ordre: 2 },
    ],
    erreurs: [
      "Pousser avec la jambe du bas pour tricher au lieu de monter avec celle du haut.",
      "Ne pas être debout jambes tendues en haut de la box.",
    ],
    videos: [v("dQw4w9WgXcQ", "Box step-up — exécution", "WODLens", 40)],
  }),
  ex({
    slug: "double-under",
    nomEn: "Double-Under",
    nomFr: "Corde à sauter double",
    description:
      "La corde fait deux tours sous tes pieds à chaque saut : il faut sauter plus haut et tourner les poignets plus vite qu'en single-under. Le classique « DU » des tableaux de WOD.",
    difficulte: 3,
    muscles: ["mollets", "avant-bras", "épaules", "gainage"],
    equipement: ["corde à sauter"],
    alias: ["DU"],
    adaptations: [
      { nom: "Single-under", description: "Un tour de corde par saut : la base indispensable.", niveau: "débutant", ordre: 1 },
      { nom: "Single-under rapide (fast singles)", description: "Tourne vite sans double : prépare les poignets.", niveau: "débutant", ordre: 2 },
      { nom: "Singles + un double tous les 5 sauts", description: "Enchaîne 5 singles puis tente un double, répète.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Sauter trop haut ou trop en arrière (la corde accroche les pieds).",
      "Tourner avec les bras entiers au lieu des poignets.",
      "Pieds qui se croisent à la réception.",
    ],
    videos: [v("Cfak134I5Gg", "Tutoriel Double Under en CrossFit (FR)", "YouTube", 70, "FR", true)],
  }),
  ex({
    slug: "run",
    nomEn: "Run",
    nomFr: "Course à pied",
    description:
      "Course sur la distance indiquée (ex. 400 m, 200 m, 1 km). En WOD, on court généralement autour de la box. Garde une allure soutenable si le WOD est long.",
    difficulte: 1,
    muscles: ["jambes", "cardio"],
    equipement: [],
    alias: ["course"],
    adaptations: [
      { nom: "Marche rapide", description: "Si la course est trop intense pour ton niveau actuel.", niveau: "débutant", ordre: 1 },
      { nom: "Fractionné marche/course", description: "Alterne 1 min de course et 1 min de marche.", niveau: "débutant", ordre: 2 },
    ],
    erreurs: [
      "Partir trop vite et finir le WOD épuisé.",
      "Négliger l'échauffement avant un run long.",
    ],
    videos: [v("dQw4w9WgXcQ", "Gestion de l'allure en WOD", "WODLens", 55)],
  }),
  ex({
    slug: "row",
    nomEn: "Row",
    nomFr: "Rameur",
    description:
      "Sur le rameur (Concept2) : tu tires la poignée vers le torse en poussant dans les jambes, bras tendus au retour. Le score s'exprime en calories (ex. 15 cal) ou en mètres (ex. 500 m).",
    difficulte: 2,
    muscles: ["dos", "jambes", "cardio", "avant-bras"],
    equipement: ["rameur"],
    alias: ["ERG", "rameur", "rowing"],
    adaptations: [
      { nom: "Rameur à faible résistance", description: "Baisse le clapet (1-3) pour un rythme plus fluide si tu débutes.", niveau: "débutant", ordre: 1 },
      { nom: "Volume réduit", description: "Réduis le nombre de calories demandé avec l'accord du coach.", niveau: "débutant", ordre: 2 },
      { nom: "Ski erg ou vélo", description: "Autres machines cardio si le rameur n'est pas disponible.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Tirer avec les bras avant les jambes (ordre : jambes, dos, bras).",
      "Dos arrondi pendant le tirage.",
      "Rythme trop rapide qui épuise les bras avant les jambes.",
    ],
    videos: [v("dQw4w9WgXcQ", "Rameur — technique", "WODLens", 65)],
  }),
  ex({
    slug: "bike",
    nomEn: "Bike",
    nomFr: "Vélo d'ergomètre",
    description:
      "Sur l'Assault Bike ou l'Echo Bike : tu pédales le plus vite possible. Le score est en calories (ex. 20 cal). Machine très intense sur de courtes durées.",
    difficulte: 2,
    muscles: ["jambes", "cardio", "bras"],
    equipement: ["vélo air bike"],
    alias: ["AB", "assault bike", "echo bike"],
    adaptations: [
      { nom: "Objectif de calories réduit", description: "Ex. 10 cal au lieu de 20.", niveau: "débutant", ordre: 1 },
      { nom: "Rythme modéré soutenu", description: "Pédale à allure régulière plutôt qu'en sprint si le WOD est long.", niveau: "intermédiaire", ordre: 2 },
    ],
    erreurs: [
      "Sprinter 5 s puis s'arrêter : rythme en dents de scie inefficace.",
      "Oublier de tirer avec les bras sur l'Assault Bike (le guidon bouge aussi).",
    ],
    videos: [v("dQw4w9WgXcQ", "Assault Bike — gestion de l'effort", "WODLens", 50)],
  }),
  ex({
    slug: "ski-erg",
    nomEn: "Ski Erg",
    nomFr: "Ski erg",
    description:
      "Tu tires simultanément deux poignées vers le bas tout en fléchissant légèrement les jambes, puis tu reviens bras tendus. Score en calories. Excellent pour le haut du corps et le cardio.",
    difficulte: 2,
    muscles: ["dorsaux", "épaules", "jambes", "cardio"],
    equipement: ["ski erg"],
    alias: ["SKI"],
    adaptations: [
      { nom: "Objectif de calories réduit", description: "Rythme modéré, volume diminué.", niveau: "débutant", ordre: 1 },
      { nom: "Rameur à la place", description: "Machine cardio alternative si le ski erg est pris.", niveau: "débutant", ordre: 2 },
    ],
    erreurs: [
      "Tirer avec les bras seuls, sans engager les jambes et le dos.",
      "Dos qui s'arrondit à chaque tirage.",
      "Rythme trop rapide qui brûle les avant-bras.",
    ],
    videos: [v("dQw4w9WgXcQ", "Ski erg — technique", "WODLens", 48)],
  }),
  ex({
    slug: "ghd-sit-up",
    nomEn: "GHD Sit-Up",
    nomFr: "Abdominal sur machine GHD",
    description:
      "Assis sur la machine GHD, pieds bloqués, tu descends le buste en arrière jusqu'à être presque allongé (dos en extension), puis tu remontes en contractant les abdominaux.",
    difficulte: 3,
    muscles: ["abdominaux", "fléchisseurs de hanche"],
    equipement: ["machine GHD"],
    alias: ["GHD"],
    adaptations: [
      { nom: "Abdominal classique au sol", description: "Sit-up classique, buste de allongé à assis.", niveau: "débutant", ordre: 1 },
      { nom: "GHD sit-up avec amplitude réduite", description: "Ne descends pas complètement en arrière.", niveau: "débutant", ordre: 2 },
      { nom: "V-up au sol", description: "Buste et jambes se rejoignent en V, sans machine.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Se relever avec l'élan des bras au lieu des abdominaux.",
      "Dos qui ne descend pas assez pour compter la rep complète.",
      "Négliger le verrouillage des pieds dans les cales.",
    ],
    videos: [v("dQw4w9WgXcQ", "GHD sit-up — exécution", "WODLens", 52)],
  }),
  ex({
    slug: "rope-climb",
    nomEn: "Rope Climb",
    nomFr: "Grimper à la corde",
    description:
      "Tu montes à la corde jusqu'à la marque indiquée (souvent 4-5 m), en utilisant les jambes pour bloquer la corde (technique du « J » ou du « S »), puis tu redescends de façon contrôlée.",
    difficulte: 4,
    muscles: ["dorsaux", "biceps", "avant-bras", "gainage"],
    equipement: ["corde"],
    alias: ["RC"],
    adaptations: [
      { nom: "Grimpe basse (2-3 m)", description: "Monte moins haut pour apprendre la technique de blocage des jambes.", niveau: "débutant", ordre: 1 },
      { nom: "Monte avec les jambes, descends sans", description: "Travaille la descente « legless » pour renforcer les bras.", niveau: "intermédiaire", ordre: 2 },
      { nom: "Grimpe assis au sol", description: "Assis, tu tires la corde main sur main pour monter : travail des bras sans équilibre.", niveau: "débutant", ordre: 3 },
    ],
    erreurs: [
      "Ne pas bloquer la corde avec les jambes : tu glisses et tu t'épuises.",
      "Monter bras seuls sans les jambes.",
      "Redescendre trop vite (risque de brûlure aux mains).",
    ],
    videos: [v("dQw4w9WgXcQ", "Grimper à la corde — technique J", "WODLens", 78)],
  }),
  ex({
    slug: "handstand-walk",
    nomEn: "Handstand Walk",
    nomFr: "Marche sur les mains",
    description:
      "En équilibre sur les mains, tu avances en « marchant » avec les mains sur la distance indiquée (ex. 10 m). Nécessite un bon handstand et des épaules solides.",
    difficulte: 5,
    muscles: ["épaules", "triceps", "gainage"],
    equipement: ["mur (optionnel)"],
    alias: ["HSW"],
    adaptations: [
      { nom: "Handstand hold contre le mur", description: "Tiens l'équilibre 20-30 s sans bouger : la base.", niveau: "débutant", ordre: 1 },
      { nom: "Wall walk", description: "Les pieds montent le long du mur en marchant avec les mains : progression vers le handstand.", niveau: "débutant", ordre: 2 },
      { nom: "Handstand walk sur 2-3 m", description: "Maîtrise l'équilibre avant d'allonger la distance.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Dos creusé en équilibre (banane) : serre les fessiers et le ventre.",
      "Regarder vers l'avant au lieu de regarder entre les mains.",
      "Essayer de marcher avant de tenir l'équilibre 30 s.",
    ],
    videos: [v("dQw4w9WgXcQ", "Handstand walk — progressions", "WODLens", 85)],
  }),
  ex({
    slug: "pistol",
    nomEn: "Pistol",
    nomFr: "Squat sur une jambe",
    description:
      "Squat complet sur une seule jambe, l'autre jambe tendue devant toi. Allonge le bras opposé devant pour l'équilibre. Grande amplitude et grand contrôle requis.",
    difficulte: 4,
    muscles: ["quadriceps", "fessiers", "gainage", "chevilles"],
    equipement: [],
    alias: ["pistol squat"],
    adaptations: [
      { nom: "Pistol sur box basse", description: "Descends jusqu'à toucher une box basse, jambe tendue devant.", niveau: "débutant", ordre: 1 },
      { nom: "Pistol en tenant un élastique", description: "Élastique tenu devant toi pour t'aider à remonter.", niveau: "débutant", ordre: 2 },
      { nom: "Squat bulgare (split squat)", description: "Pied arrière sur une box, squat sur la jambe avant : plus stable.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Genou qui rentre vers l'intérieur.",
      "Talon du pied d'appui qui se lève.",
      "Buste qui penche trop en avant et fait perdre l'équilibre.",
    ],
    videos: [v("dQw4w9WgXcQ", "Pistol squat — progressions", "WODLens", 72)],
  }),
  ex({
    slug: "devils-press",
    nomEn: "Devil's Press",
    nomFr: "Devil's press",
    description:
      "Au sol avec deux haltères : tu fais une pompe, puis en te relevant tu fais un arraché des deux haltères jusqu'au-dessus de la tête bras tendus, et tu les reposes au sol.",
    difficulte: 4,
    muscles: ["tout le corps", "épaules", "pectoraux", "gainage"],
    equipement: ["2 haltères"],
    alias: [],
    adaptations: [
      { nom: "Pompe + press séparés", description: "Pompe au sol, puis debout tu fais un développé avec les haltères.", niveau: "débutant", ordre: 1 },
      { nom: "Devil's press avec haltères plus légers", description: "Charge réduite pour enchaîner les reps.", niveau: "débutant", ordre: 2 },
    ],
    erreurs: [
      "Haltères qui cognent le sol brutalement à la descente.",
      "Arraché fait avec les bras seuls, dos arrondi.",
      "Oublier de verrouiller les bras au-dessus de la tête.",
    ],
    videos: [v("dQw4w9WgXcQ", "Devil's press — exécution", "WODLens", 60)],
  }),
  ex({
    slug: "sled-push",
    nomEn: "Sled Push",
    nomFr: "Pousser le traîneau",
    description:
      "Tu pousses le traîneau chargé sur la distance indiquée, mains sur les montants, corps penché en avant (environ 45°).",
    difficulte: 2,
    muscles: ["quadriceps", "fessiers", "mollets", "cardio"],
    equipement: ["traîneau (sled)", "poids"],
    alias: ["sled", "SP"],
    adaptations: [
      { nom: "Charge réduite", description: "Moins de poids sur le traîneau.", niveau: "débutant", ordre: 1 },
      { nom: "Distance réduite", description: "Moitié de la distance prescrite.", niveau: "débutant", ordre: 2 },
    ],
    erreurs: [
      "Pousser avec les bras seuls au lieu des jambes.",
      "Dos arrondi au lieu de rester droit et penché.",
      "S'arrêter avant la distance prescrite.",
    ],
    videos: [v("dQw4w9WgXcQ", "Sled push — posture", "WODLens", 45)],
  }),
  ex({
    slug: "walking-lunge",
    nomEn: "Walking Lunge",
    nomFr: "Fente marchée",
    description:
      "En avançant, tu fais de grandes fentes : genou arrière frôle le sol, buste droit, puis tu avances l'autre jambe. Distance souvent exprimée en mètres (ex. 20 m).",
    difficulte: 2,
    muscles: ["quadriceps", "fessiers", "gainage"],
    equipement: [],
    alias: ["WL", "fente", "lunge"],
    adaptations: [
      { nom: "Fentes statiques", description: "Sur place, une jambe après l'autre, sans avancer.", niveau: "débutant", ordre: 1 },
      { nom: "Fentes avec mains sur la tête", description: "Pour forcer le buste droit (plus difficile).", niveau: "intermédiaire", ordre: 2 },
    ],
    erreurs: [
      "Genou avant qui dépasse largement la pointe du pied.",
      "Buste qui penche en avant.",
      "Pas assez longs : le genou arrière ne touche presque pas le sol.",
    ],
    videos: [v("dQw4w9WgXcQ", "Fentes marchées — technique", "WODLens", 42)],
  }),
  ex({
    slug: "russian-twist",
    nomEn: "Russian Twist",
    nomFr: "Torsion russe",
    description:
      "Assis, jambes fléchies ou tendues, tu fais tourner le buste d'un côté à l'autre, idéalement avec un med ball ou un disque tenu dans les mains (optionnel). Chaque toucher de main d'un côté = 1 rep.",
    difficulte: 1,
    muscles: ["obliques", "gainage"],
    equipement: ["med ball (optionnel)"],
    alias: ["RT"],
    adaptations: [
      { nom: "Russian twist sans poids", description: "Mains jointes devant la poitrine, même rotation.", niveau: "débutant", ordre: 1 },
      { nom: "Russian twist pieds au sol", description: "Pieds posés au sol pour plus de stabilité.", niveau: "débutant", ordre: 2 },
      { nom: "Russian twist jambes tendues (V-sit)", description: "Jambes levées : plus difficile pour le gainage.", niveau: "confirmé", ordre: 3 },
    ],
    erreurs: [
      "Tourner avec les bras seuls, sans engager les abdominaux.",
      "Dos arrondi pendant la rotation.",
      "Compter un rep par côté au lieu d'un rep par toucher complet.",
    ],
    videos: [v("dQw4w9WgXcQ", "Russian twist — exécution", "WODLens", 40)],
  }),
  ex({
    slug: "sit-up",
    nomEn: "Sit-Up",
    nomFr: "Abdominal classique",
    description:
      "Allongé sur le dos, pieds au sol : tu remontes le buste jusqu'à assis (mains derrière la tête ou sur la poitrine), puis tu redescends. Version au sol, sans machine.",
    difficulte: 1,
    muscles: ["abdominaux", "fléchisseurs de hanche"],
    equipement: [],
    alias: ["SU", "abdo", "situp"],
    adaptations: [
      { nom: "Sit-up avec mains sur les cuisses", description: "Tu fais glisser les mains vers les genoux pour t'aider à monter.", niveau: "débutant", ordre: 1 },
      { nom: "Sit-up amplitude réduite", description: "Remonte seulement jusqu'à mi-hauteur.", niveau: "débutant", ordre: 2 },
      { nom: "GHD sit-up", description: "Sur machine GHD, amplitude complète : la version « normale » du WOD.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Se tirer avec les mains derrière la nuque (tension cervicale).",
      "Pieds non ancrés qui glissent.",
      "Redescendre en se laissant tomber.",
    ],
    videos: [v("dQw4w9WgXcQ", "Sit-up — bases", "WODLens", 38)],
  }),
  ex({
    slug: "v-up",
    nomEn: "V-Up",
    nomFr: "Abdominal en V",
    description:
      "Allongé, bras tendus au-dessus de la tête : tu remontes simultanément le buste et les jambes tendues jusqu'à former un V avec le corps, puis tu redescends.",
    difficulte: 2,
    muscles: ["abdominaux", "fléchisseurs de hanche"],
    equipement: [],
    alias: ["V up"],
    adaptations: [
      { nom: "Sit-up classique", description: "Monte le buste seul, jambes au sol.", niveau: "débutant", ordre: 1 },
      { nom: "V-up avec jambes fléchies", description: "Genoux pliés, tu rejoins les mains aux genoux.", niveau: "débutant", ordre: 2 },
      { nom: "Tuck-up (genoux pliés, hanches levées)", description: "Seules les hanches montent, buste presque fixe.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Jambes qui se plient trop tôt (perte du V).",
      "Bras qui restent le long du corps au lieu de monter avec le buste.",
      "Retour au sol non contrôlé.",
    ],
    videos: [v("dQw4w9WgXcQ", "V-up — exécution", "WODLens", 36)],
  }),
  ex({
    slug: "ab-wheel-rollout",
    nomEn: "Ab Wheel Rollout",
    nomFr: "Rollout à la roue abdominale",
    description:
      "À genoux, roue (ab wheel) devant toi : tu fais rouler la roue vers l'avant en gardant le dos neutre et les abdominaux contractés, jusqu'aux bras presque tendus, puis tu reviens.",
    difficulte: 3,
    muscles: ["abdominaux", "dorsaux", "épaules"],
    equipement: ["ab wheel"],
    alias: ["ab wheel", "abwheel", "rollout"],
    adaptations: [
      { nom: "Rollout debout contre un mur", description: "Tu t'appuies sur le mur pour limiter l'amplitude.", niveau: "débutant", ordre: 1 },
      { nom: "Rollout à genoux, amplitude réduite", description: "Roule moins loin, garde le contrôle.", niveau: "débutant", ordre: 2 },
      { nom: "Plank (gainage)", description: "Position de planche 30-45 s, même travail du core.", niveau: "débutant", ordre: 3 },
    ],
    erreurs: [
      "Dos creusé pendant le rollout (risque lombaire).",
      "Aller trop loin et perdre le contrôle en bout de course.",
      "Fesses qui s'abaissent.",
    ],
    videos: [v("dQw4w9WgXcQ", "Ab wheel rollout — technique", "WODLens", 50)],
  }),
  ex({
    slug: "deadbug",
    nomEn: "Deadbug",
    nomFr: "Deadbug",
    description:
      "Allongé sur le dos, bras tendus vers le plafond, jambes en table (90°) : tu descends lentement le bras droit et la jambe gauche en gardant le bas du dos plaqué au sol, puis tu reviens et tu alternes.",
    difficulte: 1,
    muscles: ["abdominaux", "gainage"],
    equipement: ["haltères (optionnel)"],
    alias: ["dead bug"],
    adaptations: [
      { nom: "Deadbug sans bras", description: "Bras le long du corps, seules les jambes bougent.", niveau: "débutant", ordre: 1 },
      { nom: "Deadbug une jambe seule", description: "Bras fixes au plafond, une jambe descend à la fois.", niveau: "débutant", ordre: 2 },
      { nom: "Deadbug avec haltères", description: "Charge dans les mains, même mouvement (version WOD).", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Bas du dos qui se décolle du sol.",
      "Mouvement trop rapide, sans contrôle.",
      "Épaules qui montent vers les oreilles.",
    ],
    videos: [v("dQw4w9WgXcQ", "Deadbug — exécution lente", "WODLens", 45)],
  }),
  ex({
    slug: "floor-press",
    nomEn: "Dumbbell Floor Press",
    nomFr: "Développé couché au sol",
    description:
      "Allongé au sol, haltères en main au niveau de la poitrine, coudes à 45° : tu pousses les haltères vers le haut jusqu'aux bras tendus, puis tu redescends jusqu'à toucher le sol.",
    difficulte: 2,
    muscles: ["pectoraux", "triceps", "épaules"],
    equipement: ["2 haltères"],
    alias: ["floor press", "DB floor press", "dumbbell floor press"],
    adaptations: [
      { nom: "Floor press avec un seul haltère", description: "Un haltère à la fois, bras alternés.", niveau: "débutant", ordre: 1 },
      { nom: "Pompe au sol", description: "Mouvement de poussée sans charge.", niveau: "débutant", ordre: 2 },
      { nom: "Floor press pieds relevés", description: "Jambes en table pour plus de stabilité du core.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Coudes complètement écartés (90°), contraignant pour les épaules.",
      "Haltères qui cognent le sol brutalement.",
      "Fesses qui se lèvent du sol.",
    ],
    videos: [v("dQw4w9WgXcQ", "Floor press — exécution", "WODLens", 42)],
  }),
  ex({
    slug: "landmine-rotation",
    nomEn: "Landmine Rotation",
    nomFr: "Rotation à la landmine",
    description:
      "Une extrémité de la barre fixée au sol (landmine), tu tiens l'autre extrémité à deux mains devant la poitrine : tu fais pivoter le buste d'un côté à l'autre en gardant les hanches stables.",
    difficulte: 2,
    muscles: ["obliques", "gainage", "épaules"],
    equipement: ["barre + landmine"],
    alias: ["landmine", "landmine press"],
    adaptations: [
      { nom: "Rotation sans charge (mains vides)", description: "Même mouvement, bras tendus devant toi.", niveau: "débutant", ordre: 1 },
      { nom: "Rotation assis", description: "Assis, tu tournes le buste : moins d'amplitude.", niveau: "débutant", ordre: 2 },
      { nom: "Landmine press (développé)", description: "Tu pousses la barre vers le haut en tournant : variante.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Laisser les hanches tourner avec le buste (perte de stabilité).",
      "Bras qui se plient et attirent la barre vers soi.",
      "Amplitude trop grande qui fait perdre l'équilibre.",
    ],
    videos: [v("dQw4w9WgXcQ", "Landmine rotation — exécution", "WODLens", 40)],
  }),
  ex({
    slug: "hanging-plank",
    nomEn: "Hanging Plank",
    nomFr: "Planche en suspension",
    description:
      "En suspension à la barre, tu ramènes les genoux à 90° (hanches et genoux fléchis) et tu tiens la position en gainant, comme une planche mais accroché.",
    difficulte: 2,
    muscles: ["abdominaux", "avant-bras", "fléchisseurs de hanche"],
    equipement: ["barre de traction"],
    alias: ["hanging plank", "plank suspendu"],
    adaptations: [
      { nom: "Hanging knee hold", description: "Genoux à 90°, tu tiens juste la position.", niveau: "débutant", ordre: 1 },
      { nom: "Planche au sol", description: "Sur les avant-bras au sol, 30-45 s.", niveau: "débutant", ordre: 2 },
      { nom: "Hanging leg raises lentes", description: "Jambes tendues qui montent lentement, en contrôle.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Épaules qui montent vers les oreilles au lieu de rester basses.",
      "Dos creusé (hanches qui tombent en arrière).",
      "Tenir en apnée : penser à respirer.",
    ],
    videos: [v("dQw4w9WgXcQ", "Hanging plank — exécution", "WODLens", 38)],
  }),
  ex({
    slug: "goblet-squat",
    nomEn: "Goblet Squat",
    nomFr: "Squat avec kettlebell devant la poitrine",
    description:
      "Une kettlebell tenue verticalement contre la poitrine (par la « corne »), tu fais un squat complet en gardant les coudes rentrés et le buste droit.",
    difficulte: 2,
    muscles: ["quadriceps", "fessiers", "gainage"],
    equipement: ["kettlebell"],
    alias: ["KB goblet", "goblet", "KB goblet squat", "kettlebell goblet"],
    adaptations: [
      { nom: "Goblet squat sans poids", description: "Mains jointes devant la poitrine, squat au poids du corps.", niveau: "débutant", ordre: 1 },
      { nom: "Squat sur box", description: "Descends jusqu'à toucher une box basse.", niveau: "débutant", ordre: 2 },
      { nom: "Goblet squat tempo", description: "Descente en 3 s pour plus de contrôle.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Kettlebell qui s'écarte de la poitrine (coudes qui tombent).",
      "Genoux qui rentrent à la remontée.",
      "Talons qui se lèvent.",
    ],
    videos: [v("dQw4w9WgXcQ", "Goblet squat — exécution", "WODLens", 44)],
  }),
  ex({
    slug: "ring-row",
    nomEn: "Ring Row / Australian Pull-Up",
    nomFr: "Row aux anneaux (traction australienne)",
    description:
      "Anneaux réglés bas, corps incliné sous les anneaux, talons au sol : tu tires ta poitrine vers les anneaux, coudes près du corps. C'est la « traction australienne », idéale pour débuter la traction.",
    difficulte: 2,
    muscles: ["dorsaux", "biceps", "postérieur de l'épaule"],
    equipement: ["anneaux"],
    alias: ["australian pull up", "australian row", "ring row", "traction australienne"],
    adaptations: [
      { nom: "Ring row anneaux plus hauts", description: "Corps plus vertical = plus facile.", niveau: "débutant", ordre: 1 },
      { nom: "Ring row pieds sur box", description: "Pieds surélevés = corps plus horizontal = plus dur.", niveau: "intermédiaire", ordre: 2 },
      { nom: "Traction à la barre (pull-up)", description: "La version suivante, quand la row est facile.", niveau: "intermédiaire", ordre: 3 },
    ],
    erreurs: [
      "Tirer avec les bras en écartant les coudes (pas de traction du dos).",
      "Hanches qui s'affaissent sous les anneaux.",
      "Poitrine qui ne touche pas les anneaux.",
    ],
    videos: [v("dQw4w9WgXcQ", "Australian pull-up / ring row — exécution", "WODLens", 48)],
  }),
];

for (const e of EXERCICES) {
  for (const vid of e.videos) {
    if (!vid.curated) {
      vid.recherche = `${e.nomEn} crossfit tutoriel`;
    }
  }
}

export function ficheParSlug(slug: string): ExerciceFiche | undefined {
  const s = slug.toLowerCase().trim();
  return EXERCICES.find((e) => e.slug === s);
}
