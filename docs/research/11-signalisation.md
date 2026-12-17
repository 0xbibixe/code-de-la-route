# 11 - Signalisation routière française (ETG)

Recherche du 2026-12-17. Périmètre : panneaux A/AB/B/C/M/D/CE/H/J/G/SR, feux, marquages, agents, véhicules. Fichier JSON associé : `11-signalisation.json` (champs id, code, name, category, meaning, sourceUrl, sourceDate).

## 0. État de l'IISR et limites de la vérification (à lire d'abord)

- **Base légale** : arrêté du 24 novembre 1967 relatif à la signalisation des routes et des autoroutes (art. 1 : signalisation par panneaux, feux, marquages, balisage, bornage, dispositifs de fermeture) + instruction interministérielle sur la signalisation routière (IISR), 9 parties. Code de la route R411-25 (vérifié, base consolidée 2026-11-26) : les usagers doivent respecter la signalisation en toutes circonstances ; les mesures de police ne sont opposables que si elles sont signalisées.
- **Texte intégral lu** : copie Légifrance de l'arrêté de 1967 hébergée par la préfecture de Haute-Saône, « version en vigueur au 31 mai 2021 » (données au 2021-04-17). Elle est la source des codes et noms. Elle **ne contient pas les modifications 2022-2026**.
- **Modifications postérieures identifiées** :
  - arrêté du 4 avril 2025 (JO 9 avril 2025) : corridor de sécurité SR53a/b/c, ligne d'effet des feux (source : Banque des Territoires, 2025-04-10) ;
  - arrêté du 4 septembre 2025 (JO 7 septembre 2025) : corrections d'illustrations (dont KR44), ligne d'effet des feux (source secondaire) ;
  - **arrêté du 6 novembre 2026, NOR INTS2627334A, JO du 24 novembre 2026 (texte 1 sur 122), en vigueur le lendemain de sa publication** : lu en intégralité (PDF du JO hébergé par le blog Landot). Il crée C118/C119, M4aa, SR54, SR55, XC118/XC119, XM4aa ; distingue R13b (bus, usagers habilités) et R13c (cyclistes) ; précise R11, R24, KR41 ; autorise la dégressivité des vitesses à 80 km/h sans palier intermédiaire ; corrige l'IISR (articles 50-1, 63 g et 195).
- **IISR consolidée Cerema** : versions « VC20250904 » (parties 1, 5, 6, 8, 9) et VC20250404 (partie 7) existent, valeur documentaire uniquement, et n'intègrent pas l'arrêté de novembre 2026. **Les PDF Cerema, Légifrance et securite-routiere.gouv.fr renvoient 403/404 aux robots** : les parties 2, 4, 6, 7 de l'IISR n'ont pas pu être lues, d'où les mentions « NON VÉRIFIÉ » (codes T... des marquages, sas vélo, zébras, CVCB, détail R21). Aucun code n'a été inventé.
- **Code de la route vérifié** (base Légifrance consolidée 2026-11-26, via `node scripts/legi.mjs`) : R110-2, R411-25, R411-28, R412-11-3, R412-18 à R412-20, R412-28, R412-30 à R412-33, R412-38 à R412-41, R413-2, R413-3, R414-4, R415-2, R415-3, R415-5 à R415-12, R415-15, R417-10, R417-11, R431-9, R432-1, R432-2. Source à citer : « Code de la route <art.>, base Légifrance consolidée 2026-11-26 ».
- Les colonnes **Comportement** et **Piège** sont une synthèse pédagogique rédigée à partir de ces textes. Les amendes/points ne sont donnés que quand l'article les contient (R412-19, R412-28, R415-6, R415-7, R415-10, R415-11), sinon NON VÉRIFIÉ.
- La colonne **Date** est la date de version du document source (arrêté 2021-05-31 ; arrêté 2026-11-24 ; presse 2025-04-10 ; base code 2026-11-26).
- Les panneaux A non listés dans la copie 2021 (A5, A10, A11, A12, A22...) ne sont pas repris : NON VÉRIFIÉ.
- Dans les tableaux, la colonne Signification reprend le texte de l'arrêté (tronqué à 330 caractères) ; « (= nom) » signifie qu'elle répète le nom.

## 1. Pièges transversaux ETG

- Forme/couleur : triangle = danger (A) ou priorité (AB1, AB2, AB3a) ; rond blanc bordé de rouge = interdiction ; rond bleu = obligation ; carré bleu = indication ; panneaux de fin : barre ou pictogramme barré.
- STOP (AB4, octogone) : arrêt à la ligne ; cédez-le-passage (AB3a, triangle pointe en bas) : on cède, pas d'arrêt si c'est libre.
- B1 (sens interdit, rond rouge) ≠ B0 (circulation interdite). B6a1 (une barre : stationnement interdit) ≠ B6d (croix : arrêt et stationnement interdits). B3 (tous véhicules à moteur sauf 2-roues) ≠ B3a (poids lourds).
- B22a (piste cyclable obligatoire) ≠ C113 (conseillée). A13b (danger) ≠ C20a (passage piétons, carré bleu).
- Zone 30 (B30), zone de rencontre 20 km/h (B52), aire piétonne (B54) : trois régimes différents (R110-2).
- Feu jaune : pas d'orange en droit ; jaune clignotant au milieu = panne/mode dégradé ; clignotant sur R15/R16/R19 = autorisation conditionnelle.
- Les ordres d'un agent prévalent sur feux et panneaux (R411-28).


## Panneaux de danger (type A) (30)

| Code | Nom | Signification | Comportement | Piège | Source | Date |
|---|---|---|---|---|---|---|
| A1a | Virage à droite | Virage à droite. | Ralentir avant le virage, rester à droite, ne pas dépasser. | Virage à droite (A1a) ≠ à gauche (A1b) : regarder le sens du coude. A1c/A1d = succession de virages, le premier est du côté indiqué. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A1b | Virage à gauche | Virage à gauche. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A1c | Succession de virages dont le premier est à droite | Succession de virages dont le premier est à droite. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A1d | Succession de virages dont le premier est à gauche | Succession de virages dont le premier est à gauche. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A2a | Cassis ou dos-d'âne | Cassis ou dos-d'âne. | Ralentir franchement avant l'ouvrage. | Cassis/dos-d'âne (A2a) ≠ ralentisseur de type dos-d'âne (A2b, ouvrage artificiel). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A2b | Ralentisseur de type dos-d'âne | Ralentisseur de type dos-d'âne. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A3 | Chaussée rétrécie | Chaussée rétrécie. | Ralentir, se rabattre, être prêt à céder si l'autre côté rétrécit aussi. | A3 = rétrécissement des deux côtés ; A3a par la droite ; A3b par la gauche. Ne pas confondre avec B15 (alternat à céder). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A3a | Chaussée rétrécie par la droite | Chaussée rétrécie par la droite. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A3b | Chaussée rétrécie par la gauche | Chaussée rétrécie par la gauche. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A4 | Chaussée particulièrement glissante | Chaussée particulièrement glissante. | Réduire la vitesse, éviter freinage/braquage brusque. | S'applique aussi à la pluie/feuilles, pas seulement au verglas. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A6 | Pont mobile | Pont mobile. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A9a | Traversée de voie de véhicules des services réguliers de transport | Traversée de voie de véhicules des services réguliers de transport. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A9b | Traversée de voie de tramway | Traversée de voie de tramway. | Ralentir ; ne jamais s'arrêter sur les rails. | Tramway (A9b) ≠ autre transport en commun en site propre (A9a). Priorité du tram sauf signalisation contraire : NON VÉRIFIÉ. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A13a | Endroit fréquenté par les enfants | Endroit fréquenté par les enfants. | Ralentir, être prêt à s'arrêter (enfants). | Endroit fréquenté par les enfants (école, jeux) ≠ A13b passage pour piétons. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A13b | Passage pour piétons | Passage pour piétons. | Ralentir et être prêt à céder aux piétons engagés ou manifestant l'intention de traverser (R415-11). | Triangle de danger A13b (annonce) ≠ carré bleu C20a (indique le passage lui-même). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A14 | Autres dangers. La nature du danger pouvant ou non être précisée par un panonceau | Autres dangers. La nature du danger pouvant ou non être précisée par un panonceau. | Ralentir et lire le panonceau qui précise le danger. | « Autres dangers » : la nature figure dans le panonceau (M9z), pas dans le symbole. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A15b | Passage d'animaux sauvages | Passage d'animaux sauvages. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A15c | Passage de cavaliers | Passage de cavaliers. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A16 | Descente dangereuse | Descente dangereuse. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A17 | Annonce de feux tricolores | Annonce de feux tricolores. | Se préparer à s'arrêter au feu. | Annonce des feux ≠ feu lui-même. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A18 | Circulation dans les deux sens | Circulation dans les deux sens. | Rester à droite, ne pas dépasser sans visibilité. | Placé au début de la zone (seul danger non placé à distance). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A19 | Risque de chute de pierres ou de présence sur la route de pierres tombées | Risque de chute de pierres ou de présence sur la route de pierres tombées. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A20 | Débouché sur un quai ou une berge | Débouché sur un quai ou une berge. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A21 | Débouché de cyclistes venant de droite ou de gauche | Débouché de cyclistes venant de droite ou de gauche. | Ralentir, risque de débouché de cyclistes. | Danger : ce n'est pas une priorité donnée aux cyclistes. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A23 | Traversée d'une aire de danger aérien | Traversée d'une aire de danger aérien. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A24 | Vent latéral | Vent latéral. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A7 | Passage à niveau muni de barrières ou demi-barrières (manuelles ou automatiques ; panonceau M9 « signal automatique » si automatique) | (= nom) | Ralentir ; s'arrêter si barrières fermées / feux rouges ; ne s'engager que si la sortie est libre (R415-2 : ne pas s'immobiliser dans l'intersection). | A7 = avec barrières ; A8 = sans barrière (plus dangereux). Les balises J10 (bandes rouges) annoncent le PN. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A8 | Passage à niveau sans barrière ni demi-barrière (variantes : + panonceau M9 feux clignotants ; + panonceau M5 STOP avec AB4) | (= nom) | Ralentir, regarder des deux côtés, s'arrêter si train. Avec panonceau M5 STOP : arrêt obligatoire. | Pas de barrière ≠ pas de danger ; M9 « feux clignotants » : arrêt dès que les feux rouges clignotent (R24). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A15a1 | Passage d'animaux domestiques (variante 1) | (= nom) | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| A15a2 | Passage d'animaux domestiques (variante 2) | (= nom) | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |

## Panneaux d'intersection et de priorité (type AB) (9)

| Code | Nom | Signification | Comportement | Piège | Source | Date |
|---|---|---|---|---|---|---|
| AB1 | Intersection où le conducteur est tenu de céder le passage aux véhicules débouchant de la ou des routes situées à sa droite | Intersection où le conducteur est tenu de céder le passage aux véhicules débouchant de la ou des routes situées à sa droite. | Priorité à droite : céder aux véhicules venant de la droite (R415-5). | AB1 (croix) = priorité à droite, valable seulement en l'absence de AB6/AB3a/AB4/feux ; AB2 = les autres cèdent. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| AB2 | Intersection avec une route dont les usagers doivent céder le passage dans le cas où un panneau AB 6 ne peut être utilisé | Intersection avec une route dont les usagers doivent céder le passage dans le cas où un panneau AB 6 ne peut être utilisé. | Vous avez la priorité sur la route qui débouche, rester vigilant. | Ne pas confondre avec AB1. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| AB3a | Cédez le passage à l'intersection | Cédez le passage à l'intersection. Signal de position. | Céder le passage aux véhicules de l'autre route ; ne s'engager que sans danger (R415-7 : contravention 4e classe, -4 points). | Triangle pointe vers le BAS = cédez le passage ; pas d'arrêt obligatoire si c'est libre (≠ STOP). Pointe en haut = danger. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| AB3b | Cédez le passage à l'intersection | Cédez le passage à l'intersection. Signal avancé du AB 3 a. | Se préparer à céder le passage, ralentir. | Présignal avec distance (M1) ; l'obligation naît à AB3a. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| AB4 | Arrêt à l'intersection dans les conditions définies à l'article R 415-6 du code de la route | Arrêt à l'intersection dans les conditions définies à l'article R 415-6 du code de la route. Signal de position. | Marquer un temps d'arrêt à la limite de la chaussée, puis céder et s'engager sans danger (R415-6 : 4e classe, -4 points). | Arrêt absolu même sans circulation visible ; on s'arrête à la ligne continue, pas au panneau. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| AB5 | Arrêt à l'intersection | Arrêt à l'intersection. Signal avancé du AB 4. | Se préparer à s'arrêter au STOP. | Présignal AB3a + M5 STOP : l'arrêt se fait au STOP, pas ici. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| AB6 | Indication du caractère prioritaire d'une route | Indication du caractère prioritaire d'une route. | Route prioritaire : priorité aux intersections jusqu'à AB7. | Losange jaune = priorité maintenue même en tournant. Fin = AB7 (barré). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| AB7 | Fin du caractère prioritaire d'une route | Fin du caractère prioritaire d'une route. | Fin de priorité : retour à la priorité à droite (sauf autre signal). | Lire AB7 avant l'intersection suivante. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| AB25 | Carrefour à sens giratoire | Carrefour à sens giratoire. Ce panneau constitue la signalisation spécifique mentionnée à l'article R. 110-2 du code de la route. | Giratoire : céder le passage aux usagers circulant sur l'anneau (R415-10), quel que soit le classement de la route. | Priorité à ceux qui sont dans l'anneau ; ne pas s'arrêter sur l'anneau. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |

