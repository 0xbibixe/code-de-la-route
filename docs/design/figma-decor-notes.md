# Décor : état du redessin Figma

Fichier Figma : « Permis Pocket — Décor » (équipe Gnags), page « Décor », deux planches : statique (cône, croix de
Saint-André, boîtier de feux de PN, voiture de train, cavalier, agent, gilet, gyrophares, STOP et flèches au sol) et
paramétrique (toits, barrière, voie ferrée, passage piéton, zébra, cédez, bulles et badge de légende).

## Intégration (API publique du kit inchangée)
- `kit/sceneryArt.tsx` : cône (`TrafficCone`, nouveau), toits (`Building`), barrière, voie, croix, feux de PN.
- `kit/peopleArt.tsx` : cavalier, agent de la circulation, gilet, gyrophare avec ondes de sirène (orange et bleu).
- `kit/markingsArt.tsx` : STOP et flèches au sol en tracés (sans police) ; passage piéton, zébra et cédez affinés dans `Markings.tsx`.
- `kit/vehicleArt.ts` : nouvelle voiture `train` (84 x 22, comme le tramway) ; `priorites-pn-barrieres` l'utilise à la place des deux tramways.
- `kit/Legend.tsx` : texte des bulles à 11,5 px, bulle élargie si une ligne ne tient pas, contour et queue en un seul tracé.
- Les scènes appellent toujours `BarrierArm`, `Railway`, `RailLights`, `SaintAndrewCross`, `Horse`, `Agent`, `VestIcon`,
  `OrangeBeacon` : seul l'intérieur de ces composants change, mêmes boîtes englobantes.

## Limites
- Les SVG du dépôt sont les tracés des composants Figma réécrits proprement (l'export brut ajoute des remplissages parasites
  sur les tracés ouverts) ; les éléments de taille variable sont générés par code avec les mêmes règles que le dessin.
- Cônes : pas encore placés dans une scène (aucune ne les dessinait). `Officer` (dispositions légales) et `BeaconGlow` non refaits.
