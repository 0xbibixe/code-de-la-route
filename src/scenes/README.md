# Scènes animées (src/scenes)

Une scène illustre une mise en situation de l'examen (priorité, distance de sécurité, dépassement...)
sans vidéo lourde. Elle est référencée par une question via `media: { kind: "scene", ref: "<nom-du-fichier>", alt: "..." }`.

## Contrat

- Un fichier `src/scenes/<ref>.tsx`, `<ref>` en kebab-case (`demo-stop`, `priorite-droite-1`).
- **Export par défaut** : un composant React qui reçoit `SceneProps` (voir `types.ts`) :
  - `playing: boolean` : `true` = l'animation tourne, `false` = en pause ou pas commencée. Le composant doit
    alors afficher une image fixe parlante (jamais un écran vide).
  - `onEnd?: () => void` : appelé une fois quand l'animation arrive à son terme.
- Rendu : un unique `<svg viewBox="0 0 360 240">` (ratio 3:2, il s'adapte à la largeur), décoratif
  (`aria-hidden`) : le texte alternatif vient du champ `alt` de la question, jamais de la scène.
- Animations en **framer-motion** (`animate`, `useMotionValue`...), durée totale de **4 à 8 s**, sans boucle.
  Piloter `playing` avec les contrôles d'animation (`pause()` / `play()`), pas en démontant le composant.
- Aucune dépendance réseau, aucune police externe, couleurs de la palette de l'app
  (vert `#58cc02`, bleu `#1cb0f6`, rouge `#ff4b4b`, or `#ffc800`, gris `#e5e5e5` / `#afafaf`, texte `#4b4b4b`).
- Le lecteur ajoute les boutons Lecture / Pause / Rejouer et respecte `prefers-reduced-motion`
  (pas de lecture automatique) : la scène n'a rien à gérer de plus.
- Chargement paresseux via `import.meta.glob` (`src/ui/player/media/SceneView.tsx`) : un fichier absent
  affiche un emplacement de remplacement, il ne casse pas l'app.

## Exemple

`demo-stop.tsx` : une voiture freine et s'arrête derrière la ligne d'un STOP.
