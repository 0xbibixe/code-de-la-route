# Audit d'exactitude : cours `autres-usagers` (75 questions)

Audit indépendant du 2026-12-17. Textes vérifiés avec `node scripts/legi.mjs` (Code de la route consolidé au 2026-11-26). Les panneaux B9b, B22a, C113 et B52 ont été vérifiés dans la copie de l'arrêté du 24 novembre 1967 hébergée par la préfecture de Haute-Saône (« Version en vigueur au 31 mai 2021 », d'où la date `2021-05-31`).

Bilan : 62 OK, 13 CORRIGÉES (dont 1 erreur de fond), 0 supprimée. Aucun `media.ref` ni fichier `docs/scenes/autres-usagers.json` touché.

Règle appliquée aux métadonnées : `source.date` = date d'entrée en vigueur de l'article ouvert par `source.url`. Les questions citant plusieurs articles gardent un seul URL, les autres sont dans `ref`.

## Erreur de fond

**4.7** : le gilet de haute visibilité était proposé comme équipement NON obligatoire du motard. Or R416-19 II impose au conducteur d'un deux-roues motorisé de disposer du gilet « sur lui ou dans un rangement du véhicule » (1re classe sinon). La réponse attendue ne changeait pas, mais une partie du choix était juridiquement contestable. L'énoncé porte désormais sur ce que le motard doit porter en circulant, le distracteur devient « Une dorsale de protection », et l'explication précise le cas du gilet.

## Détail

