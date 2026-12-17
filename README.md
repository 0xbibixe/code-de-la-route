# Claude Academy - Entraînement

Application web (PWA mobile-first) qui transforme les cours de [Claude Academy](https://academy.claude.com/fr/courses) en séances d'entraînement courtes et ludiques. Contenu en français, questions originales (aucune copie du texte des cours).

## Commandes

```bash
npm install
npm run dev               # serveur de développement Vite
npm run build             # typecheck + build de production
npm test                  # tests unitaires (Vitest)
npm run typecheck         # tsc --noEmit
npm run validate:content  # valide le contenu des 30 cours
npm run validate:content -- --only slug1,slug2   # valide seulement ces cours
npm run test:e2e          # Playwright (build + vite preview, Chromium) : hors ligne, manifeste
npm run icons             # régénère les icônes PWA dans public/icons
```

## Installation et hors ligne (PWA)

Pocket Academy est une application web installable qui marche sans connexion.

- **Android / Chrome / Edge** : après la première leçon terminée, une carte « Installe Pocket Academy » apparaît sur l'accueil. « Installer » ouvre la fenêtre d'installation du navigateur ; « Plus tard » la masque définitivement (mémorisé dans `localStorage`, clé `pocket-academy-install-dismissed`). On peut aussi passer par le menu du navigateur, « Installer l'application ».
- **iPhone / iPad (Safari)** : touche le bouton Partager, puis « Ajouter à l'écran d'accueil ». L'accueil affiche cette astuce après la première leçon, sauf si l'app est déjà ouverte depuis l'écran d'accueil.
- **Hors ligne** : au premier chargement, le service worker (vite-plugin-pwa, Workbox) met en cache toute l'application : coquille, polices, icônes et les 30 cours. Un petit message « Hors-ligne prêt » s'affiche une seule fois quand c'est fait. Ensuite, catalogue, leçons et révisions marchent sans réseau ; la progression reste stockée sur l'appareil.
- **Mises à jour** : mode `autoUpdate`. Une nouvelle version s'installe en arrière-plan et la page se recharge d'elle-même ; si une version reste en attente, un message « Nouvelle version prête » propose « Recharger ».
- **Contenu à la demande** : chaque cours est un fichier JS séparé, chargé seulement quand une page en a besoin. Le bundle initial ne contient que le catalogue (métadonnées), pas le contenu des cours.
- **Icônes** : `public/icons` (192, 512, maskable 512, apple-touch-icon 180, favicon). Ce sont des icônes provisoires originales (fond indigo, étincelle orange) générées par `scripts/make-icons.mjs`. Pour les remplacer par la mascotte finale : déposer `public/icons/icon.svg` et `public/icons/icon-maskable.svg` (viewBox 512, contenu du maskable dans le cercle central de 80 %), puis `node scripts/make-icons.mjs --from-svg`. Les noms des PNG ne changent pas.
- Le service worker n'est actif que sur le build de production (`npm run build && npx vite preview`), pas avec `npm run dev`. Il faut HTTPS (ou `localhost`).

## Structure

- `src/content/schema.ts` : schéma zod des cours, leçons et questions
- `src/content/catalog.ts` : catalogue des 30 cours (478 leçons officielles)
- `src/content/courses/<slug>.json` : contenu de chaque cours
- `scripts/validate-content.ts` : validateur de contenu
- `src/ui/hooks/courseStore.ts` : chargement des cours à la demande (un chunk par cours)
- `src/pwa/` : invitation à installer, détection iOS / mode autonome, messages du service worker
- `tests/e2e/offline.spec.ts` : test Playwright hors ligne
