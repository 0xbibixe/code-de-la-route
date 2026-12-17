# Code de la route gamifié — design (brouillon, à approuver)

## Intention
Victor prépare l'ETG (épreuve théorique générale, France). Il veut s'entraîner sur téléphone, en déplacement, de façon ludique (DA/workflow Duolingo). But : réussir l'examen. Les questions et thèmes travaillés doivent correspondre à ceux de l'examen réel et être exacts et à jour.

## Objectifs
- Couvrir de façon exhaustive le programme officiel ETG (tous les thèmes du référentiel en vigueur) avec une banque de questions originales, exactes, datées.
- Format examen respecté : QCM sur photo/vidéo, réponses multiples possibles, durée de réponse limitée, 40 questions, seuil de réussite. Un mode « examen blanc » reproduit ce format. Valeurs exactes confirmées par la recherche web (sources officielles) avant implémentation.
- Gamification : parcours en unités/leçons, XP, séries (streak), cœurs, ligues optionnelles, révision espacée des erreurs, mascotte, sons/haptique légers.
- Questions de mise en situation : animation in-app (SVG/framer-motion, assets Figma) pour la majorité ; ~10-15 clips Blender (vue conducteur) pour les scènes phares.
- Mobile first, PWA installable, 100 % offline, sessions de 3 min, usage une main.
- Accessibilité (axe vert), contraste, `prefers-reduced-motion`.

## Non-objectifs
- Pas de backend, comptes, paiement, social.
- Pas d'app native.
- Pas de permis pratique/conduite.

## Anti-objectifs (échec même si « ça marche »)
- Contenu périmé ou inexact (une mauvaise règle apprise = échec à l'examen). Pas de copie verbatim de banques de questions propriétaires.
- Questions sans source ni date.
- Poids offline excessif (vidéos lourdes).

## Politique d'exactitude (règle centrale)
- Chaque question porte : `sourceUrl`, `sourceDate`, `lawRef` (article du Code de la route/arrêté), `lastVerified`.
- Priorité aux sources officielles (legifrance, securite-routiere.gouv.fr, service-public.fr, ministère de l'Intérieur) ; sources secondaires seulement pour recouper.
- Le validateur de contenu (zod + script) refuse toute question sans ces champs ou avec source > seuil d'âge sans revérification.
- Règles récentes (changements depuis 2024) cherchées explicitement ; en cas de conflit entre sources, la plus récente officielle gagne, le conflit est consigné dans `docs/research/`.
- Limite honnête : la banque officielle réelle de l'examen n'est pas publique. Couverture visée = tout le référentiel officiel + styles de questions de l'examen, pas les questions exactes.

## Contraintes
- Stack identique à l'app actuelle (React 19, Vite, zustand, framer-motion, zod, vitest, Playwright, axe) : le moteur de leçons est copié dans un nouveau dossier, l'app actuelle n'est pas modifiée.
- Dossier séparé : git worktree sur une branche orpheline `code-route` → historique vierge, prêt à être poussé vers un nouveau dépôt GitHub (call de ma part).
- Blender 5.3 headless (installé), MP4 H.264 480p, ≤ 1,5 Mo par clip, boucle 5-8 s.
- Langue : français.

## Approches considérées
- A. Tout Blender : réaliste mais ~25 vidéos max, lourd. Rejeté.
- B. Tout motion in-app : léger et massif, pas de vue conducteur. Rejeté seul.
- C. Hybride (choisi par Victor) : B pour le volume, Blender pour les scènes où la perspective conducteur compte. Livrer B d'abord, Blender en seconde vague.

## Phases et orchestration
1. Worktree + squelette (copie moteur, nouveau thème/DA, schéma de question étendu).
2. Recherche web parallèle (1 sous-agent par thème du référentiel) → `docs/research/<theme>.md` avec sources datées.
3. Rédaction des questions par thème (sous-agents) → JSON validé.
4. Scènes motion : assets Figma → composants SVG animés, scénarios paramétrés.
5. Clips Blender : kit de scène réutilisable + scripts paramétrés + rendu headless.
6. Boucle de vérification (moi, après chaque vague de sous-agents) : typecheck, vitest, validate:content, audit des sources, e2e mobile (390 px), axe, captures, revue code/sécurité. Corriger jusqu'au vert.
7. Livraison : README, instructions pour brancher le dépôt GitHub.

## À la charge du constructeur
Nom de l'app/mascotte, palette exacte (proche Duolingo, adaptée), structure précise des unités (suit les thèmes officiels), nombre exact de questions (guidé par la couverture, cible ≥ 600 pour viser l'exhaustivité), choix des scènes Blender phares.

## Calls de ma part à vérifier
- Branche orpheline plutôt que fork de l'historique.
- Cible ≥ 600 questions.
- Seuil d'examen et durée par question : issus de la recherche, pas de ma mémoire.