## Panneaux d'interdiction (type B) (41)

| Code | Nom | Signification | Comportement | Piège | Source | Date |
|---|---|---|---|---|---|---|
| B0 | Circulation interdite à tout véhicule dans les deux sens | Circulation interdite à tout véhicule dans les deux sens. | Ne pas entrer (aucun véhicule, aucun sens). | Rond blanc bordure rouge (B0) ≠ sens interdit B1 (rond rouge barre blanche). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B1 | Sens interdit à tout véhicule | Sens interdit à tout véhicule. | Ne pas s'engager à contresens (R412-28 : 4e classe, -4 points). | Sens interdit = rond ROUGE plein ; ne pas confondre avec B0 ni B7b. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B1j | panneau de répétition d'interdiction d'accès à contresens de bretelles de sortie sur les autoroutes et routes à chaussées séparées sans accès riverain | panneau de répétition d'interdiction d'accès à contresens de bretelles de sortie sur les autoroutes et routes à chaussées séparées sans accès riverain. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B2a | Interdiction de tourner à gauche à la prochaine intersection | Interdiction de tourner à gauche à la prochaine intersection. | Interdit de tourner à gauche à la prochaine intersection. | S'applique à la PROCHAINE intersection ; ≠ B21c2 (obligation). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B2b | Interdiction de tourner à droite à la prochaine intersection | Interdiction de tourner à droite à la prochaine intersection. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B2c | Interdiction de faire demi-tour sur la route suivie jusqu'à la prochaine intersection | Interdiction de faire demi-tour sur la route suivie jusqu'à la prochaine intersection. | Interdit de faire demi-tour jusqu'à la prochaine intersection. | Valable sur la route suivie. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B3 | Interdiction de dépasser tous les véhicules à moteur autres que ceux à deux roues sans side-car | Interdiction de dépasser tous les véhicules à moteur autres que ceux à deux roues sans side-car. | Ne pas dépasser les véhicules à moteur à plus de 2 roues ; les 2-roues sans side-car restent dépassables. | Fin = B34. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B3a | Interdiction aux véhicules automobiles, véhicules articulés, trains doubles ou ensembles de véhicules, affectés au transport de marchandises dont le poids total autorisé en charge ou le poids total roulant autorisé est supérieur à 3,5 tonnes, de dépasser tous les véhicules à moteur autres que ceux à deux roues sans side-car | Interdiction aux véhicules automobiles, véhicules articulés, trains doubles ou ensembles de véhicules, affectés au transport de marchandises dont le poids total autorisé en charge ou le poids total roulant autorisé est supérieur à 3,5 tonnes, de dépasser tous les véhicules à moteur autres que ceux à deux roues sans side-car. Lor… | Les poids lourds (> 3,5 t, marchandises) ne doivent pas dépasser les autres véhicules à moteur (hors 2-roues). | Camion rouge : s'adresse aux PL ; fin = B34a ; M4f modifie le seuil. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B4 | Arrêt au poste de douane | Arrêt au poste de douane. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B5a | Arrêt au poste de gendarmerie | Arrêt au poste de gendarmerie. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B5b | Arrêt au poste de police | Arrêt au poste de police. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B5c | Arrêt au poste de péage | Arrêt au poste de péage. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B6d | Arrêt et stationnement interdits | Arrêt et stationnement interdits. | Interdit de s'arrêter ET de stationner. | Croix rouge sur fond bleu : interdiction totale d'immobiliser. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B7a | Accès interdit aux véhicules à moteur à l'exception des cyclomoteurs | Accès interdit aux véhicules à moteur à l'exception des cyclomoteurs. | Accès interdit aux véhicules à moteur, sauf cyclomoteurs. | B7a laisse passer les cyclomoteurs ; B7b interdit tous les véhicules à moteur ; B9g interdit seulement les cyclomoteurs. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B7b | Accès interdit à tous les véhicules à moteur | Accès interdit à tous les véhicules à moteur. | Accès interdit à tous les véhicules à moteur. | Cycles et piétons peuvent passer. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B8 | Accès interdit aux véhicules affectés au transport de marchandises | Accès interdit aux véhicules affectés au transport de marchandises. Si le panneau B 8 est complété par un panonceau de catégorie M 4 f, l'interdiction ne s'applique que si le poids total autorisé en charge ou le poids total roulant autorisé du véhicule, véhicule articulé, train double ou ensemble de véhicules excède le nombre in… | Interdit aux véhicules de transport de marchandises (seuil de PTAC si M4f). | Ne vise pas les voitures particulières. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B9a | Accès interdit aux piétons | Accès interdit aux piétons. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B9b | Accès interdit aux cycles  | Accès interdit aux cycles ". | Accès interdit aux cycles. | Cyclomoteurs : B9g ; EDPM : NON VÉRIFIÉ. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B9c | Accès interdit aux véhicules à traction animale | Accès interdit aux véhicules à traction animale. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B9d | Accès interdit aux véhicules agricoles à moteur | Accès interdit aux véhicules agricoles à moteur. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B9e | Accès interdit aux voitures à bras à l'exclusion de celles visées à l'article R. 412-34 du code de la route | Accès interdit aux voitures à bras à l'exclusion de celles visées à l'article R. 412-34 du code de la route. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B9f | Accès interdit aux véhicules de transport en commun de personnes | Accès interdit aux véhicules de transport en commun de personnes. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B9g | Accès interdit aux cyclomoteurs | Accès interdit aux cyclomoteurs. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B9h | Accès interdit aux motocyclettes et motocyclettes légères, au sens de l'article R. 311-1 du code de la route | Accès interdit aux motocyclettes et motocyclettes légères, au sens de l'article R. 311-1 du code de la route. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B9i | Accès interdit aux véhicules tractant une caravane ou une remorque de plus de 250 kg, tel que le poids total roulant autorisé, véhicule et caravane ou remorque, ne dépasse pas 3,5 t | Accès interdit aux véhicules tractant une caravane ou une remorque de plus de 250 kg, tel que le poids total roulant autorisé, véhicule et caravane ou remorque, ne dépasse pas 3,5 t. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B10a | Accès interdit aux véhicules, véhicules articulés, trains doubles ou ensemble de véhicules dont la longueur est supérieure au nombre indiqué | Accès interdit aux véhicules, véhicules articulés, trains doubles ou ensemble de véhicules dont la longueur est supérieure au nombre indiqué. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B11 | Accès interdit aux véhicules dont la largeur, chargement compris, est supérieure au nombre indiqué | Accès interdit aux véhicules dont la largeur, chargement compris, est supérieure au nombre indiqué. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B12 | Accès interdit aux véhicules dont la hauteur, chargement compris, est supérieure au nombre indiqué | Accès interdit aux véhicules dont la hauteur, chargement compris, est supérieure au nombre indiqué. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B13 | Accès interdit aux véhicules, véhicules articulés, trains doubles ou ensemble de véhicules dont le poids total autorisé en charge ou le poids total roulant autorisé excède le nombre indiqué | Accès interdit aux véhicules, véhicules articulés, trains doubles ou ensemble de véhicules dont le poids total autorisé en charge ou le poids total roulant autorisé excède le nombre indiqué. | Interdit aux véhicules dont le PTAC dépasse le nombre indiqué. | B13 = poids total ; B13a = poids par essieu ; B11 = largeur ; B12 = hauteur ; B10a = longueur. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B13a | Accès interdit aux véhicules pesant sur un essieu plus que le nombre indiqué | Accès interdit aux véhicules pesant sur un essieu plus que le nombre indiqué. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B14 | Limitation de vitesse | Limitation de vitesse. Ce panneau notifie l'interdiction de dépasser la vitesse indiquée. | Ne jamais dépasser la vitesse indiquée (défauts : 50 en agglomération R413-3 ; hors agglomération 80/90/110/130 selon la route R413-2). | Le chiffre est une limite maximale ; fin = B33. Dans une zone : voir B30/B52. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B15 | Cédez le passage à la circulation venant en sens inverse | Cédez le passage à la circulation venant en sens inverse. | Céder le passage à la circulation venant en sens inverse (alternat) ; s'arrêter à la ligne d'effet d'alternat si nécessaire. | B15 : vous cédez ; C18 : vous avez la priorité (lecture des couleurs des flèches : à vérifier sur la planche officielle). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B16 | Signaux sonores interdits | Signaux sonores interdits. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B17 | Interdiction aux véhicules de circuler sans maintenir entre eux un intervalle au moins égal au nombre indiqué | Interdiction aux véhicules de circuler sans maintenir entre eux un intervalle au moins égal au nombre indiqué. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B18a | Accès interdit aux véhicules transportant des marchandises explosives ou facilement inflammables, de nature et en quantité définies par l'arrêté du 29 mai 2009 relatif aux transports de marchandises dangereuses par voies terrestres (dit "arrêté TMD"), et signalés comme tels | Accès interdit aux véhicules transportant des marchandises explosives ou facilement inflammables, de nature et en quantité définies par l'arrêté du 29 mai 2009 relatif aux transports de marchandises dangereuses par voies terrestres (dit "arrêté TMD"), et signalés comme tels. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B18b | Accès interdit aux véhicules transportant des marchandises susceptibles de polluer les eaux, de nature et en quantité définies par l'arrêté du 29 mai 2009 relatif aux transports de marchandises dangereuses par voies terrestres (dit "arrêté TMD"), et signalés comme tels | Accès interdit aux véhicules transportant des marchandises susceptibles de polluer les eaux, de nature et en quantité définies par l'arrêté du 29 mai 2009 relatif aux transports de marchandises dangereuses par voies terrestres (dit "arrêté TMD"), et signalés comme tels. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B18c | Accès interdit aux véhicules transportant des marchandises dangereuses définies par l'arrêté du 29 mai 2009 relatif aux transports de marchandises dangereuses par voies terrestres (dit "arrêté TMD"), et signalés comme tels | Accès interdit aux véhicules transportant des marchandises dangereuses définies par l'arrêté du 29 mai 2009 relatif aux transports de marchandises dangereuses par voies terrestres (dit "arrêté TMD"), et signalés comme tels. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B19 | Autres interdictions dont la nature est indiquée par une inscription sur le panneau | Autres interdictions dont la nature est indiquée par une inscription sur le panneau. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B6a1 | Stationnement interdit | (= nom) | Interdit de stationner ; l'arrêt (montée/descente) reste permis. | Une barre (B6a1) = stationnement interdit seulement ; B6d (croix) = ARRÊT et stationnement interdits. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B6a2 | Stationnement interdit du 1er au 15 du mois | (= nom) | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B6a3 | Stationnement interdit du 16 à la fin du mois | (= nom) | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |

## Panneaux d'obligation (type B) (18)

