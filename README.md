# WODLens

Application mobile d'aide aux débutants en CrossFit : photographie le tableau du WOD, l'app le décode en français (format, exercices, reps, charges), explique chaque mouvement avec une vidéo et propose des adaptations hiérarchisées par niveau.

## Stack

- React Native + Expo (SDK 58), TypeScript strict
- Expo Router (routes par fichiers, typed routes)
- Zod pour la validation du JSON de décodage
- AsyncStorage pour le cache local (historique, profil, feedback) — glossaire et fiches embarqués, donc consultables hors-ligne
- expo-camera / expo-image-picker pour le scan

## Lancer

```bash
npm install
node scripts/make-icons.mjs  # génère les icônes assets/*.png (PNG binaires non commités)
npm start          # puis scanner le QR code avec Expo Go
npm run web        # version web de démo
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

## Routes

| Route | Écran |
|---|---|
| `/` | Accueil + bouton scan + récents |
| `/scan` | Caméra (expo-camera) ou import galerie |
| `/analyse/[id]` | Progression de l'analyse en 4 étapes |
| `/wod/[id]` | WOD décodé (format, exercices dépliables, termes à vérifier) |
| `/wod/[id]/[slug]` | Fiche exercice : vidéo, adaptations, erreurs courantes |
| `/glossaire` | 150+ termes avec recherche |
| `/historique` | WODs scannés (stockage local) |
| `/profil` | Niveau, compte (V1.1), hors-ligne |

## Architecture du pipeline de décodage

`src/services/decode.ts` : `runPipeline(photoUri)` simule le backend (stub avec WOD JSON
mocké dans `src/data/mockWod.ts`), valide la sortie avec un schéma Zod (`src/schemas.ts`),
puis enrichit avec le contenu éditorial local (`src/data/exercices.ts`, `src/data/termes.ts`)
et persiste dans AsyncStorage.

Pour brancher un vrai backend : remplacer `appelBackendStub` par un appel à la route API
(vision multimodale → JSON strict), le reste du pipeline (validation Zod, enrichissement,
cache) reste inchangé. Le cache par hash d'image et le quota gratuit sont à ajouter côté
backend (V1.1).

## Structure

```
app/                  routes Expo Router
  (tabs)/             onglets : accueil, glossaire, historique, profil
  scan.tsx            prise de vue
  analyse/[id].tsx    étapes d'analyse
  wod/[id]/           WOD décodé + fiche exercice
components/           composants UI (thème sombre, accent orange)
src/
  theme.ts            design tokens
  types.ts            types métier
  schemas.ts          schéma Zod du JSON WOD
  data/               termes (177), exercices (40 fiches), WODs mock
  services/           decode (pipeline), dictionary, storage, format
```

## Backend de décodage (vraie IA)

Le décodage réel passe par un petit serveur local qui proxy la photo vers un modèle de
vision Mistral (`mistral-small-latest` par défaut, repli auto sur `ministral-14b-latest` puis
`mistral-large-latest` — Pixtral est retiré de l'API en 2026) et renvoie un WOD en JSON strict
(validé ensuite par Zod côté app) :

```bash
# 1. Clé API gratuite sur https://console.mistral.ai (La Plateforme → API Keys)
# 2. Créer un fichier .env à la racine (JAMAIS commité, voir .gitignore) :
echo 'MISTRAL_API_KEY=ta_cle' > .env
# 3. Lancer le backend (dans un 2e terminal) :
node server/decode.mjs        # écoute sur 0.0.0.0:3000
# 4. Lancer l'app normalement :
npm start
```

L'app détecte automatiquement le backend sur le réseau local (même Wi-Fi que le PC,
port 3000 ouvert). `GET /health` pour vérifier. Le serveur met en cache par hash SHA-256
de l'image (pas d'appel payant en double). Sans clé / sans serveur, l'app retombe en
**mode démo** (WOD mock, badge « Mode démo » affiché).

Sans clé, pour tester le chemin HTTP complet : `DECODE_MOCK=1 node server/decode.mjs`.

En production : porter le handler `server/decode.mjs` dans une fonction serverless
(Vercel / Cloudflare Worker) avec cache persistant et quota par utilisateur, et définir
`EXPO_PUBLIC_DECODE_API_URL` dans l'app. Le prompt envoie la liste des 40 slugs + 177
abréviations connues (`server/wodlens-context.json`, régénérable depuis `src/data/`).

## Données mock

- Les WOD renvoyés par le stub (`src/data/mockWod.ts`) sont réalistes (10-12 exercices).
- 8 mouvements ont une **vidéo curée** (vraie vidéo YouTube FR, badge « VIDÉO CURÉE") ;
  les autres ouvrent une **recherche YouTube** ciblée (« X crossfit tutoriel », badge
  « RECHERCHE YOUTUBE »). La base curée complète (< 90 s, FR) arrive en phase 2.