| id | verdict | problème | correction | preuve |
|---|---|---|---|---|
| 0.1 | OK | | | R415-11 : « manifestant clairement l'intention de le faire » |
| 0.2 | OK | | | idem |
| 0.3 | OK | | | R415-11 : « ou circulant dans une aire piétonne ou une zone de rencontre » |
| 0.4 | OK | | | R415-11 : « réduction de six points » |
| 0.5 | OK | | | R415-11 : « suspension, pour une durée de trois ans au plus » |
| 0.6 | OK | | | R412-34 II : voiture d'enfant, cycle ou cyclomoteur à la main, chaise roulante |
| 0.7 | OK | | | R110-2 : zone de rencontre, 20 km/h, piétons prioritaires, « sans y stationner » |
| 0.8 | OK | | | R110-2 : aire piétonne (allure du pas), zone de rencontre 20, zone 30 |
| 0.9 | OK | | | R110-2 : « seuls les véhicules nécessaires à la desserte interne ... à l'allure du pas et les piétons sont prioritaires » |
| 1.1 | OK | | | R412-36 : « près du bord gauche de la chaussée dans le sens de leur marche » |
| 1.2 | OK | | | R412-36 : chaise roulante et cycle/cyclomoteur/moto à la main, bord droit |
| 1.3 | OK | | | R412-37 : « la partie de la chaussée en prolongement du trottoir » |
| 1.4 | OK | | | R412-37 : « à moins de 50 mètres » |
| 1.5 | OK | | | R412-37 : visibilité, distance et vitesse des véhicules |
| 1.6 | OK | | | R412-43 : contraventions de la première classe |
| 1.7 | OK | | | R412-42 I : « se tenir sur la droite ... laisser libre au moins toute la moitié gauche » |
| 1.8 | OK | | | R412-42 IV : feu blanc ou jaune à l'avant, rouge à l'arrière, 150 m |
| 1.9 | OK | | | R414-4 IV : 1 m en agglomération, 1,50 m hors agglomération |
| 2.1 | OK | | | R431-7 : « jamais ... à plus de deux de front » |
| 2.2 | OK | | | R431-7 : file simple dès la chute du jour ; exceptions aires piétonnes, voies vertes, zones de rencontre |
| 2.3 | OK | | | Arrêté 1967 : « Panneau B22a. Piste ou bande obligatoire pour les cycles » ; R431-9 : obligation instituée par l'autorité de police |
| 2.4 | OK | | | Arrêté 1967 : « Panneau C113. Piste ou bande cyclable conseillée » |
| 2.5 | CORRIGÉ | URL R315-3 (en vigueur 2001-03-25) avec date 2019-10-25 (celle de R313-33) ; la page ouverte ne contenait pas le timbre | URL → R313-33 (LEGIARTI000039277997), date 2019-10-25 conservée | R313-33 : « timbre ou un grelot dont le son peut être entendu à 50 mètres au moins. L'emploi de tout autre signal sonore est interdit » ; R315-3 : deux dispositifs de freinage |
| 2.6 | CORRIGÉ | URL R313-4 (2024-11-29) avec date 2025-06-03 (celle de R313-5) | URL → R313-5 (LEGIARTI000051682590), date 2025-06-03 | R313-5 V : « Ce feu ne doit pas être clignotant » ; R313-4 X : feu avant jaune ou blanc non éblouissant |
| 2.7 | OK | | | R431-1-3 I : « moins de douze ans ... casque ... attaché » |
| 2.8 | CORRIGÉ | URL R431-1-1 (2016-09-20) avec date 2016-12-22 (celle de R431-1-3) | date → 2016-09-20 | R431-1-1 : gilet hors agglomération, la nuit ; R431-1-3 : casque avant 12 ans |
| 2.9 | OK | | | R412-28-1 : « inférieure ou égale à 30 km/h, les chaussées sont à double sens pour ... les cyclistes sauf décision contraire » |
| 3.1 | OK | | | R414-4 IV : « un mètre en agglomération » |
| 3.2 | OK | | | R414-4 I, III, IV ; R414-10 : revenir à droite sans ralentir le véhicule dépassé |
| 3.3 | OK | | | R412-19 : « chevauchement ... autorisé pour le dépassement d'un ... cycle dans les conditions prévues par l'article R. 414-4 » |
| 3.4 | OK | Remarque : le distracteur « Entre les deux lignes, si le sas est libre » reste faux à un feu rouge (risque d'y être immobilisé), conservé | | R415-2 : interdit de s'engager entre les deux lignes « lorsque son véhicule risque d'y être immobilisé » ; R415-15 2° |
| 3.5 | OK | | | R415-15 : ligne avancée pour EDPM, cyclomobiles légers et cycles ; cyclomoteurs seulement si autorisés |
| 3.6 | CORRIGÉ | URL R415-3 (2019-10-25) avec date 2022-01-15 (celle de R415-4) | date → 2019-10-25 | R415-3 III : « céder le passage aux ... cycles et cyclomoteurs circulant dans les deux sens sur les pistes cyclables qui traversent la chaussée » |
| 3.7 | OK | | | R417-7 : interdit d'ouvrir une portière lorsque cela constitue un danger ; 1re classe |
| 3.8 | OK | | | R417-11 I 8° b, c, d : pistes cyclables, 5 m avant passage piéton, bouche d'incendie (4e classe) ; R417-10 III : double file et entrées carrossables = gênant (2e classe) |
| 3.9 | OK | | | R414-4 VII : « réduction de trois points » |
| 4.1 | OK | | | R412-43-3 I : « au moins quatorze ans » |
| 4.2 | OK | | | R412-43-3 III : « ne peuvent transporter qu'un conducteur » |
| 4.3 | OK | | | R412-43-1 I : bandes/pistes, à défaut routes ≤ 50 km/h ; trottoir seulement par décision (III 2°) |
| 4.4 | OK | | | R412-43-1 II : « interdite, sauf sur les voies vertes et les pistes cyclables » ; III 3° dérogation ≤ 80 km/h |
| 4.5 | CORRIGÉ | URL R412-43-2 (2019-10-25) avec date 2024-11-29 | date → 2019-10-25 | R412-43-2 : interdit de pousser/tracter une charge et de se faire remorquer ; R412-43-1 I 1° : jamais de front ; R313-4 X : « Le conducteur peut porter sur lui un tel feu » |
| 4.6 | OK | | | R412-43-1 IV : casque imposé seulement en cas d'application du III 3° |
| 4.7 | CORRIGÉ | Gilet présenté comme non obligatoire alors que R416-19 II impose de l'avoir sur soi ou dans un rangement ; date 2016-09-20 incohérente avec l'URL R431-1 | Énoncé reformulé (« porter en circulant »), choix « gilet » remplacé par « Une dorsale de protection », explication complétée, date → 2006-01-15 | R416-19 II : « Lorsqu'il conduit un véhicule à deux ou trois roues à moteur ..., il doit disposer de ce gilet sur lui ou dans un rangement du véhicule » ; R431-1 (casque), R431-1-2 (gants) |
| 4.8 | OK | | | R431-1 : 4e classe, « réduction de trois points » |
| 4.9 | CORRIGÉ | Conditions de l'inter-files incomplètes dans l'explication (réponses justes) | Ajout : vitesse maximale autorisée ≥ 70 km/h, deux voies chacune | R412-11-3 I : « vitesse maximale autorisée ... supérieure ou égale à 70 km/h » ; 4° 50 km/h ; 5° 30 km/h ; 6° dépassement interdit |
| 5.1 | OK | | | R412-12 II : > 3,5 t ou > 7 m, hors agglomération, 50 m |
| 5.2 | OK | | | R412-12 II (hors agglomération uniquement) |
| 5.3 | OK | | | R412-12 I : « délai d'au moins deux secondes » |
| 5.4 | OK | | | R412-11 : « En agglomération, ... ralentir si nécessaire et au besoin s'arrêter » |
| 5.5 | OK | | | R412-11 limité à l'agglomération |
| 5.6 | CORRIGÉ | URL L313-1 (2019-12-26) avec date 2020-11-19 (R313-32-1) | date → 2019-12-26 | L313-1 : signalisation des angles morts « en particulier pour les cyclistes, les piétons et les utilisateurs d'engins de déplacement personnels » ; R313-32-1 |
| 5.7 | OK | | | R414-13 : interdit de dépasser un véhicule sur rails à l'arrêt, côté montée/descente |
| 5.8 | OK | | | R415-12 : « En toutes circonstances ... céder le passage » ; R414-9 al. 2 : réduire sa vitesse, s'arrêter ou se garer |
| 5.9 | OK | | | R311-1 6.5 a (police, gendarmerie, incendie et secours, unités mobiles hospitalières) ; 6.6 : « ambulance de transport sanitaire » = facilités de passage |
| 5.10 | OK | | | R415-12 : « réduction de quatre points » |
| 6.1 | OK | | | R412-44 |
| 6.2 | OK | | | R412-45 : bord droit ; R412-48 : lanterne dès la chute du jour hors agglomération |
| 6.3 | OK | | | R414-4 IV : « un cavalier ou d'un animal » 1,50 m hors agglomération |
| 6.4 | OK | | | R414-16 : « serrer immédiatement sur leur droite sans accélérer » ; accélérer : 2 points |
| 6.5 | OK | | | R414-9 al. 1 : > 2 m de large ou 7 m de long, réduire sa vitesse, s'arrêter ou se garer |
| 6.6 | CORRIGÉ | « Tout enfant ... doit » sans réserve alors que R412-2 III prévoit des exceptions (traitées en 6.7) | Énoncé : « En principe, tout enfant ... » | R412-2 II : « tout enfant de moins de dix ans » ; III : exceptions |
| 6.7 | OK | | | R412-2 III 1° à 3° |
| 6.8 | CORRIGÉ | « Dans un véhicule dont un siège ... d'y transporter » : condition des neuf places absente de l'énoncé et « y » ambigu | Énoncé reformulé : neuf places assises au plus, enfant de moins de trois ans sur un siège non équipé de ceinture | R412-2 I : « Dans les véhicules de même capacité [neuf places au plus] ... interdit d'y transporter un enfant de moins de trois ans » |
| 6.9 | OK | | | R412-6 I : comportement prudent et respectueux, prudence accrue envers les usagers vulnérables |
| 6.10 | OK | | | R412-6 I ; R416-1 : avertisseur en agglomération seulement en cas de danger immédiat |
| 7.1 | CORRIGÉ | URL R431-1 (2006-01-15) avec date 2023-09-01 | date → 2006-01-15 | R431-1 (moto, cyclomoteur) ; R431-1-3 (cycle < 12 ans) ; R412-43-1 IV (EDPM) |
| 7.2 | OK | | | R431-1-3 : « moins de douze ans » |
| 7.3 | OK | | | R414-4 I, III, IV ; R414-10 |
| 7.4 | OK | | | R415-11 : 6 pts ; R415-12 : 4 pts ; R414-4 VII : 3 pts ; R431-1-2 : 1 pt |
| 7.5 | OK | | | Arrêté 1967 : « Panneau B 9 b.-Accès interdit aux cycles » ; B 9 a piétons ; B 9 g cyclomoteurs |
| 7.6 | OK | | | R110-2 zone de rencontre ; R417-10 III 5° ; panneau B 52 = entrée d'une zone de rencontre |
| 7.7 | CORRIGÉ | URL R415-11 (2018-09-18) avec date 2019-10-25 (R415-3) | date → 2018-09-18 | R415-11 ; R415-3 III |
| 7.8 | OK | | | R412-43-3 I et III ; R412-43-1 II et III 2° |
| 7.9 | CORRIGÉ | URL R412-36 (2001-03-25) avec date 2003-06-22 (R414-4) | date → 2001-03-25 | R412-36 ; R414-4 IV |
| 7.10 | OK | | | R415-11 ; R412-43 |

## Notes pour la maintenance

- Panneaux (2.3, 2.4, 7.5) : la source est la version de l'arrêté de 1967 « en vigueur au 31 mai 2021 ». Elle est lisible mais n'est pas la consolidation la plus récente ; les libellés B9b, B22a et C113 n'ont pas changé dans cette version. À recontrôler sur Légifrance si l'arrêté est modifié.
- `source.verified` = 2026-12-17 posé sur les questions modifiées. Les questions OK portaient déjà cette date et ont été revérifiées ici une à une.