| Code | Nom | Signification | Comportement | Piège | Source | Date |
|---|---|---|---|---|---|---|
| B21-1 | Obligation de tourner à droite avant le panneau | Obligation de tourner à droite avant le panneau. | Obligation de tourner à droite avant le panneau. | Posé sur le lieu même de l'obligation (≠ B21c1 : prochaine intersection). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B21-2 | Obligation de tourner à gauche avant le panneau | Obligation de tourner à gauche avant le panneau. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B21a1 | Contournement obligatoire par la droite | Contournement obligatoire par la droite. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B21a2 | Contournement obligatoire par la gauche | Contournement obligatoire par la gauche. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B21b | Direction obligatoire à la prochaine intersection : tout droit | Direction obligatoire à la prochaine intersection : tout droit. | Aller tout droit à la prochaine intersection. | Obligation valable pour la prochaine intersection. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B21c1 | Direction obligatoire à la prochaine intersection : à droite | Direction obligatoire à la prochaine intersection : à droite. | Tourner à droite à la prochaine intersection. | Obligation (rond bleu) ≠ interdiction de tourner (B2b, rond blanc bordé de rouge). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B21c2 | Direction obligatoire à la prochaine intersection : à gauche | Direction obligatoire à la prochaine intersection : à gauche. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B21d1 | Directions obligatoires à la prochaine intersection : tout droit ou à droite | Directions obligatoires à la prochaine intersection : tout droit ou à droite. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B21d2 | Directions obligatoires à la prochaine intersection : tout droit ou à gauche | Directions obligatoires à la prochaine intersection : tout droit ou à gauche. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B21e | Directions obligatoires à la prochaine intersection : à droite ou à gauche | Directions obligatoires à la prochaine intersection : à droite ou à gauche. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B22a | Piste ou bande obligatoire pour les cycles sans side-car ou remorque et réservée aux cycles à deux ou trois roues | Piste ou bande obligatoire pour les cycles sans side-car ou remorque et réservée aux cycles à deux ou trois roues. | Piste/bande cyclable obligatoire pour les cycles ; interdite aux piétons et autres véhicules. | B22a (obligatoire, rond) ≠ C113 (conseillée, carré). Cyclomoteurs : seulement avec M4d2. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B22b | Chemin obligatoire pour piétons et réservée aux piétons | Chemin obligatoire pour piétons et réservée aux piétons. | Chemin réservé aux piétons. | Rond bleu (obligation) ≠ C20a (passage piétons). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B22c | Chemin obligatoire pour cavaliers et réservée aux cavaliers | Chemin obligatoire pour cavaliers et réservée aux cavaliers. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B25 | Vitesse minimale obligatoire | Vitesse minimale obligatoire. | Rouler au moins à la vitesse indiquée si les conditions le permettent. | Fin = B43. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B26 | Chaînes à neige obligatoires sur au moins deux roues motrices | Chaînes à neige obligatoires sur au moins deux roues motrices. | Chaînes à neige obligatoires sur au moins 2 roues motrices. | Fin = B44. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B27a | Voie réservée aux véhicules de transports en commun des lignes régulières dûment autorisées par l'autorité détentrice du pouvoir de police de la circulation | Voie réservée aux véhicules de transports en commun des lignes régulières dûment autorisées par l'autorité détentrice du pouvoir de police de la circulation. | Voie réservée aux transports en commun : interdite aux autres véhicules ; arrêt/stationnement très gênant (R417-11 1°). | Taxis/vélos seulement si panonceau M9z « TAXIS » / M4d1. Fin = B45. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B27b | Voie réservée aux tramways | Voie réservée aux tramways. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B29 | Autres obligations dont la nature est mentionnée par une inscription sur le panneau | Autres obligations dont la nature est mentionnée par une inscription sur le panneau. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |

## Fins d'interdiction et d'obligation (13)

| Code | Nom | Signification | Comportement | Piège | Source | Date |
|---|---|---|---|---|---|---|
| B31 | Fin de toutes les interdictions précédemment signalées, imposées aux véhicules en mouvement | Fin de toutes les interdictions précédemment signalées, imposées aux véhicules en mouvement. | Fin de toutes les interdictions précédemment signalées aux véhicules en mouvement. | Ne concerne pas l'arrêt/stationnement. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B33 | Fin de limitation de vitesse | Fin de limitation de vitesse. | Fin de limitation de vitesse : la limite générale s'applique à nouveau. | Ne veut pas dire « vitesse libre ». | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B34 | Fin d'interdiction de dépasser notifiée par le panneau B 3 | Fin d'interdiction de dépasser notifiée par le panneau B 3. | Fin d'interdiction de dépasser notifiée par B3. | B34 ≠ B34a (B3a PL). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B34a | Fin d'interdiction de dépasser notifiée par le panneau B 3 a | Fin d'interdiction de dépasser notifiée par le panneau B 3 a. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B35 | Fin d'interdiction de l'usage de l'avertisseur sonore | Fin d'interdiction de l'usage de l'avertisseur sonore. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B39 | Fin d'interdiction dont la nature est indiquée sur le panneau | Fin d'interdiction dont la nature est indiquée sur le panneau. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B40 | Fin de piste ou bande obligatoire pour cycle | Fin de piste ou bande obligatoire pour cycle. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B41 | Fin de chemin obligatoire pour piétons | Fin de chemin obligatoire pour piétons. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B42 | Fin de chemin obligatoire pour cavaliers | Fin de chemin obligatoire pour cavaliers. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B43 | Fin de vitesse minimale obligatoire | Fin de vitesse minimale obligatoire. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B44 | Fin d'obligation de l'usage des chaînes à neige | Fin d'obligation de l'usage des chaînes à neige. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B45 | Fin de voie réservée aux véhicules des services réguliers de transport en commun et fin de limitation de vitesse y étant associée | Fin de voie réservée aux véhicules des services réguliers de transport en commun et fin de limitation de vitesse y étant associée. | Fin de voie réservée aux transports en commun. | Pictogramme barré de rouge sur fond bleu. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B49 | Fin d'obligation dont la nature est mentionnée par une inscription sur le panneau | Fin d'obligation dont la nature est mentionnée par une inscription sur le panneau. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |

## Prescriptions zonales (zones 30, rencontre, aire piétonne, stationnement, ZFE) (18)

| Code | Nom | Signification | Comportement | Piège | Source | Date |
|---|---|---|---|---|---|---|
| B6b1 | Entrée d'une zone à stationnement interdit | Entrée d'une zone à stationnement interdit  | Entrée d'une zone de stationnement interdit (jusqu'à B50a). | Zone : s'applique à toute la zone, pas seulement au panneau. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B6b2 | Entrée d'une zone à stationnement unilatéral à alternance semi-mensuelle | Entrée d'une zone à stationnement unilatéral à alternance semi-mensuelle  | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B6b3 | Entrée d'une zone à stationnement de durée limitée, avec contrôle par disque | Entrée d'une zone à stationnement de durée limitée, avec contrôle par disque  | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B6b4 | Entrée d'une zone à stationnement payant | Entrée d'une zone à stationnement payant  | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B6b5 | Entrée d'une zone à stationnement unilatéral à alternance semi-mensuelle et à durée limitée, avec contrôle par disque | Entrée d'une zone à stationnement unilatéral à alternance semi-mensuelle et à durée limitée, avec contrôle par disque  | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B30 | Entrée d'une zone à vitesse limitée à 30 km / h | Entrée d'une zone à vitesse limitée à 30 km / h  | Zone 30 : 30 km/h, chaussées à double sens pour cyclistes, sauf décision contraire (R110-2) ; fin = B51. | Limite valable sur toute la zone jusqu'à B51. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B50a | Sortie de zone à stationnement interdit | Sortie de zone à stationnement interdit  | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B50b | Sortie de zone à stationnement unilatéral à alternance semi-mensuelle | Sortie de zone à stationnement unilatéral à alternance semi-mensuelle  | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B50c | Sortie de zone à stationnement de durée limitée, avec contrôle par disque | Sortie de zone à stationnement de durée limitée, avec contrôle par disque  | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B50d | Sortie de zone à stationnement payant | Sortie de zone à stationnement payant  | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B50e | Sortie de zone à stationnement unilatéral à alternance semi-mensuelle et à durée limitée, avec contrôle par disque | Sortie de zone à stationnement unilatéral à alternance semi-mensuelle et à durée limitée, avec contrôle par disque  | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B51 | Sortie d'une zone à vitesse limitée à 30 km / h | Sortie d'une zone à vitesse limitée à 30 km / h. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B52 | Entrée d'une zone de rencontre | Entrée d'une zone de rencontre. | Zone de rencontre : 20 km/h, piétons prioritaires et autorisés sur la chaussée sans y stationner, double sens cyclable (R110-2, R415-11). | ≠ B54 aire piétonne (allure du pas) ≠ B30 (30 km/h, piéton non prioritaire). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B53 | Sortie d'une zone de rencontre | Sortie d'une zone de rencontre. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B54 | Entrée d'aire piétonne | Entrée d'aire piétonne. | Aire piétonne : seuls les véhicules de desserte interne circulent, à l'allure du pas ; piétons prioritaires (R110-2). | Cycles admis dans les 2 sens sauf décision contraire (R431-9) ; ≠ zone de rencontre. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B55 | Sortie d'aire piétonne | Sortie d'aire piétonne. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B56 | Entrée de zone de circulation restreinte | Entrée de zone de circulation restreinte. | Entrée d'une zone de circulation restreinte (ex. ZFE) ; M11d précise catégories de véhicules visées et dérogations. | Ne pas confondre avec B0 : la zone ne vise que les catégories listées par M11d ; Crit'Air requis en ZFE (service-public F38025, vérifié 2026-10-05). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| B57 | Sortie de zone de circulation restreinte | Sortie de zone de circulation restreinte. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |

## Panneaux d'indication (type C) (56)

