# Panneaux : état du redessin Figma

Fichier Figma : « Permis Pocket — Scènes » (équipe Gnags), page « Panneaux — formes de base ».

## Fait
- Bibliothèque de composants des formes de base (sans pictogramme) : triangle AB, disque B, carré C,
  octogone B2a, cédez-le-passage AB3a, losange AB6 (`shape/*`). Couleurs et proportions reprises de
  `scripts/gen-signs.mjs`.

## Non remplacé : les 148 SVG de `public/signs/` restent ceux de `scripts/gen-signs.mjs`
Décision volontaire, par fidélité à l'arrêté du 24/11/1967 modifié :
- Chaque panneau combine forme, bordure, pictogramme et parfois texte. Redessiner les 148 sans
  référence officielle vectorielle reviendrait à réinterpréter chaque pictogramme (sens des flèches,
  silhouettes, chiffres). Sans certitude, la consigne est de garder le dessin actuel.
- Le transfert Figma vers dépôt passe par le contexte de l'agent (aucun accès disque depuis
  `use_figma`) : 148 exports de ~4 Ko ne sont pas réalistes dans cette session.
- B56, M12 et C26a restent absents (inchangé).

## Suite proposée
1. Compléter la bibliothèque Figma pictogramme par pictogramme (par familles : A, AB, B, C, D, M),
   en validant chacun par rapport à l'arrêté.
2. Exporter par lots et remplacer `public/signs/<code>.svg` (mêmes noms, mêmes viewBox, `index.json` inchangé).
3. Comparer chaque rendu à 48 px et 200 px à l'ancien SVG avant remplacement.
