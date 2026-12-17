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

## Groupe 1 (A hors AB, AB, G, D, EB ; J inchangés) — redessin finition
Fichier Figma : « Permis Pocket — Panneaux 1 » (https://www.figma.com/design/JI83tRetuaB75krRM42wie).
- 41 SVG remplacés (mêmes noms, viewBox, `<title>`/`<desc>`) : A13a…A9b, AB1, AB2, AB25, AB3a/b, AB4, AB6, AB7, G1, D21a, EB10.
- Triangles : bordure rouge ≈ 1/9 de la base, coins arrondis, liseré blanc extérieur, ombre portée plate (noir 16 %).
  Les pictogrammes sont les groupes d'origine recopiés tels quels (aucun chemin modifié) ; seule la coque change.
- Texte converti en tracés (Arimo Bold, métriquement équivalente à Arial) : « 10% » (A16), STOP (AB4), Ville 12 (D21a), VILLE (EB10).
- AB6/AB7 : ordre liseré blanc / bordure noire / fond jaune. G1 : bras arrondis + liseré blanc.
- J7 (manche à air) et J10 (balise) gardés tels quels : pictogrammes purs, sans coque à améliorer.
- Limite : polices Arial indisponibles dans Figma, remplacées par Arimo ; export arrondi à 0,1 unité.

## Panneaux B (seconde moitie, 34 fichiers B25 a B9i) : redessines
Fichier Figma « Permis Pocket — Panneaux 3 » (page « Panneaux B (2/2) »), un composant par panneau, planches
de 12 a 200 px et 48 px. Pictogrammes strictement identiques aux anciens SVG ; seule la finition change :
- disque B : bord rouge 15/96 du diametre (~1/6), fond blanc, pictogramme recentre (x0,93) pour garder le degagement ;
- disques bleus d'obligation et B6 : disque plein, liseré blanc fin, ombre portee en forme pleine (cercle a 18 % d'opacite) ;
- panneaux de fin (B31-B35, B51) : liseré noir 2,5 et barres masquees par un clipPath ;
- B52/B54 : carre arrondi bleu, liseré blanc, ombre portee pleine.
Texte converti en trace (Arimo Bold, metrique Arial). Limites : le texte « ZONE » n'a plus l'ajustement
textLength de l'ancien SVG (largeur naturelle) ; B31 a un diametre de rim de 47,75 au lieu de 48,5.
