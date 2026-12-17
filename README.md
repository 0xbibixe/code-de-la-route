# Permis Pocket

Application web (PWA mobile-first, hors ligne) pour s'entraîner à l'épreuve théorique générale (ETG) du code de la route français, avec le workflow d'une app de type Duolingo : leçons courtes, XP, séries, cœurs, révision espacée des erreurs. Contenu en français, questions originales, chacune avec sa source datée (`source.url`, `date`, `ref`, `verified`).

## Commandes

```bash
npm install
npm run dev               # serveur de développement Vite
npm run build             # typecheck + build de production
npm test                  # tests unitaires (Vitest)
npm run typecheck         # tsc --noEmit
npm run validate:content  # schéma + politique de sources + rapport de couverture (thème / type / médias)
npm run audit:content     # biais de réponses (position, longueur, vrai/faux)
npm run test:e2e          # Playwright (build + vite preview, Chromium)
npm run icons             # régénère les icônes PWA dans public/icons
node docs/design/tools/build-assets.mjs   # régénère mascotte, emblèmes, succès (src/assets)
```

## Contenu

- 12 thèmes : les thèmes 1 à 10 du référentiel ETG, plus « Signalisation » (11) et « Priorités et intersections » (12). Voir `src/content/catalog.ts`.
- `src/content/courses/<slug>.json` : un fichier par thème, validé par `src/content/schema.ts` (types `mcq`, `multi`, `truefalse`, `blank`, `order`, `match` ; `media` optionnel : `sign`, `scene`, `clip`).
- Règles du validateur (`scripts/validate-content.ts`) : source en https, `date` et `verified` jamais dans le futur, source de plus de 5 ans refusée sauf si `ref` cite un article de loi.
- Scènes animées : `src/scenes/` (contrat dans `src/scenes/README.md`). Panneaux : `public/signs/<code>.svg`. Clips : `public/clips/<ref>.mp4` (+ `.jpg` d'affiche).
- Sans fichier de contenu, l'app affiche « Contenu en cours de préparation ». Fixture de test : `tests/fixtures/demo-fixture.json`.

## Installation et hors ligne (PWA)

- **Android / Chrome / Edge** : après la première leçon terminée, une carte « Installe Permis Pocket » apparaît sur l'accueil.
- **iPhone / iPad (Safari)** : Partager, puis « Ajouter à l'écran d'accueil ».
- **Hors ligne** : le service worker (vite-plugin-pwa, Workbox) met en cache l'application, tous les thèmes, les scènes et les médias. La progression reste sur l'appareil (`localStorage`, clé `permis-pocket`).
- Le service worker n'est actif que sur le build de production (`npm run build && npx vite preview`).

## Structure

- `src/content/` : schéma, catalogue, chargement paresseux des thèmes
- `src/engine/` : notation (`grade.ts`), sessions, XP, cœurs, séries, révision espacée, succès
- `src/ui/player/` : lecteur de leçon, exercices (`exercises/`), médias de question (`QuestionMedia.tsx`, `media/`)
- `src/styles/tokens.css` : palette et jetons (clair / sombre)
- `src/pwa/` : invitation à installer, messages du service worker
- `tests/e2e/` : Playwright (hors ligne, manifeste, axe, parcours)

## Examen blanc

`/examen` : 40 questions tirées selon le poids des thèmes, 35 bonnes réponses pour réussir (service-public.fr, vérifié le 27/04/2026), sans correction pendant l'épreuve. Une question à réponses multiples n'est juste que si l'ensemble exact est coché. Le chronomètre (30 s par défaut, réglable) et ce barème des réponses multiples sont des **estimations** : l'administration ne les publie pas. Elles sont signalées comme telles dans l'app.

## Fiabilité du contenu et limites connues

- Chaque question cite sa source (Code de la route consolidé via Légifrance, arrêtés, service-public.fr, sécurité routière) avec sa date. Audit question par question de tout le contenu, puis contre-vérification indépendante d'un échantillon aléatoire de 48 questions (48 correctes).
- La banque officielle d'environ 1 000 questions n'est pas publique : l'app couvre le programme officiel avec des questions originales, elle ne reproduit pas l'examen.
- Sujets volontairement absents faute de source officielle lisible : voyants du tableau de bord, vitesse engagée et roues braquées à l'arrêt en pente, ouverture « à la hollandaise », statut ZFE/bonus-malus. Détail : `docs/research/excluded-*.md`.
- Les dates de source qui ne donnent que le mois portent un jour « 01 » par convention.
- Scènes et panneaux sont schématiques (distances non à l'échelle) ; trois panneaux (B56, M12, C26a) sont décrits en texte faute de dessin vérifié.
- Légifrance et service-public bloquent les robots : le Code consolidé se télécharge depuis codes.droit.org (`node scripts/legi.mjs R412-12`, voir `scripts/legi.mjs`).

## Clips Blender

`blender/` : kit de scène (Blender 5.3, EEVEE) et un script par clip dans `blender/scenes/`. `python blender/render_all.py` rend les clips absents ou modifiés vers `public/clips/` (MP4 540×960, 24 i/s, 0,15 à 0,8 Mo, + affiche JPG).

## Publier sur GitHub

```bash
git remote add origin <url-du-depot>
git push -u origin code-route
```
La branche `code-route` est orpheline : historique propre, sans lien avec l'ancienne app.