| Code | Nom | Signification | Comportement | Piège | Source | Date |
|---|---|---|---|---|---|---|
| C1a | Lieu aménagé pour le stationnement | Lieu aménagé pour le stationnement. Ce panneau peut être complété par un panonceau indiquant que des emplacements, délimités par un marquage approprié, sont aménagés ou réservés à une ou plusieurs catégories de véhicules. | Lieu aménagé pour stationner. | Information : lire les panonceaux (payant, disque). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C1b | Lieu aménagé pour le stationnement gratuit à durée limitée avec contrôle par disque | Lieu aménagé pour le stationnement gratuit à durée limitée avec contrôle par disque. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C1c | Lieu aménagé pour le stationnement payant | Lieu aménagé pour le stationnement payant. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C3 | Risque d'incendie | Risque d'incendie. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C4a | Vitesse conseillée. Ce panneau indique la vitesse à laquelle il est conseillé de circuler si les circonstances le permettent et si l'usager n'est pas tenu de respecter une vitesse inférieure spécifique à la catégorie de véhicule qu'il conduit. En toutes circonstances, l'usager doit rester maître de sa vitesse, conformément à l'article R. 413-17 du code de la route | Vitesse conseillée. Ce panneau indique la vitesse à laquelle il est conseillé de circuler si les circonstances le permettent et si l'usager n'est pas tenu de respecter une vitesse inférieure spécifique à la catégorie de véhicule qu'il conduit. En toutes circonstances, l'usager doit rester maître de sa vitesse, conformément à l'a… | Vitesse conseillée si les circonstances le permettent ; rester maître de sa vitesse. | Conseillée ≠ imposée (B14). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C4b | Fin de vitesse conseillée | Fin de vitesse conseillée. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C5 | Station de taxis. L'arrêt et le stationnement y sont réservés aux taxis en service ; le marquage approprié signale l'étendue de cette réservation | Station de taxis. L'arrêt et le stationnement y sont réservés aux taxis en service ; le marquage approprié signale l'étendue de cette réservation. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C6 | Arrêt d'autobus. L'arrêt et le stationnement des autres véhicules sont interdits sur une étendue signalée par le marquage approprié | Arrêt d'autobus. L'arrêt et le stationnement des autres véhicules sont interdits sur une étendue signalée par le marquage approprié. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C8 | Emplacement d'arrêt d'urgence | Emplacement d'arrêt d'urgence. L'emplacement constitué par un aménagement ponctuel de l'accotement est réservé aux arrêts d'urgence. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C9 | Station d'autopartage | Station d'autopartage. L'arrêt et le stationnement y sont réservés aux véhicules bénéficiant du label "autopartage". Le marquage approprié signale l'étendue de cette réservation. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C12 | Circulation à sens unique | Circulation à sens unique. | Circulation à sens unique. | C12 (carré bleu) informe ; B1 interdit l'accès à contresens. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C13a | Impasse | Impasse. | Impasse : pas d'issue pour les véhicules. | C13a (position) ≠ C13b (présignal) ; C13c/d : issue piétons / cyclistes. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C13b | Présignalisation d'une impasse | Présignalisation d'une impasse. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C13c | Impasse comportant une issue pour les piétons | Impasse comportant une issue pour les piétons. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C13d | Impasse comportant une issue pour les piétons et les cyclistes | Impasse comportant une issue pour les piétons et les cyclistes. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C14 | Présignalisation de la praticabilité d'une section de route | Présignalisation de la praticabilité d'une section de route. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C18 | Priorité par rapport à la circulation venant en sens inverse | Priorité par rapport à la circulation venant en sens inverse. | Vous avez la priorité sur la circulation venant en sens inverse (rétrécissement). | Contraire de B15. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C20a | Passage pour piétons | Passage pour piétons. | Passage pour piétons : céder aux piétons engagés (R415-11). | Carré bleu (indication) ≠ A13b triangle (danger). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C20b | Traversée de voie de véhicules des services réguliers de transport en commun | Traversée de voie de véhicules des services réguliers de transport en commun. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C20c | Traversée de voies de tramways | Traversée de voies de tramways. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C23 | Stationnement réglementé pour les caravanes et les autocaravanes | Stationnement réglementé pour les caravanes et les autocaravanes. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C24a | Conditions particulières de circulation par voie sur la route ou la chaussée suivie | Conditions particulières de circulation par voie sur la route ou la chaussée suivie. | Nombre de voies et sens/prescription sur la voie suivie. | Flèche vers le bas : valable seulement pour la voie surplombée. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C24b | Voies affectées | Voies affectées. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C24c | Conditions particulières de circulation sur la route ou la voie embranchée | Conditions particulières de circulation sur la route ou la voie embranchée. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C25a | Indication aux frontières des limites de vitesse sur le territoire français | Indication aux frontières des limites de vitesse sur le territoire français. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C25b | Rappel des limites de vitesse sur autoroute | Rappel des limites de vitesse sur autoroute. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C26a | Voie de détresse à droite | Voie de détresse à droite. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C26b | Voie de détresse à gauche | Voie de détresse à gauche. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C27 | Surélévation de chaussée | Surélévation de chaussée. | Surélévation de chaussée. | Indication, pas interdiction ; réduire la vitesse. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C28 | Réduction du nombre de voies sur une route à chaussées séparées ou sur un créneau de dépassement à chaussées séparées | Réduction du nombre de voies sur une route à chaussées séparées ou sur un créneau de dépassement à chaussées séparées. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C29a | Présignalisation d'un créneau de dépassement ou d'une section de route à chaussées séparées | Présignalisation d'un créneau de dépassement ou d'une section de route à chaussées séparées. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C29b | Créneau de dépassement à trois voies affectées "deux voies dans un sens et une voie dans l'autre | Créneau de dépassement à trois voies affectées "deux voies dans un sens et une voie dans l'autre". | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C29c | Section de route à trois voies affectées "une voie dans un sens et deux voies dans l'autre | Section de route à trois voies affectées "une voie dans un sens et deux voies dans l'autre". | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C30 | Fin d'un créneau de dépassement à trois voies affectées | Fin d'un créneau de dépassement à trois voies affectées. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C50 | Indications diverses | Indications diverses. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C51a | Présignalisation du début d'une section à vitesse régulée | Présignalisation du début d'une section à vitesse régulée. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C51b | Fin de section à vitesse régulée | Fin de section à vitesse régulée. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C62 | Présignalisation d'une borne de retrait de ticket de péage | Présignalisation d'une borne de retrait de ticket de péage. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C64a | Paiement auprès d'un péagiste | Paiement auprès d'un péagiste. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C64b | Paiement automatique par carte bancaire ou accréditive | Paiement automatique par carte bancaire ou accréditive. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C64c1 | Paiement automatique par pièces de monnaie | Paiement automatique par pièces de monnaie. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C64c2 | Paiement automatique par pièces et billets | Paiement automatique par pièces et billets. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C64d | Paiement automatique par abonnement "télépéage | Paiement automatique par abonnement "télépéage". | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C107 | Route à accès réglementé | Route à accès réglementé. | Route à accès réglementé : règles proches de l'autoroute ; 110 km/h sauf indication contraire. | ≠ autoroute (C207) ; fin = C108. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C108 | Fin de route à accès réglementé | Fin de route à accès réglementé. Ce panneau indique la fin des prescriptions correspondantes. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C111 | Entrée d'un tunnel. Ce panneau indique l'entrée d'un tunnel où il est interdit de faire demi-tour, de s'arrêter et de stationner en dehors des emplacements d'arrêt d'urgence prévus à cet effet en application de l'article R. 417-10 du code de la route et où l'allumage des feux de croisement est obligatoire | Entrée d'un tunnel. Ce panneau indique l'entrée d'un tunnel où il est interdit de faire demi-tour, de s'arrêter et de stationner en dehors des emplacements d'arrêt d'urgence prévus à cet effet en application de l'article R. 417-10 du code de la route et où l'allumage des feux de croisement est obligatoire. | Entrée de tunnel : pas de demi-tour, arrêt ni stationnement hors emplacements d'urgence ; feux de croisement obligatoires. | Fin = C112. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C112 | Sortie de tunnel. Ce panneau indique également la fin des prescriptions édictées par le panneau C111 | Sortie de tunnel. Ce panneau indique également la fin des prescriptions édictées par le panneau C111. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C113 | Piste ou bande cyclable conseillée et réservée aux cycles à deux ou trois roues | Piste ou bande cyclable conseillée et réservée aux cycles à deux ou trois roues. Ce panneau indique que l'accès à une piste ou à une bande cyclable est conseillé et réservé aux cycles à deux ou trois roues et indique aux piétons et aux conducteurs des autres véhicules qu'ils n'ont pas le droit d'emprunter cet aménagement ni de s… | Piste/bande cyclable conseillée et réservée aux 2-3 roues ; interdite aux autres. | Carré bleu (conseillée) vs rond bleu B22a (obligatoire). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C114 | Fin d'une piste ou d'une bande cyclable conseillée et réservée aux cycles à deux ou trois roues | Fin d'une piste ou d'une bande cyclable conseillée et réservée aux cycles à deux ou trois roues. Ce panneau indique la fin de la réglementation édictée par le panneau C113. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C115 | Voie verte. Cette voie est réservée à la circulation des piétons et des véhicules non motorisés. Le panonceau M4y qui peut compléter le panneau indique que l'autorité compétente n'y a pas interdit la circulation des cavaliers | Voie verte. Cette voie est réservée à la circulation des piétons et des véhicules non motorisés. Le panonceau M4y qui peut compléter le panneau indique que l'autorité compétente n'y a pas interdit la circulation des cavaliers. | Voie verte : réservée aux piétons et véhicules non motorisés. | Cavaliers admis avec M4y ; EDPM : voir R110-2. Fin = C116. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C116 | Fin de voie verte | Fin de voie verte. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C207 | Début d'une section d'autoroute | Début d'une section d'autoroute. Ce panneau annonce le début de l'application des règles particulières de circulation sur autoroute. | Début d'autoroute : règles autoroutières. | Fin = C208 ; ≠ route à accès réglementé (C107). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C208 | Fin d'une section d'autoroute | Fin d'une section d'autoroute. Ce panneau annonce la fin de l'application des règles particulières de circulation sur autoroute. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C117 | Présignalisation d'une section de route comportant un tunnel interdit à certains véhicules de marchandises dangereuses (variantes C117-b21b, -b21c1, -b21c2, -b21d1, -b21d2, -b21e) | (= nom) | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| C118 | Voie réservée à certaines catégories de véhicules | Accès réservé aux véhicules de transport en commun, taxis, véhicules transportant un nombre minimal d'occupants (covoiturage), art. L411-8 du code de la route | Voie réservée (bus, taxis, covoiturage / nombre minimal d'occupants, L411-8) : accès interdit aux autres véhicules ; arrêt très gênant (R417-11 1°). | Losange ; M4aa : véhicules à très faibles émissions admis (arrêté 2026-11-06). | [arrêté 2026-11-06][a26] | 2026-11-24 |
| C119 | Fin de voie réservée à certaines catégories de véhicules | Fin de la voie réservée signalée par C118 | Fin de voie réservée à certaines catégories de véhicules. | Placé en amont des échangeurs (arrêté 2026-11-06). | [arrêté 2026-11-06][a26] | 2026-11-24 |

## Panonceaux (type M) (43)

| Code | Nom | Signification | Comportement | Piège | Source | Date |
|---|---|---|---|---|---|---|
| M4aa | Panonceau : véhicules à très faibles émissions | Complète C118 : voie aussi accessible aux véhicules à très faibles émissions (art. L318-1) | — | — | [arrêté 2026-11-06][a26] | 2026-11-24 |
| M1 | Panonceau de distance | Longueur entre le signal et le début du danger / de la zone réglementée | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M1a | Distance au prochain poste de carburant | Marque du distributeur + distance (aire d'autoroute) | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M2 | Panonceau d'étendue | Longueur de la section dangereuse ou réglementée | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M3a | Position de la voie concernée | Indique la position de la voie concernée par le panneau | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M3b | Direction à suivre | Direction (et éventuellement distance) vers le service indiqué | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M3d | Voie surplombée | Le panneau se rapporte à la voie au-dessus de laquelle il est implanté | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M4a | Catégorie : véhicules < 3,5 t | PTAC/PTRA inférieur à 3,5 t | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M4b | Catégorie : transport en commun | Véhicules de transport en commun de personnes | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M4c | Catégorie : motocyclettes | Motocyclettes et motocyclettes légères | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M4d1 | Catégorie : cycles | Cycles | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M4d2 | Catégorie : cyclomoteurs | Cyclomoteurs | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M4f | Catégorie : PTAC > nombre indiqué | Véhicules dont le poids excède le nombre indiqué | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M4g | Catégorie : transport de marchandises | Véhicules affectés au transport de marchandises | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M4n | Catégorie : installations pour handicapés | Installations aménagées pour handicapés physiques | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M4p | Catégorie : piétons | Piétons | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M4y | Catégorie : cavaliers | Cavaliers | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M4z | Catégorie : autopartage | Véhicules bénéficiant du label autopartage | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M5 | Panonceau STOP | Distance entre le signal et l'endroit où marquer l'arrêt et céder | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M6a | Arrêt/stationnement gênant ou très gênant | Véhicule en infraction susceptible de mise en fourrière (R417-10 / R417-11) | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M6c | Stationnement avec disque | Durée limite avec contrôle par disque + période d'application | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M6d | Stationnement payant avec parcmètre | (= nom) | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M6e | Stationnement payant sans parcmètre | (= nom) | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M6h | Stationnement réservé aux personnes handicapées | Véhicules des titulaires de la carte de stationnement | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M6i | Stationnement réservé aux véhicules électriques | Pendant la durée de recharge | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M6k1 | Stationnement réservé au covoiturage | Véhicules des usagers pratiquant le covoiturage | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M6k2 | Arrêt/stationnement autorisé seulement au covoiturage | Idem, arrêt compris | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M7 | Panonceau schéma | Représente l'intersection ; trait large = branches prioritaires | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M8a | Début de section | La prescription s'étend après le panneau | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M8b | Fin de section | La prescription s'étend avant le panneau | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M8c | Rappel | La prescription s'étend de part et d'autre du panneau | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M9b | Fils de contact < 6 m | Au passage à niveau, fils de contact à moins de 6 m (éclair rouge) | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M9c | Cédez le passage | Inscription « Cédez le passage », exclusivement avec AB3a | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M9d | Passage piéton surélevé | Le passage pour piétons est surélevé | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M9v1 | Ne s'applique pas aux cyclistes (1) | La prescription ne s'applique pas aux cyclistes | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M9v2 | Ne s'applique pas aux cyclistes (2) | La prescription ne s'applique pas aux cyclistes | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M9z | Indications diverses par inscription | Précisions écrites (ex. « TAXIS », « signal automatique ») | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M10a | Numéro de route/autoroute | Placé au-dessus du panneau | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M11a | Dérogations route à accès réglementé | Dérogations aux prescriptions d'une route à accès réglementé | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M11b1 | Période d'application | Période durant laquelle la prescription ou l'indication s'applique | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M11b2 | Prescriptions particulières en zone apaisée | Aire piétonne, zone de rencontre ou zone 30 | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M11d | Précisions sur B56 (zone de circulation restreinte) | Catégories/classes de véhicules visées et dérogatoires (R311-1, R318-2) | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| M12 | Autorisation conditionnelle de franchissement pour cycles | Triangle pointe en bas, fond blanc bordé de rouge, avec un feu bicolore/tricolore : les cyclistes peuvent franchir la ligne d'effet dans la direction de la flèche en cédant le passage aux piétons et véhicules ayant le vert | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |

## Feux de circulation (19)

| Code | Nom | Signification | Comportement | Piège | Source | Date |
|---|---|---|---|---|---|---|
| R21 | Affectation de voies. Les signaux R21 d'affectation de voie sont implantés au-dessus de chaque voie matérialisée sur la chaussée pour réglementer séparément la circulation de ces voies. Ils comprennent : - le signal R21a : signal rouge fixe en forme de croix de Saint-André, sur fond noir circulaire ou carré. Il signifie l'interdiction d'emprunter | Affectation de voies. Les signaux R21 d'affectation de voie sont implantés au-dessus de chaque voie matérialisée sur la chaussée pour réglementer séparément la circulation de ces voies. Ils comprennent : - le signal R21a : signal rouge fixe en forme de croix de Saint-André, sur fond noir circulaire ou carré. Il signifie l'interd… | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R11 | Signal tricolore circulaire | Trois feux circulaires vert, jaune, rouge (bas en haut) ; cycle vert-jaune-rouge ; s'adresse à tous les usagers du couloir | ROUGE : arrêt absolu à la ligne d'arrêt ou, à défaut, avant le passage piéton, sinon à l'aplomb du feu (R412-30). JAUNE fixe : s'arrêter sauf impossibilité en sécurité (R412-31). VERT : passage autorisé sous réserve de ne pas rester bloqué dans l'intersection (R412-33, R415-2). Jaune clignotant : passage avec prudence + priorités (R412-32). Barèmes rouge : NON VÉRIFIÉ. | Pas d'« orange » en droit : c'est le jaune. Jaune clignotant AU MILIEU = panne ou mode dégradé ; AU BAS = situation permanente avec conflit possible. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R12 | Signal bicolore piéton | Silhouette verte (marche) / rouge (immobile) ; piétons ne s'engagent qu'au vert (R412-38) | Piéton : ne s'engager qu'au vert ; conducteur : céder aux piétons engagés (R415-11). | Piéton vert ≠ véhicule vert : en tournant sur feu vert on cède aux piétons. Dispositifs tactiles/sonores pour malvoyants. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R12pps | Signal tricolore piéton | Vert/rouge + feu central jaune clignotant (5 rectangles) ; sonore uniquement sur appel ; signification précise du jaune : NON VÉRIFIÉ | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R13b | Signal tricolore modal BUS | Trois feux avec mot « BUS » : transport en commun et usagers habilités | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R13c | Signal tricolore modal cyclistes | Trois feux avec silhouette de vélo : cyclistes | Cyclistes : se conformer à ce signal, pas au R11 voisin. | Un feu vélo vert peut coexister avec un R11 rouge. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R14 | Signal tricolore directionnel | Trois feux avec flèches : véhicules allant dans la direction indiquée (voies matérialisées) | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R15b | Signal d'anticipation modal BUS | Feu jaune clignotant « BUS », toujours avec un R11 : franchissement de la ligne d'arrêt du R11 rouge avec prudence | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R15c | Signal d'anticipation modal cyclistes | Feu jaune clignotant vélo, avec R11 | Cycliste : peut franchir la ligne d'effet malgré le R11 rouge, avec prudence et en cédant. | Jaune clignotant « autorisation » ≠ jaune clignotant de danger. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R16 | Signal d'anticipation directionnel | Feu jaune clignotant à flèche(s), avec R11 : franchissement autorisé dans la direction de la flèche en cédant | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R17 | Signal pour véhicules de transport en commun | Trois feux blancs : barre verticale = vert, disque fixe = jaune fixe, disque clignotant = jaune clignotant, barre horizontale = rouge | Ne concerne pas les voitures : feux blancs réservés aux transports en commun. | Barre verticale = vert, barre horizontale = rouge. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R18 | Signal directionnel pour transport en commun | Comme R17, barre verticale inclinée = direction autorisée | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R19 | Autorisation conditionnelle de franchissement pour cycles | Jaune clignotant avec vélo et flèche(s) : cyclistes autorisés à franchir la ligne d'effet en cédant (signalisation distincte, R415-15) | Cycliste : tourner (flèche) au rouge en cédant aux piétons et aux véhicules ayant le vert ; M12 avec un tricolore. | Ne concerne que les cyclistes ; l'automobiliste s'arrête normalement. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R22 | Signal de contrôle de flot (tricolore) | Régule l'accès à une voie importante ; aspect de R11 | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R23 | Signal de contrôle individuel (bicolore) | Vert/rouge (ou jaune clignotant, rouge), véhicule par véhicule (péage) | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R24 | Feu rouge clignotant d'arrêt | Arrêt absolu pour tous (passage à niveau, tunnel, pont mobile, pompiers...) ; par paire | Arrêt absolu pour tous tant qu'il clignote (R412-41 pour les piétons sur voie ferrée). | Au PN, jamais s'engager, même barrière relevée. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R25 | Signal d'arrêt piéton « STOP » | Deux feux rouges : silhouette fixe + « STOP » clignotant ; traversée de voie réservée aux transports en commun | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| R1 | Feux de balisage et d'alerte (jaune clignotant) | Attirent l'attention sur le signal associé ; jamais sans signal associé | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| feu-jaune-clignotant | Feu jaune clignotant (tricolore en panne ou mode dégradé) | Autorise le passage avec prudence ; priorités normales ou panneau AB (R412-32 vérifié ; arrêté art. 7 §5j) | Passer avec prudence ; appliquer priorité à droite ou AB présent ; céder aux piétons et tramways. | Ni feu vert ni priorité. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |

## Marquages au sol (27)

| Code | Nom | Signification | Comportement | Piège | Source | Date |
|---|---|---|---|---|---|---|
| mq-ligne-continue | Ligne longitudinale continue (axiale ou séparative) | Interdit le franchissement ET le chevauchement ; chevauchement permis pour dépasser EDPM/cycle/cyclomobile léger (R412-19) ; franchissement : -3 pts ; chevauchement : -1 pt (R412-19) | Ne jamais franchir ni rouler dessus ; annoncée par une discontinue d'avertissement (traits ≈ 3 x intervalles). | Continue + discontinue accolées : franchissement permis si la discontinue est côté véhicule et si la manœuvre finit avant la fin des traits (R412-20). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-ligne-discontinue | Ligne longitudinale discontinue | Autorise franchissement ou chevauchement (R412-18) ; axiale/voie : traits ≈ 1/3 intervalle ; rive : traits ≈ intervalle ; avertissement : traits ≈ 3 x intervalle | Franchir seulement pour dépasser ou changer de voie en sécurité. | Traits longs d'avertissement = ligne continue à venir. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-ligne-rive | Ligne de rive (bord de chaussée) | Délimite le bord de chaussée ; discontinue sur route, traits plus longs sur autoroute (arrêté art. 8) | Ne pas rouler dessus. | Code officiel (T...) : NON VÉRIFIÉ (7e partie IISR illisible). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-ligne-arret-stop | Ligne transversale continue (stop) | Ligne de 0,50 m à la limite où marquer un temps d'arrêt et céder (R415-6) | S'arrêter AVANT la ligne. | L'arrêt se fait à la ligne, pas au panneau. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-ligne-cedez | Ligne transversale discontinue (cédez-le-passage) | Ligne de 0,50 m, traits = intervalles ; limite où céder (R415-7) | Ralentir, s'arrêter si nécessaire. | Pas d'arrêt absolu. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-ligne-effet-feux | Ligne d'effet des feux | Ligne discontinue de 0,15 m : limite d'arrêt au rouge ; à défaut, avant le passage piéton, sinon à l'aplomb du feu (R412-30) | S'arrêter derrière cette ligne au rouge. | Sas vélo : deux lignes d'arrêt possibles (R415-15). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-passage-pietons | Passage pour piétons (bandes de 0,50 m) | Bandes parallèles à l'axe ; céder aux piétons engagés ; arrêt/stationnement interdit ; stationnement dessus très gênant (arrêté art. 8 ; R417-11 5°) | Céder aux piétons engagés ou manifestant l'intention (R415-11) ; ne pas s'immobiliser sur le passage. | Une ligne d'effet des passages (2 à 5 m en amont) peut matérialiser l'arrêt. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-ligne-effet-passage | Ligne d'effet des passages pour piétons | Ligne discontinue de 0,15 m, 2 à 5 m en amont du passage, pour s'arrêter avec visibilité mutuelle | S'arrêter avant si un piéton s'apprête à traverser. | Facultative. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-ligne-alternat | Ligne d'effet d'alternat | Ligne discontinue de 0,15 m au plus tard au droit du support de B15 : où s'arrêter pour céder au sens inverse | S'arrêter à la ligne si l'autre sens est engagé. | Associée à B15, pas à C18. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-fleche-rabattement | Flèche de rabattement | Flèche incurvée : emprunter la ou les voies situées du côté indiqué | Se rabattre avant la fin de la ligne. | ≠ flèche directionnelle. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-fleche-directionnelle | Flèche directionnelle | Direction à suivre depuis la voie ; flèche bifide : l'une des deux | Suivre la direction de sa voie. | Ne pas changer de file sur une ligne continue. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-damiers-detresse | Damiers rouge et blanc (voie de détresse) | Début d'une voie réservée aux véhicules privés de freinage ; arrêt/stationnement interdit | Ne jamais s'y arrêter. | Associé à C26a/C26b. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-zigzag-jaune | Ligne jaune en zigzag (arrêt de bus) | Arrêt interdit aux autres véhicules que les bus pendant leur période de circulation | Ne pas s'arrêter sur la zone. | Le jaune signale les interdictions d'arrêt/stationnement, livraisons, chantiers. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-jaune-livraison | Marquage jaune de livraison | Périodique : ligne discontinue jaune + « Livraison » + croix ; permanent : double ligne continue jaune | Réservé au chargement/déchargement. | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-payant | Mot « Payant » au sol | Emplacements contigus délimités payants, quel que soit le mode de perception | Payer. | Même sans horodateur visible. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-taxi | Mot « Taxi » au sol | Emplacements réservés à l'arrêt/stationnement des taxis | Ne pas stationner. | Gênant (R417-10). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-covoiturage | Mot « COVOITURAGE » au sol | Emplacements réservés aux usagers pratiquant le covoiturage | Réservé. | M6k1/M6k2. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-velo-moto | Mots « Vélo » / « Moto » au sol | Emplacements réservés aux cycles / motocyclettes et cyclomoteurs | Respecter la catégorie. | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-handicap | Pictogramme fauteuil roulant | Emplacement réservé aux titulaires de la carte de stationnement (très gênant : R417-11 3°) | Ne pas stationner sans carte. | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-triangles-blancs | Triangles blancs (ralentisseur) | Aménagement de modération de la vitesse à franchir à faible vitesse | Ralentir. | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-zone-30 | Marquage « zone 30 » / nombre dans ellipse | Rappel d'une zone 30 ou d'une vitesse maximale autorisée ; complète la signalisation verticale (sauf abaissement général en agglomération) | Respecter la vitesse. | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-zone-rencontre | Marquage silhouettes B52 / B54 | Entrée/sortie de zone de rencontre ou aire piétonne, sens entrant | Respecter 20 km/h / allure du pas. | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-cyclistes | Marquages cyclistes (figurines, double chevrons, flèches) | Bandes/pistes cyclables et trajectoires de cyclistes (arrêté art. 8) | Ne pas empiéter ni s'y arrêter. | Double chevron ≠ balise de virage J4 ; valeur juridique exacte : NON VÉRIFIÉ. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-sas-velo | Sas vélo (zone d'attente avancée) | NON VÉRIFIÉ dans l'arrêté ; R415-15 prévoit deux lignes d'arrêt (EDPM/cycles et autres véhicules) ; R415-2 : ne pas s'engager entre les deux lignes si risque d'y rester immobilisé | Automobilistes : s'arrêter à la première ligne (en arrière). | Couleur du sas : NON VÉRIFIÉ. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-zebras-hachures | Zébras / zones hachurées | NON VÉRIFIÉ (7e partie IISR illisible) | NON VÉRIFIÉ | NON VÉRIFIÉ | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-couloir-bus | Voie de bus (marquage) | NON VÉRIFIÉ pour le marquage ; la voie est signalée par B27a ; arrêt très gênant (R417-11 1°) | Ne pas rouler ni s'arrêter sur la voie. | Taxis/vélos seulement si M9z/M4d1. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| mq-cvcb | Chaussée à voie centrale banalisée (CVCB) | NON VÉRIFIÉ : absente de l'arrêté 1967 lu ; code et marquage officiels NON VÉRIFIÉS | NON VÉRIFIÉ | ≠ trois voies affectées (C29b/C29c). | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |

## Signaux des agents de circulation (4)

| Code | Nom | Signification | Comportement | Piège | Source | Date |
|---|---|---|---|---|---|---|
| ag-bras-leve | Agent : bras levé verticalement | Arrêt pour l'usager qui fait face à l'agent [gestes : source secondaire vroomvroom.fr, page non datée ; R411-28 vérifié : les indications des agents prévalent sur toute signalisation] | S'arrêter ; ne pas démarrer avant le signal. | Les ordres de l'agent prévalent sur feux, panneaux et règles (R411-28 : 4e classe). | [vroomvroom (secondaire)][ag] | 2026 (page non datée) |
| ag-bras-horizontaux | Agent : bras tendus horizontalement | Arrêt pour les usagers arrivant de face ou de dos par rapport à l'agent [gestes : source secondaire vroomvroom.fr, page non datée ; R411-28 vérifié : les indications des agents prévalent sur toute signalisation] | S'arrêter ; ceux des côtés peuvent passer. | Les ordres de l'agent prévalent sur feux, panneaux et règles (R411-28 : 4e classe). | [vroomvroom (secondaire)][ag] | 2026 (page non datée) |
| ag-de-profil | Agent de profil, bras écartés / mouvement circulaire | Usager vu de profil : peut s'insérer, traverser, accélérer ; tourner à gauche : passer devant l'agent et attendre son signal [gestes : source secondaire vroomvroom.fr, page non datée ; R411-28 vérifié : les indications des agents prévalent sur toute signalisation] | Passer avec prudence. | Les ordres de l'agent prévalent sur feux, panneaux et règles (R411-28 : 4e classe). | [vroomvroom (secondaire)][ag] | 2026 (page non datée) |
| ag-feu-balance | Feu rouge ou jaune balancé à bout de bras (police, gendarmerie, douane) | Arrêt (rouge) ou ralentissement (jaune), selon la signification des feux (arrêté art. 7-1) [gestes : source secondaire vroomvroom.fr, page non datée ; R411-28 vérifié : les indications des agents prévalent sur toute signalisation] | S'arrêter / ralentir et obéir. | Les ordres de l'agent prévalent sur feux, panneaux et règles (R411-28 : 4e classe). | [vroomvroom (secondaire)][ag] | 2026 (page non datée) |

## Signaux sur véhicules (3)

| Code | Nom | Signification | Comportement | Piège | Source | Date |
|---|---|---|---|---|---|---|
| veh-prioritaire | Véhicule d'intérêt général prioritaire avec avertisseurs spéciaux | Tout conducteur lui cède le passage en toutes circonstances (R415-12) ; le véhicule est dispensé de certaines règles sous réserve de ne pas mettre en danger (R432-1, R432-2) | Se ranger, s'arrêter si nécessaire. | Un véhicule de service sans avertisseurs spéciaux n'est pas prioritaire. | Code de la route (base 2026-11-26) | 2026-11-26 |
| veh-feux-detresse | Feux de détresse | Signalent un danger / véhicule arrêté ; sur autoroute avec BAU : corridor de sécurité (SR53a-c, 2025) | Ralentir, garder distance, se déporter si possible. | Ne dispensent pas des interdictions de stationner ; autres règles d'emploi : NON VÉRIFIÉ. | Code de la route (base 2026-11-26) | 2026-11-26 |
| veh-triangle | Triangle de présignalisation / gilet | Équipement obligatoire en cas d'arrêt d'urgence : article NON VÉRIFIÉ | NON VÉRIFIÉ | NON VÉRIFIÉ | Code de la route (base 2026-11-26) | 2026-11-26 |

## Recommandation (SR), balisage (J), passages à niveau (G) (28)

| Code | Nom | Signification | Comportement | Piège | Source | Date |
|---|---|---|---|---|---|---|
| SR2 | Rappel de l'espacement que les usagers doivent laisser entre leurs véhicules sur autoroute et sur route à deux fois deux voies et carrefours dénivelés | Rappel de l'espacement que les usagers doivent laisser entre leurs véhicules sur autoroute et sur route à deux fois deux voies et carrefours dénivelés. Les panneaux SR2 constituent un ensemble de trois panneaux indissociables utilisés successivement. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| SR4 | Annonce d'une zone placée sous vidéoprotection par le gestionnaire de la route, pour assurer une meilleure sécurité des usagers et la régulation du trafic, conformément à l'article 10 de la loi n° 95-73 du 21 janvier 1995 d'orientation et de programmation relative à la sécurité | Annonce d'une zone placée sous vidéoprotection par le gestionnaire de la route, pour assurer une meilleure sécurité des usagers et la régulation du trafic, conformément à l'article 10 de la loi n° 95-73 du 21 janvier 1995 d'orientation et de programmation relative à la sécurité. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| SR50 | Rappel d'un message de sécurité routière de portée générale | Rappel d'un message de sécurité routière de portée générale. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| G2 | Signalisation automatique, à un passage à niveau, constituée de deux feux rouges clignotants de type R24 implantés de part et d'autre de la chaussée, une sonnerie et deux demi-barrières interceptant la partie droite de la chaussée ou de quatre demi- barrières interceptant les deux parties de la chaussée | Signalisation automatique, à un passage à niveau, constituée de deux feux rouges clignotants de type R24 implantés de part et d'autre de la chaussée, une sonnerie et deux demi-barrières interceptant la partie droite de la chaussée ou de quatre demi- barrières interceptant les deux parties de la chaussée. Le fonctionnement des fe… | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J1 | Balisage des virages. Elle est cylindrique et de couleur blanche | Balisage des virages. Elle est cylindrique et de couleur blanche. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J1bis | Balisage des virages sur routes fréquemment enneigées | Balisage des virages sur routes fréquemment enneigées. Elle est cylindrique et de couleur blanche. La tête de la balise est de couleur rouge. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J3 | Signalisation de position des intersections de routes | Signalisation de position des intersections de routes. Elle est cylindrique et de couleur blanche. Sous une tête de balise blanche, elle porte une bande réfléchissante de couleur rouge. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J4 | Balisage de virages par panneau à décor représentant un ou plusieurs chevrons | Balisage de virages par panneau à décor représentant un ou plusieurs chevrons. Le panneau est rectangulaire quand le décor comporte une série de chevrons et carré quand le décor ne représente qu'un chevron. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J5 | Signalisation du nez des îlots séparateurs ou de l'origine d'un terre-plein séparant deux courants de circulation de sens opposés | Signalisation du nez des îlots séparateurs ou de l'origine d'un terre-plein séparant deux courants de circulation de sens opposés. La balise est carrée et son décor est constitué d'une flèche blanche coudée vers le bas à droite, représentée sur un fond bleu. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J6 | Balisage des limites de chaussées par délinéateur | Balisage des limites de chaussées par délinéateur. Elle est de forme trapézoïdale et sa section est triangulaire. Elle comporte, sur une ou deux faces, une bande noire oblique. Cette bande comprend un dispositif rétroréfléchissant blanc rectangulaire. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J7 | Manche à air indiquant l'endroit où souffle fréquemment un vent latéral violent ainsi que l'intensité et la direction de celui-ci | Manche à air indiquant l'endroit où souffle fréquemment un vent latéral violent ainsi que l'intensité et la direction de celui-ci. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J10 | Présignalisation d'un passage à niveau | Présignalisation d'un passage à niveau. Elle est de couleur blanche et comporte une à trois bandes rouges obliques. | Annonce d'un passage à niveau (bandes rouges obliques décroissantes). | Balise : n'impose rien en soi. | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J11 | Dispositif de renforcement d'un marquage continu permanent | Dispositif de renforcement d'un marquage continu permanent. Elle est de couleur blanche. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J12 | Dispositif de renforcement d'un marquage permanent en divergent | Dispositif de renforcement d'un marquage permanent en divergent. Elle est de couleur verte. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J13 | Balise de signalisation d'obstacle | Balise de signalisation d'obstacle. Elle est de forme trapézoïdale et comporte des bandes obliques alternativement bleues et blanches. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J14a | Balises de musoir signalant la divergence des voies | Balises de musoir signalant la divergence des voies. Elle est constituée d'un élément unique en forme de demi-cercle portant sur sa face avant deux flèches de couleur blanche sur fond vert. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J14b | Balise de musoir signalant la divergence des voies | Balise de musoir signalant la divergence des voies. Elle est constituée d'une série d'éléments dont la face avant porte un graphisme en forme de chevron de couleur blanche sur fond vert. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J15a | Plot rétroréfléchissant destiné au renforcement, de nuit, du guidage en complément de la signalisation horizontale permanente | Plot rétroréfléchissant destiné au renforcement, de nuit, du guidage en complément de la signalisation horizontale permanente. Le plot est composé d'un ou deux rétroréflecteurs de couleur blanche. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J15b | Plot de bordure destiné au renforcement, de nuit, de la perception des aménagements équipés de bordures | Plot de bordure destiné au renforcement, de nuit, de la perception des aménagements équipés de bordures. Le plot est composé de réflecteurs de couleur blanche. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| J16 | Jalonneur-réflecteur destiné au guidage latéral continu, de nuit, en complément de la signalisation horizontale permanente | Jalonneur-réflecteur destiné au guidage latéral continu, de nuit, en complément de la signalisation horizontale permanente. | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| SR3 | Signaux annonçant une zone où la vitesse est contrôlée par dispositif(s) de contrôle automatisé (SR3a, SR3b, SR3c1, SR3c2, SR3c3, SR3d, SR3e) | (= nom) | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| G1 | Signalisation de position des passages à niveau (croix de Saint-André) : G1/G1b (une voie), G1a/G1c (plusieurs voies), variantes « bis » avec signalisation automatique lumineuse | (= nom) | — | — | [arrêté 1967 (copie Légifrance)][a67] | 2021-05-31 |
| SR54 | Rappel des règles de circulation inter-files | Information relative aux règles de la circulation en inter-files (R412-11-3) | — | — | [arrêté 2026-11-06][a26] | 2026-11-24 |
| SR55 | Rappel des catégories autorisées sur voie réservée C118/XC118 | Variantes SR55a, SR55b, SR55c | — | — | [arrêté 2026-11-06][a26] | 2026-11-24 |
| SR53a | Corridor de sécurité (rappel) a | Rappel du corridor de sécurité sur autoroute et route à chaussées séparées lorsqu'un véhicule à feux spéciaux ou de détresse est lent ou arrêté sur la BAU/accotement | Corridor de sécurité : véhicule à feux spéciaux/détresse lent ou arrêté sur BAU/accotement : ralentir, se déporter vers la gauche si possible, sinon s'écarter au maximum. | Rappel pédagogique (panneaux espacés de 300 m), pas une règle nouvelle (arrêté 4 avril 2025 ; Banque des Territoires 2025-04-10). | [Banque des Territoires][bdt] | 2025-04-10 |
| SR53b | Corridor de sécurité (rappel) b | Rappel du corridor de sécurité sur autoroute et route à chaussées séparées lorsqu'un véhicule à feux spéciaux ou de détresse est lent ou arrêté sur la BAU/accotement | — | — | [Banque des Territoires][bdt] | 2025-04-10 |
| SR53c | Corridor de sécurité (rappel) c | Rappel du corridor de sécurité sur autoroute et route à chaussées séparées lorsqu'un véhicule à feux spéciaux ou de détresse est lent ou arrêté sur la BAU/accotement | — | — | [Banque des Territoires][bdt] | 2025-04-10 |
| SR51 | Rappel : ne pas s'engager sur un passage à niveau si risque d'immobilisation | Dimensions ajoutées par arrêté du 6 novembre 2026 ; définition dans l'arrêté 1967 : NON VÉRIFIÉ | — | — | [arrêté 2026-11-06][a26] | 2026-11-24 |

## Signalisation temporaire (AK, K) - noms seulement (26)

| Code | Nom |
|---|---|
| KM1 | Indication de distance |
| KM2 | Indication d'étendue |
| KM9 | Indications diverses complétant un panneau temporaire de danger AK |
| AK2 | Cassis ou dos d'âne |
| AK3 | Chaussée rétrécie |
| AK4 | Chaussée glissante |
| AK5 | Travaux |
| AK14 | Danger dont la nature peut être précisée par un panonceau |
| AK17 | Annonce de feux tricolores réglant une circulation alternée |
| AK22 | Risque de projection de gravillons |
| AK30 | Annonce d'un bouchon |
| AK31 | Annonce d'un accident |
| AK32 | Annonce de nappes de brouillard ou de fumées épaisses |
| KC1 | Indication de chantier important ou de situations diverses |
| KD8 | Présignalisation de changement de chaussée ou de trajectoire |
| KD9 | Affectation de voies |
| KD10a | Annonce de la réduction d'une voie |
| KD10b | Annonce, en signalisation d'urgence, de la réduction de plusieurs voies sur routes à chaussées séparées |
| KD21 | Direction de déviation avec mention de la ville |
| KD22 | Direction de déviation |
| KD42 | Présignalisation de déviation |
| KD43 | Présignalisation courante |
| KD44 | Encart de présignalisation de l'origine d'un itinéraire de déviation |
| KD62 | Confirmation de déviation |
| KD69 | Fin de déviation |
| KD79 | Signalisation complémentaire d'un itinéraire de déviation |

## Signalisation de services (CE) - noms seulement (47)

| Code | Nom |
|---|---|
| CE1 | Poste de secours |
| CE2a | Poste d'appel d'urgence |
| CE2b | Cabine téléphonique publique |
| CE3a | Informations relatives aux services ou activités touristiques |
| CE3b | Panneau d'information service faisant partie du relais d'information service |
| CE4a | Terrain de camping pour tentes |
| CE4b | Terrain de camping pour caravanes et autocaravanes |
| CE4c | Terrain de camping pour tentes, caravanes et autocaravanes |
| CE5a | Auberge de jeunesse |
| CE5b | Chambre d'hôtes ou gîte |
| CE6a | Point de départ d'un itinéraire pédestre |
| CE6b | Point de départ d'un circuit de ski de fond |
| CE7 | Emplacement pour pique-nique |
| CE8 | Gare auto/ train |
| CE9 | Parc de stationnement sous vidéoprotection |
| CE10 | Embarcadère |
| CE12 | Toilettes ouvertes au public |
| CE14 | Installations accessibles aux personnes handicapées à mobilité réduite |
| CE15a | Poste de distribution de carburant ouvert 7 jours sur 7 et 24 heures sur 24 |
| CE15c | Poste de distribution de carburant ouvert 7 jours sur 7 et 24 heures sur 24 assurant le ravitaillement en gaz de pétrole liquéfié (GPL) |
| CE15e | Marque du poste de distribution de carburant ouvert 7 jours sur 7 et 24 heures sur 24 |
| CE15f | Marque du poste de distribution de carburant ouvert 7 jours sur 7 et 24 heures sur 24 assurant également le ravitaillement en gaz de pétrole liquéfié (GPL) |
| CE15g | Poste de distribution de carburant ouvert 7 jours sur 7 et 24 heures sur 24 assurant la recharge des véhicules électriques |
| CE15h | Poste de distribution de carburant ouvert 7 jours sur 7 et 24 heures sur 24 assurant le ravitaillement en gaz de pétrole liquéfié (GPL) et la recharge des véhicules électriques |
| CE15i | Poste de recharge de véhicules électriques ouvert 7 jours sur 7 et 24 heures sur 24 |
| CE15j | Poste de recharge de véhicules électriques ouvert 7 jours sur 7 et 24 heures sur 24 assurant le ravitaillement en gaz de pétrole liquéfié (GPL) |
| CE16 | Restaurant ouvert 7 jours sur 7 |
| CE17 | Hôtel ou motel ouvert 7 jours sur 7 |
| CE18 | Débit de boissons ou établissement proposant des collations sommaires ouvert 7 jours sur 7 |
| CE19 | Emplacement de mise à l'eau d'embarcations légères |
| CE20a | Gare de téléphérique |
| CE20b | Point de départ d'un télésiège ou d'une télécabine |
| CE21 | Point de vue |
| CE22 | Fréquence d'émission d'une station de radiodiffusion dédiée aux informations sur la circulation routière et l'état des routes |
| CE23 | Jeux d'enfants |
| CE24 | Station de vidange pour caravanes, autocaravanes et cars |
| CE25 | Distributeur de billets de banque |
| CE26 | Station de gonflage, hors station-service, dont l'usage est gratuit |
| CE27 | Point de détente |
| CE28 | Poste de dépannage |
| CE29 | Moyen de lutte contre l'incendie |
| CE30a | Issue de secours vers la droite |
| CE30b | Issue de secours vers la gauche |
| CE50 | Installations ou services divers |
| CE51 | Point du réseau de distribution "écotaxe" (taxe nationale sur les véhicules de transport de marchandises) |
| CE52 | Lieu aménagé pour la pratique du covoiturage |
| CE100 | Indication de l'enseigne de la ou des sociétés commerciales offrant un service de distribution de carburant ou de restauration signalé sur les aires de service autoroutières par un panneau CE15a, CE15c ou CE16 |

## Signalisation de direction (D) - noms seulement (47)

| Code | Nom |
|---|---|
| D21a | Indication d'une direction comportant une indication de distance |
| D21b | Indication d'une direction sans indication de distance |
| D29a | Indication d'une direction de lieux-dits et fermes comportant une indication de distance |
| D29b | Indication d'une direction de lieux-dits et fermes sans indication de distance |
| D31d | Indication d'une sortie numérotée |
| D31e | Indication d'une sortie non numérotée |
| D31f | Indication d'une bifurcation autoroutière |
| D32a | Indication d'une aire sur route |
| D32b | Indication d'une aire sur autoroute |
| D41a | Présignalisation de sortie numérotée |
| D41b | Présignalisation de sortie non numérotée |
| D41c | Présignalisation de bifurcation autoroutière |
| D42a | Présignalisation diagrammatique de carrefour complexe |
| D42b | Présignalisation diagrammatique de carrefour à sens giratoire |
| D43 | Présignalisation courante de carrefour |
| D44 | Signalisation avancée d'un village étape |
| D45 | Présignalisation à 20 kilomètres environ d'un village étape |
| D46a | Présignalisation d'une aire annexe sur autoroute |
| D46b | Présignalisation d'une aire annexe sur route à chaussées séparées |
| D47a | Présignalisation du début d'une section routière ou autoroutière à péage |
| D47b | Présignalisation d'une gare de péage permettant le retrait d'un ticket de péage ou le paiement du péage |
| D47c | Présignalisation du paiement du péage |
| D48a | Présignalisation des deux prochaines aires de service autoroutières, avec l'indication, pour chaque aire signalée, des sociétés offrant un service de distribution de carburant ou de restauration sur ces aires, limitée à trois enseignes par ligne |
| D48b | En présence d'une bifurcation, présignalisation de la prochaine aire de service autoroutière située avant la bifurcation et, pour chaque axe, de la prochaine aire de service autoroutière rencontrée après la bifurcation |
| D48c | En présence d'une bifurcation, présignalisation complémentaire au panneau D48b de la ou des deux aires de service autoroutières rencontrées après l'aire déjà signalée par le panneau D48b |
| D51c | Avertissement de sortie simple |
| D51d | Avertissement de sorties rapprochées |
| D52a | Avertissement de bifurcation entre deux autoroutes |
| D52b | Avertissement de bifurcation entre deux routes à chaussées séparées |
| D52c | Avertissement de bifurcation autoroutière et de sorties rapprochées |
| D61a | Confirmation courante sur route |
| D61b | Confirmation courante sur autoroute |
| D62a | Confirmation de filante sur route à chaussées séparées |
| D62b | Confirmation de filante sur autoroute |
| D62c | Confirmation de filante avec flèche d'affectation de voies verticale, sur autoroute |
| D62d | Confirmation de filante avec flèche d'affectation de voies coudée, sur autoroute |
| D63c | Confirmation de la prochaine sortie |
| D63d | Annonce de la prochaine bifurcation autoroutière |
| D69a | Fin d'itinéraire "S |
| D69b | Fin d'itinéraire "Bis |
| D71 | Signalisation complémentaire de sortie |
| D72 | Signalisation complémentaire des différentes sorties desservant une agglomération |
| D73 | Présignalisation complémentaire de sortie |
| D74a | Présignalisation complémentaire de bifurcation autoroutière comportant des numéros d'autoroutes |
| D74b | Présignalisation complémentaire de bifurcation autoroutière ne comportant pas de numéros d'autoroutes |
| D79a | Signalisation complémentaire d'itinéraire "S |
| D79b | Signalisation complémentaire d'itinéraire "Bis |

## Localisation (E, EB) et tourisme (H) - noms seulement (26)

| Code | Nom |
|---|---|
| E31 | Localisation de tous les lieux traversés par la route pour lesquels il n'existe pas de panneau spécifique |
| E32 | Localisation d'un cours d'eau |
| E33a | Localisation d'un parc national, d'un parc naturel régional, d'une réserve naturelle, d'un terrain du Conservatoire du littoral et des rivages lacustres ou d'un site labellisé "Grand Site de France |
| E33b | Appartenance d'une commune à un parc national, à un parc naturel régional, à une réserve naturelle, à une zone du Conservatoire du littoral et des rivages lacustres ou à un site labellisé "Grand Site de France"  |
| E34a | Entrée sur une aire routière |
| E34b | Sortie d'une aire routière |
| E34c | Entrée sur une aire autoroutière |
| E34d | Sortie d'une aire autoroutière |
| E36a | Localisation d'un département |
| E36b | Localisation d'une région administrative |
| E37a | Indication du nom d'une œuvre d'art et de son auteur sur des voiries où la circulation des piétons est interdite |
| E37b | Indication du nom de l'auteur d'une œuvre d'art sur les voiries où la circulation des piétons est interdite |
| E38 | Localisation des limites de gestion ou de concession d'un réseau autoroutier |
| E39 | Localisation d'un Etat membre de la Communauté européenne |
| EB10 | Entrée d'agglomération : il est de forme rectangulaire, à fond blanc avec une bordure rouge et un listel blanc ; les inscriptions sont de couleur noire |
| EB20 | Sortie d'agglomération : il est de forme rectangulaire, à fond blanc avec un listel noir et une barre oblique rouge ; les inscriptions sont de couleur noire |
| H11 | Indication par message littéral |
| H12 | Indication par message graphique |
| H13 | Indication par message littéral et graphique |
| H21 | Localisation d'un itinéraire touristique |
| H22 | Présignalisation d'un itinéraire touristique |
| H23 | Présignalisation d'un itinéraire touristique |
| H24 | Fin d'un itinéraire touristique |
| H31 | Indication d'une curiosité ou d'un lieu touristique, complétée par la direction à suivre |
| H32 | Indication d'une curiosité ou d'un lieu touristique, complété par la direction à suivre ainsi que par un message graphique |
| H33 | Indication d'une curiosité ou d'un lieu touristique complétée par un message graphique |

## Signalisation dynamique (X...) - noms seulement (83)

| Code | Nom |
|---|---|
| XM1 | Il a la même signification que le panonceau de distance M1 ou KM1 |
| XM2 | Il a la même signification que le panonceau d'étendue M2 ou KM2 |
| XM3a | Il a la même signification que le panonceau de position ou directionnel M3a |
| XM3d | Il a la même signification que le panonceau de position ou directionnel M3d |
| XM4a | Il a la même signification que le panonceau de catégorie M4a |
| XM4b | Il a la même signification que le panonceau de catégorie M4b |
| XM4c | Il a la même signification que le panonceau de catégorie M4c |
| XM4d1 | Il a la même signification que le panonceau de catégorie M4d1 |
| XM4f | Il a la même signification que le panonceau de catégorie M4f |
| XM4g | Il a la même signification que le panonceau de catégorie M4g |
| XM4p | Il a la même signification que le panonceau de catégorie M4p |
| XM4r | Il a la même signification que le panonceau de catégorie M4r |
| XM4w | Il a la même signification que le panonceau de catégorie M4w |
| XM4x | Il a la même signification que le panonceau de catégorie M4x |
| XM9z | Il complète un signal de type XA ou XB par une indication littérale |
| XA1a | Rappel d'un virage à droite dangereux |
| XA1b | Rappel d'un virage à gauche dangereux |
| XA1c | Rappel d'une série de virages dangereux dont le premier est à droite |
| XA1d | Rappel d'une série de virages dangereux dont le premier est à gauche |
| XA2 | Rappel d'un danger de cassis ou dos d'âne |
| XA3 | Rappel d'un rétrécissement de chaussée |
| XA3a | Rappel d'un rétrécissement de chaussée par la droite |
| XA3b | Rappel d'un rétrécissement de chaussée par la gauche |
| XA4 | Annonce d'une chaussée particulièrement glissante |
| XA6 | Annonce d'une fermeture de pont mobile |
| XA7 | Annonce de la fermeture d'un passage à niveau muni de barrières |
| XA13a | Présence d'enfants susceptibles de traverser la chaussée |
| XA13b | Présence de piétons à un passage pour piétons ou rappel d'un passage pour piétons |
| XA14 | Présence d'autres dangers possibles |
| XA15b | Présence d'un ou plusieurs animaux errants sur la chaussée |
| XA16 | Rappel d'une descente dangereuse |
| XA17 | Annonce d'un feu de régulation d'accès ou de feux tricolores réglant une circulation alternée |
| XA18 | Annonce d'une route bidirectionnelle |
| XA24 | Présence de vent particulièrement fort |
| XA25 | Annonce d'un danger proche de dégradation des conditions de circulation liée à des chutes de neige ou à de la pluie verglaçante |
| XA26 | Annonce d'une présence proche d'un ou de plusieurs piétons sur la chaussée |
| XB3 | Il a la même signification que le panneau d'interdiction B3 |
| XB3a | Il a la même signification que le panneau d'interdiction B3a |
| XB8 | Il a la même signification que le panneau d'interdiction B8. Il peut être complété par un panonceau XM4f |
| XB9b | Il a la même signification que le panneau d'interdiction B9b |
| XB9f | Il a la même signification que le panneau d'interdiction B9f |
| XB9h | Il a la même signification que le panneau d'interdiction B9h |
| XB9i | Il a la même signification que le panneau d'interdiction B9i |
| XB11 | Il a la même signification que le panneau d'interdiction B11. Il n'est associé à aucun panonceau |
| XB12 | Il a la même signification que le panneau d'interdiction B12. Il n'est associé à aucun panonceau |
| XB13 | Il a la même signification que le panneau d'interdiction B13. Il n'est associé à aucun panonceau |
| XB14 | Il a la même signification que le panneau d'interdiction B14 |
| XB17 | Il a la même signification que le panneau d'interdiction B17. Il n'est associé à aucun panonceau |
| XB26 | Il a la même signification que le panneau d'obligation B26 |
| XB31 | Il a la même signification que le panneau d'obligation B31 |
| XB33 | Fin de limitation de vitesse notifiée par le signal dynamique XB14 |
| XB34 | Fin d'interdiction de dépasser notifiée par le signal dynamique XB3 |
| XB34a | Fin d'interdiction de dépasser notifiée par le signal dynamique XB3a |
| XB44 | Fin d'obligation de l'usage des chaînes à neige notifiée par le panneau dynamique XB26 |
| XC4a | Vitesse conseillée. Lorsqu'il est affiché, ce signal indique la vitesse à laquelle il est conseillé de circuler si les circonstances le permettent et si l'usager n'est pas tenu de respecter une vitesse inférieure spécifique à la catégorie de véhicule qu'il conduit. En toutes circonstances, l'usager doit rester maître de sa vitesse, conformément à l'article R. 413-17 du code de la route |
| XC4b | Fin de vitesse conseillée indiquée par le signal dynamique XC4a |
| XC50 | Indications dynamiques diverses sur un panneau à message variable implanté de façon permanente pour préciser ou compléter une information délivrée par un signal ou pour délivrer une information lorsqu'on ne dispose pas du ou des signaux adéquats |
| XC64a | Indication dynamique de voie réservée au paiement auprès d'un péagiste |
| XC64b | Indication dynamique de voie réservée au paiement par carte bancaire ou accréditive |
| XC64c1 | Indication dynamique de voie réservée au paiement par pièces de monnaie |
| XC64c2 | Indication dynamique de voie réservée au paiement par pièces et billets |
| XC64d | Indication dynamique de voie réservée au paiement automatique par abonnement télépéage  |
| XCE15a | Indication dynamique de la disponibilité d'un poste de distribution de carburant ouvert 7 jours sur 7,24 heures sur 24 |
| XCE15g | Indication des prix des carburants pratiqués dans les stations ouvertes 7 jours sur 7 et 24 heures sur 24 de l'autoroute sur laquelle il est implanté |
| XCE15h | Indication des prix des carburants pratiqués dans les stations délivrant du carburant 7 jours sur 7 et 24 heures sur 24 et situées hors autoroute dans un rayon maximal de 10 km autour des sorties de l'autoroute sur lequel il est implanté |
| XCE22 | Invitation à écouter la station de radiodiffusion routière dont la fréquence est affichée |
| XCE45 | Présignalisation des disponibilités des places de stationnement sur les aires de services ou de repos sur autoroute, pour les véhicules de transport de marchandises dont le poids total autorisé en charge excède 3,5 tonnes |
| XAK5 | Il a la même signification que le panneau temporaire de danger AK5 |
| XAK22 | Il a la même signification que le panneau temporaire de danger AK22 |
| XAK30 | Il a la même signification que le panneau temporaire de danger AK30 |
| XAK31 | Il a la même signification que le panneau temporaire de danger AK31 |
| XAK32 | Annonce de nappes de brouillard ou de fumées épaisses |
| XKD8 | Il a la même signification que le panneau temporaire KD8 |
| XKD9 | Il a la même signification que le panneau temporaire KD9 |
| XKD10a | Il a la même signification que le panneau temporaire KD10a |
| XKD10b | Il a la même signification que le panneau temporaire KD10b |
| X1a | Signal diagrammatique précisant les conditions ou les restrictions de circulation en aval en section courante |
| X1b | Signal diagrammatique précisant les conditions ou les restrictions de circulation à la prochaine sortie |
| X2a | Signal diagrammatique précisant les conditions ou les restrictions de circulation en aval, en section courante |
| X2b | Signal diagrammatique précisant les conditions ou les restrictions de circulation après la prochaine sortie ou à la sortie suivante |
| X3a | Présignalisation d'un contrôle d'une catégorie de véhicules |
| X3b | Annonce d'une sortie obligatoire vers une aire de service pour le contrôle d'une catégorie de véhicules |
| XD41 | Annonce d'un itinéraire Bis  |


## Scènes de mise en situation candidates (27)

Format : situation à animer -> bonne réponse -> piège. Références du code vérifiées sauf mention.

1. **Piéton engagé, feu devenu vert** : voiture à l'arrêt à un R11, le feu passe au vert alors qu'un piéton finit de traverser. Céder (R415-11). Piège : « j'ai le vert ».
2. **Virage à droite sur feu vert, piéton au vert (R12)** : céder aux piétons ; ne pas s'engager si on risque de rester bloqué (R412-33, R415-2).
3. **Feu jaune fixe** : à 30 m du feu à 50 km/h. S'arrêter sauf impossibilité en sécurité (R412-31). Piège : accélérer.
4. **Jaune clignotant au milieu** : feux en panne avec ou sans AB1. Passer avec prudence, appliquer priorité à droite ou AB (R412-32).
5. **Cycliste R19 / M12 au rouge** : le cycliste tourne en cédant ; l'automobiliste s'arrête (R415-15 ; arrêté art. 7 §5i).
6. **Sas vélo** : s'arrêter à la ligne en arrière, ne pas s'engager dans l'espace entre les lignes si risque de bloquer (R415-15, R415-2). Couleur du sas NON VÉRIFIÉE.
7. **STOP sans circulation visible** : arrêt à la ligne continue, puis céder (R415-6). Piège : « ralentir suffit ».
8. **Cédez-le-passage AB3a, voie libre** : passage sans arrêt possible (R415-7).
9. **Giratoire AB25** : céder aux usagers de l'anneau (R415-10). Piège : priorité à droite.
10. **Dépassement d'un vélo sur ligne continue** : chevauchement permis (R412-19), distance latérale selon R414-4.
11. **Continue accolée à discontinue** : franchir seulement si la discontinue est de son côté et finir avant la fin des traits (R412-20).
12. **Agent bras levé alors que le feu est vert** : s'arrêter (R411-28).
13. **Passage à niveau A8 avec feux R24 clignotants** : arrêt absolu.
14. **Piéton sur passage surélevé (M9d + C27)** : ralentir et céder.
15. **Zone de rencontre B52** : piéton sur la chaussée ; 20 km/h, priorité piéton (R110-2, R415-11).
16. **Aire piétonne B54** : véhicule de desserte à l'allure du pas, piétons prioritaires (R110-2).
17. **Zone 30 de B30 à B51** : 30 km/h jusqu'au panneau de sortie ; vélos à double sens (R110-2).
18. **B56 + M11d (ZFE)** : véhicule hors catégorie autorisée ; ne pas entrer (≠ B0). Crit'Air requis.
19. **B6a1 vs B6d** : arrêt de 20 s pour déposer un passager : permis sous B6a1, interdit sous B6d.
20. **B15 / C18 sur rétrécissement** : lequel cède, ligne d'effet d'alternat.
21. **Voie réservée C118** : auto avec 1 occupant interdite ; M4aa : véhicule très faibles émissions admis ; arrêt très gênant (R417-11 1°).
22. **Véhicule prioritaire avec sirène** : se ranger et céder (R415-12). Piège : franchir un feu rouge (NON VÉRIFIÉ).
23. **Corridor de sécurité (SR53a-c)** : véhicule à feux de détresse sur la BAU, se déporter vers la gauche si possible.
24. **Voie de détresse (C26a/b, damiers)** : ne jamais s'y arrêter.
25. **Stationnement sur passage piéton** : très gênant (R417-11 5°).
26. **Chaussée à voie centrale banalisée** : croisement d'un véhicule, cyclistes sur les rives (NON VÉRIFIÉ).
27. **Inter-files SR54** : deux-roues autorisé à circuler entre files sur autoroute en circulation dense (R412-11-3, conditions à lire dans l'article).

## Doutes et NON VÉRIFIÉ

- Codes officiels des marquages (T...), sas vélo, zébras, CVCB, valeur des chevrons au sol.
- Panneaux A absents de la copie 2021 ; état de l'arrêté 1967 entre mai 2021 et novembre 2026 incomplet (seules les modifications 2025 et 2026 listées ci-dessus sont identifiées).
- Barèmes d'amende/points hors articles vérifiés ; gestes des agents (source secondaire) ; triangle de présignalisation.
- EDPM / tourne-à-gauche indirect : expérimentation (arrêté du 4 septembre 2025, source Banque des Territoires), détails NON VÉRIFIÉS.
- ZFE : B56 vérifié dans l'arrêté ; service-public F38025 « vérifié le 05 octobre 2026 » (25 ZFE existantes).


[a67]: https://www.haute-saone.gouv.fr/contenu/telechargement/33792/239965/file/Arrêté%20du%2024%20novembre%201967%20relatif%20à%20la%20signalisation%20des%20routes%20et%20des%20autoroutes%20-%20Légifrance.pdf
[a26]: https://blog.landot-avocats.net/wp-content/uploads/2026/11/arrete-circulation-JO-20261124.pdf
[bdt]: https://www.banquedesterritoires.fr/signalisation-routiere-trois-panneaux-pour-rappeler-le-principe-du-corridor-de-securite
[ag]: https://www.vroomvroom.fr/code/cours/signalisation/autres-formes/agents
