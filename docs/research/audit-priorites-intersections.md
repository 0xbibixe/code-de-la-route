# Audit d'exactitude : cours `priorites-intersections` (73 questions)

Audit indépendant du 2026-12-17. Textes vérifiés avec `node scripts/legi.mjs` (Code de la route consolidé au 2026-11-26) ; dates `source.date` recoupées automatiquement (id LEGIARTI de l'URL = article cité en premier dans `ref`, état VIGUEUR, date d'entrée en vigueur identique) : aucune discordance. Panneaux AB1, AB3a, AB4, AB6, AB7, AB25 et A8 lus dans la copie de l'arrêté du 24 novembre 1967 hébergée par la préfecture de Haute-Saône (« Version en vigueur au 31 mai 2021 », art. 3-1 modifié par l'arrêté du 6 décembre 2011) : libellés conformes. La date `2021-05-31` des questions 0.1 et 1.6 est la date de cette version consolidée (imprimée sur le document), non une date par défaut ; `ref` précise désormais l'article.

Bilan : 50 OK, 23 CORRIGÉES (13 spec seule, 10 sur l'énoncé, les choix, l'explication ou la source), 0 supprimée. Aucun id ni `media.ref` modifié.

## Corrections de fond

- **4.8 (tramway)** : R414-13 n'interdit le dépassement que du côté des voyageurs. L'ancien énoncé laissait défendable « Oui, par la gauche, si la voie est libre », et la spec plaçait le tram dans la voie de V avec la voie de gauche libre. Énoncé : « Pouvez-vous le dépasser de ce côté ? » ; distracteur remplacé ; spec : tram au milieu, V dans la voie du côté des portes.
- **2.5 (giratoire à deux voies)** : l'énoncé parlait de changer de voie « pour préparer votre sortie » alors que la scène faisait passer V de la voie extérieure à l'intérieure ; la spec comptait aussi la sortie nord comme 3e sortie. Scénario refait : V sur la voie intérieure, passe à l'extérieure, clignotant droit, A à sa droite.
- **5.5 / 5.7** : exceptions de R414-11 non énoncées (ligne continue ; STOP, cédez-le-passage, R415-8, feux, agent), levées dans les choix.
- **Spec, toutes scènes** : le repère annonçait circulation à droite (nord x≈53, sud x≈47, est y≈47, ouest y≈53) mais plusieurs départs plaçaient les véhicules dans la voie opposée ou sur l'axe, et des panneaux (STOP, AB3a, AB6, B52) à gauche de la route. Corrigé pour éviter des scènes où l'on roule à gauche.

## Détail

| id | verdict | problème | correction | preuve |
|---|---|---|---|---|
| 0.1 | CORRIGÉ | ref sans article ; date 2021-05-31 = date de la copie, non expliquée | ref précisée : art. 3-1, version en vigueur au 31 mai 2021 ; date conservée | PDF : « Panneau AB 1 : Intersection où le conducteur est tenu de céder le passage aux véhicules débouchant de la ou des routes situées à sa droite » (art. 3-1, modifié arrêté du 6 déc. 2011) |
| 0.2 | OK |  |  | R415-4 III : « céder le passage aux véhicules venant en sens inverse sur la chaussée qu'il s'apprête à quitter » ; R415-5 |
| 0.3 | CORRIGÉ | spec seule : voies de circulation incohérentes avec le repère (A/B/V sur l'axe ou voie opposée) | coordonnées de départ ramenées dans la bonne voie (V 53,15 ; A 85,53 ; B 47,85) | R415-5 : « le conducteur venant par la gauche est tenu de céder » ; énoncé et réponse inchangés |
| 0.4 | OK |  |  | R415-5 : le rouge (ouest) a V à sa droite, V a le vert (est) à sa droite ; R415-4 III non applicable (aucun véhicule en sens inverse sur la branche quittée) |
| 0.5 | OK |  |  | R415-9 I-II : trottoir, accès non ouvert, chemin de terre, aire de stationnement ; R415-5 pour deux routes |
| 0.6 | OK |  |  | R415-1 : vérifier la chaussée libre, allure modérée, annoncer son approche |
| 0.7 | OK |  |  | R415-5 ; R415-1 ; spec : « sans aucun panneau, feu ni marquage » |
| 0.8 | CORRIGÉ | spec seule : voies incohérentes (cf. 0.3) | idem 0.3 | R415-5 : chaîne vert (branche ouest vide) < rouge < bleu |
| 1.1 | OK |  |  | R415-6 : temps d'arrêt à la limite de la chaussée abordée, puis céder ; réduction de quatre points |
| 1.2 | OK |  |  | R415-7 : céder et ne s'engager qu'après s'être assuré ; aucun arrêt imposé |
| 1.3 | OK |  |  | R415-6 |
| 1.4 | CORRIGÉ | spec seule : panneau STOP à gauche de la route de V, V sur l'axe | V en (53,12), STOP en (56,40) (côté droit) | R415-6 : « céder le passage aux véhicules circulant sur l'autre ou les autres routes » |
| 1.5 | CORRIGÉ | spec seule : idem 1.4 (AB3a à gauche) | V (53,12), AB3a en (56,40) | R415-7 |
| 1.6 | CORRIGÉ | ref sans article ; date non expliquée | ref : art. 3-1, version en vigueur au 31 mai 2021 | PDF : « AB 6 : Indication du caractère prioritaire d'une route » ; « AB 7 : Fin du caractère prioritaire » ; AB6/AB7 : carré sur la pointe, carré jaune |
| 1.7 | CORRIGÉ | spec seule : A de l'est dans la voie opposée ; AB7 à gauche | A (90,53) ; AB7 (56,25) | R415-5 ; PDF art. 3-1 (AB7 barré d'une bande noire) |
| 1.8 | OK |  |  | PDF art. 3-1 : AB1, AB3a, AB4 (R415-6), AB6 ; R415-5/6/7 |
| 2.1 | OK |  |  | R415-10 ; PDF : « AB25. Carrefour à sens giratoire » (signalisation spécifique de R110-2) |
| 2.2 | OK |  |  | R415-10 ; anneau anti-horaire : l'usager de l'anneau vient de la gauche |
| 2.3 | CORRIGÉ | explication : « quitter, ; ils » (ponctuation, phrase bancale) | phrase réécrite | R415-10 : « quel que soit le classement de la route qu'il s'apprête à quitter » |
| 2.4 | OK |  |  | R415-10 ; R415-1 |
| 2.5 | CORRIGÉ | énoncé et scène contradictoires : « changer de voie pour préparer votre sortie » alors que V était sur la voie extérieure et passait à l'intérieur (on prépare une sortie en allant vers l'extérieur) ; spec : « 3e sortie, 180° » (le nord depuis le sud est la 2e sortie) | énoncé : V sur la voie intérieure, passe à l'extérieure ; alt et spec réécrits (3e sortie ouest, A à droite de V, clignotant droit) | R412-9 al. 3 : « Chaque manoeuvre de changement de voie ... reste soumise aux règles de la priorité et doit être signalée » |
| 2.6 | OK |  |  | R415-11 |
| 2.7 | OK |  |  | R110-2 : « terre-plein central matériellement franchissable, qui peut être chevauché ... lorsque l'encombrement de leur véhicule rend cette manoeuvre indispensable » |
| 2.8 | CORRIGÉ | l'explication attribuait à R412-10 le moment précis (« après la sortie précédente »), absent du Code | précisé : R412-10 impose d'avertir ; le moment est donné comme bonne pratique | R412-10 : « avertir de son intention les autres usagers » |
| 3.1 | OK |  |  | R412-30 2° alinéa 1° : « en respectant la limite de cette ligne » |
| 3.2 | OK |  |  | R412-31. Note : scène à 50 km/h/25 m, limite de l'arrêt possible, mais les deux affirmations retenues sont conditionnelles donc exactes |
| 3.3 | CORRIGÉ | spec seule : A de l'est dans la voie opposée | A (90,53) | R412-32 : passage autorisé « sous réserve ... des règles de priorité » |
| 3.4 | OK |  |  | R415-11 ; R412-33 ; R415-11 : six points (non cités) |
| 3.5 | OK |  |  | R411-28 : « prévalent sur toutes signalisations, feux de signalisation ou règles de circulation » |
| 3.6 | OK |  |  | R412-30 : « rouge, fixe ou clignotant » |
| 3.7 | OK |  |  | R415-2 al. 1 ; R412-33 |
| 3.8 | OK |  |  | R412-30 à R412-33 |
| 4.1 | CORRIGÉ | explication généralisait R414-9 (qui vise les cas où la chaussée ne permet pas de dépasser aisément) | conditions rappelées | R414-9 al. 2 : « Dans les mêmes cas, tout usager doit réduire sa vitesse et, au besoin, s'arrêter ou se garer » ; R415-12 |
| 4.2 | CORRIGÉ | spec seule : AB6 à gauche de la route | AB6 en (56,20) | R415-12 : « En toutes circonstances » |
| 4.3 | OK |  |  | R432-1 : « sous réserve de ne pas mettre en danger les autres usagers » |
| 4.4 | CORRIGÉ | spec seule : feux du PN du côté gauche de V | feux en (45,43), côté droit | R422-3 II : barrières « fermées, en cours de fermeture ou d'ouverture » ; R412-30 |
| 4.5 | OK |  |  | R422-3 II (sans barrière, demi-barrière ni signal lumineux) ; R414-12 ; PDF : « Panneau A8 : Passage à niveau sans barrière ni demi-barrière » |
| 4.6 | OK |  |  | R422-3 V |
| 4.7 | OK |  |  | R422-3 II : « risque ... du fait ... des conditions de circulation, d'y être immobilisé » |
| 4.8 | CORRIGÉ | ambiguïté : R414-13 n'interdit que le côté des voyageurs ; « Oui, par la gauche » était défendable, et la scène (tram dans la voie de V, voie de gauche libre) autorisait un dépassement côté opposé | énoncé : « de ce côté » ; distracteur « par la gauche » remplacé ; alt et spec : tram au milieu, V dans la voie du côté des portes | R414-13 : « du côté où elle s'effectue » ; R414-6 II 2° |
| 5.1 | OK |  |  | R414-11 al. 1 (ligne discontinue : aucune exception) |
| 5.2 | OK |  |  | R414-4 III (avertir) et IV (1 m en agglomération, 1,5 m hors) ; date 2003-06-22 = décret 2003-536 (legi.mjs) |
| 5.3 | OK |  |  | R414-4 IV |
| 5.4 | OK |  |  | R414-6 II 1° |
| 5.5 | CORRIGÉ | la 2e réponse ignorait l'exception de R414-11 (ligne continue laissée libre à gauche) | « ligne axiale discontinue » ajouté | R414-11 al. 1 ; R414-12 ; R414-13 |
| 5.6 | OK |  |  | R412-19 al. 2 ; R414-4 |
| 5.7 | CORRIGÉ | réponse « intersections sans priorité pour vous » imprécise (exceptions : STOP, cédez, R415-8, feux, agent) ; explication « Hors deux-roues » ambiguë | réponse reformulée, explication clarifiée | R414-11 al. 2 : exceptions R415-6, R415-7, R415-8, feux, agent |
| 5.8 | CORRIGÉ | spec seule : V et B dans la mauvaise voie ; élargissement côté gauche de V | V (47,80), B (53,20), élargissement (45,50) | R414-3 I et III |
| 5.9 | OK |  |  | R414-1 al. 1-2 |
| 6.1 | CORRIGÉ | R412-10 cité pour « reprendre sa place » (cas de l'après-arrêt), hors sujet ici | explication : avertir avant de se porter à gauche | R421-3 ; R412-10 : « notamment lorsqu'il va se porter à gauche » |
| 6.2 | OK |  |  | R415-11 |
| 6.3 | OK |  |  | R415-11 : trois cas textuels |
| 6.4 | CORRIGÉ | spec seule : V sur l'axe | V (53,10) | R415-3 III ; R415-14 |
| 6.5 | OK |  |  | R415-2 al. 2 |
| 6.6 | CORRIGÉ | spec seule : panneau B52 à gauche | B52 (56,10) | R110-2 : zone de rencontre 20 km/h, piétons prioritaires ; R415-11 |
| 6.7 | OK |  |  | R110-2 : zone 30, zone de rencontre, aire piétonne |
| 6.8 | OK |  |  | R421-4 II : « signaux placés au début de la bretelle ou de la bifurcation » |
| 7.1 | OK |  |  | R412-12 I : au moins deux secondes |
| 7.2 | OK |  |  | R412-12 I |
| 7.3 | OK |  |  | R412-12 II : > 3,5 t ou > 7 m, hors agglomération, même vitesse : 50 m |
| 7.4 | OK |  |  | R417-9 al. 2 |
| 7.5 | OK |  |  | R417-11 I 5°, 8° a et d ; R417-10 III 2° (double file = gênant) |
| 7.6 | OK |  |  | R417-11 I 8° c : cinq mètres en amont des passages piétons |
| 7.7 | OK |  |  | R417-1 I 2°-3° ; R417-4 I-II |
| 7.8 | OK |  |  | R417-10 III 1° ; R417-11 I 5° ; R417-9 ; R417-12 : sept jours |
| 8.1 | CORRIGÉ | spec seule (apres-ab7, cf. 1.7) | idem 1.7 | R415-5 |
| 8.2 | CORRIGÉ | spec seule : A de l'est dans la voie opposée | A (90,53) | R415-5 ; R415-4 III |
| 8.3 | OK |  |  | R415-9 II : « tout autre véhicule » |
| 8.4 | OK |  |  | R415-6 ; R415-7 ; R415-10 ; R415-5 |
| 8.5 | OK |  |  | R414-12 |
| 8.6 | OK |  |  | R415-6 ; l'ordre « céder » puis « s'assurer » suit la lettre du texte |
| 8.7 | OK |  |  | R412-12 I ; 90 km/h = 25 m/s |
| 8.8 | OK |  |  | R415-5, R415-6, R412-30 : 4 points ; R412-12 VII : 3 points |

## Scènes dont la spec a changé (`docs/scenes/priorites-intersections.json`)

Déjà livrées (fichier `src/scenes/` présent au moment de l'audit) :
- `priorites-tram-arret` : changement de fond (géométrie : tram au milieu de la rue, V dans la voie du côté des portes). La scène livrée place V derrière le tram dans la même voie avec une flèche de dépassement interdit du côté opposé aux voyageurs : à refaire.
- Coordonnées seules (voies/panneaux) : `priorites-croix-a-droite`, `priorites-stop-deux-sens`, `priorites-cedez-deux-sens`, `priorites-apres-ab7`, `priorites-croisement-montagne`, `priorites-piste-cyclable-droite`, `priorites-zone-rencontre` : vérifier les voies et côtés de panneau.

Pas encore livrées : `priorites-giratoire-2voies` (changement de fond), `priorites-feu-jaune-clignotant`, `priorites-pompiers-ab6`, `priorites-pn-barrieres`, `priorites-gauche-face` (coordonnées seules).

## Observations non modifiées

- 3.2 : la scène (50 km/h, jaune à 25 m) est à la limite de l'arrêt possible ; les deux réponses retenues sont conditionnelles donc exactes. Passer à 35 m si l'on veut une scène sans équivoque.
- 8.6 : l'ordre « céder le passage » puis « s'assurer » suit le texte de R415-6 mais les deux gestes sont quasi simultanés.
- 8.1 et 1.7 posent la même situation (AB7 puis croix) : doublon assumé en révision.
- L'arrêté de 1967 est lu dans une version de 2021 ; à recontrôler sur Légifrance s'il est modifié (libellés AB1/AB6/AB7/AB25/A8 inchangés).
