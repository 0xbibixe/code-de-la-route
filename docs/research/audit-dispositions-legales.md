# Audit d'exactitude : dispositions-legales (87 questions)

Date : 2026-12-17. Base : Code de la route consolidé au 2026-11-26 (`scripts/legi.mjs`), pages service-public / justice.fr relues.
Contrôle automatique : pour chaque source legifrance, le numéro d'article de `ref` et `source.date` coïncident avec l'article et sa date d'entrée en vigueur (0 écart). Les 6 pages hors legifrance ont été ouvertes : dates « Vérifié le » exactes (F2826 16/03/2026, F2827 09/03/2026, F1685 17/09/2025, F2881 27/08/2026, F2878 01/01/2026, justice.fr 11/01/2025).
bilan : 81 OK, 6 CORRIGÉES, 0 SUPPRIMÉE. Aucune erreur de fait dans les réponses ; défauts de sourcing / ambiguïté corrigés.

| id | verdict | problème | correction | preuve |
|---|---|---|---|---|
| 0.1 | OK | - | - | R221-5 : « dix-sept ans révolus pour la catégorie B » |
| 0.2 | OK | - | - | R221-4 : PTAC <= 3,5 t, 8 passagers hors conducteur |
| 0.3 | OK | - | - | R221-5 : 16 ans A1 et B1 |
| 0.4 | OK | - | - | R221-5 : 21 ans C, CE, D1, D1E ; 24 ans D, DE |
| 0.5 | OK | - | - | R221-5 : A2 depuis deux ans au moins |
| 0.6 | OK | - | - | A1 16, B 17, BE 18, D 24 |
| 0.7 | OK | - | - | L211-3 (15 ans) ; F2826 : 1 an minimum, 3 000 km minimum, probatoire 2 ans |
| 0.8 | OK | - | - | R211-5 : cinq ans sans interruption ; F2826 : accord préalable écrit de l'assureur, pas d'âge minimum |
| 0.9 | OK | - | - | F2827 : B96, > 750 kg, 3 500 à 4 250 kg, 7 h |
| 0.10 | OK | - | - | L221-2 I : un an, 15 000 € |
| 1.1 | OK | - | - | R223-1 I : douze points |
| 1.2 | OK | - | - | R223-1 II : six points initiaux |
| 1.3 | OK | - | - | R223-1 II : majoration de deux points |
| 1.4 | OK | - | - | 6/8/10/12, probation 3 ans (R223-1 V) |
| 1.5 | OK | - | - | L223-1 : délai réduit à 2 ans, majoration au quart (3 points) |
| 1.6 | OK | - | - | 6 + 3 = 9 |
| 1.7 | OK | - | - | L223-1 al. 4 : amende forfaitaire payée, titre exécutoire de l'amende majorée, composition pénale, condamnation définitive |
| 1.8 | OK | - | - | R223-4 I : au moins trois points, recommandé AR, quatre mois ; II-III : 4e classe, suspension 3 ans |
| 1.9 | OK | - | - | R413-5 II-III : signe distinctif, 2e classe |
| 2.1 | OK | - | - | L223-6 : 6 mois (1 point), 2 ans, 3 ans (délit, 4e/5e classe) |
| 2.2 | OK | - | - | L223-6 al. 2 ; F1685 |
| 2.3 | CORRIGÉ | `ref` L223-6 ne contient pas « 4 points » | ref « L223-6, R223-8 » ; explication complétée | R223-8 II : « récupération de quatre points » ; L223-6 : « une fois par an » |
| 2.4 | OK | - | - | L223-1 al. 3 ; L223-5 I |
| 2.5 | OK | - | - | R223-3 III : dix jours francs |
| 2.6 | OK | - | - | L223-5 II : six mois, examen médical et psychotechnique à ses frais, un an si retrait total dans les cinq ans |
| 2.7 | OK | - | - | R412-30 (4 pts), R412-6-1 (3), R415-11 (6), R413-14 III 4° (5 à < 20 km/h = 1) |
| 2.8 | OK | - | - | L223-7 : à l'exclusion des employeurs, assureurs |
| 2.9 | OK | - | - | L223-5 III : deux ans, 4 500 € |
| 3.1 | OK | - | - | R413-2 I |
| 3.2 | OK | - | - | R413-2 I 2° : 110 |
| 3.3 | OK | - | - | R413-2 II 1° : 110 |
| 3.4 | OK | - | - | R413-2 II 110/100/80 ; R413-4 50 |
| 3.5 | OK | - | - | R413-4 : visibilité < 50 m, 50 km/h |
| 3.6 | OK | - | - | R413-5 I 1°-3° |
| 3.7 | OK | - | - | R413-3 |
| 3.8 | OK | - | - | R413-2 II ne vise que le hors agglomération |
| 3.9 | OK | - | - | R413-8 1°, 3°, 4° |
| 3.10 | OK | - | - | R413-8 3° : 60 km/h articulés > 12 t |
| 4.1 | OK | - | - | L413-1 I : 50 km/h ou plus, délit |
| 4.2 | OK | - | - | L413-1 I et III : 3 mois, 3 750 €, moitié des points |
| 4.3 | OK | - | - | 135 - 80 = 55 >= 50 |
| 4.4 | OK | - | - | R413-14 III |
| 4.5 | OK | - | - | R413-14 III 3° : 20 à < 30 = 2 points |
| 4.6 | CORRIGÉ | la page justice.fr ne contient pas la règle < 20 km/h (3e classe) ; `ref` trompeuse | ref précisée : R413-14 (3e classe) + 68 € justice.fr | R413-14 I al. 2 : dépassement < 20 km/h, limite > 50 = 3e classe ; justice.fr : 3e classe = 68 € |
| 4.7 | OK | - | - | R413-17 I, II, IV |
| 4.8 | OK | - | - | R413-17 III 1°, 6°, 9° |
| 4.9 | OK | - | - | R413-14 III : retrait à partir de 5 km/h |
| 4.10 | CORRIGÉ | « dispositif qui signale la position des radars » ambigu (les alertes « zones de danger » des GPS sont licites) | reformulé en détecteur de radars / brouilleur ; réponse true inchangée | R413-15 I, IV : « déceler la présence ou perturber le fonctionnement » ; 5e classe, 6 points |
| 5.1 | OK | - | - | R234-1 I 2° : 0,50 g/l |
| 5.2 | OK | - | - | R234-1 I 1° : transport en commun, probatoire, apprentissage, EAD |
| 5.3 | OK | - | - | R234-1 I et IV : 4e classe, 6 points |
| 5.4 | OK | - | - | L234-1 I : 0,80 g/l, 0,40 mg/l, 3 ans, 9 000 € |
| 5.5 | OK | - | - | L234-1 I, IV |
| 5.6 | OK | - | - | L234-8 I, III (2026-08-19) : 3 ans, 9 000 €, moitié des points |
| 5.7 | OK | - | - | L235-1 I, IV |
| 5.8 | OK | - | - | L235-1 I (5 ans, 15 000 €) et IV (trois quarts) |
| 5.9 | OK | - | - | F2881 : 0,2 / 0,5 / 0,8 |
| 5.10 | OK | - | - | L234-1 V, R234-1 V |
| 6.1 | OK | - | - | R412-6-1 : 3 points |
| 6.2 | OK | - | - | R412-6-1 al. 2 et dernier |
| 6.3 | OK | - | - | R412-1 II 2°, 4°, 6° |
| 6.4 | OK | - | - | R412-1 IV : 3 points seulement si commise par le conducteur |
| 6.5 | CORRIGÉ | ambiguïté : un enfant de 8 ans de morphologie adaptée est dispensé (R412-2 III 1°) | prompt précisé « sans dispense ni certificat médical » | R412-2 II-III |
| 6.6 | OK | - | - | R412-3 I 1°-3° |
| 6.7 | OK | - | - | R412-2 I al. 2 |
| 6.8 | OK | - | - | R431-1 : homologué et attaché |
| 6.9 | OK | - | - | R412-1 |
| 7.1 | CORRIGÉ (explication) | fait 2024 non présent dans R233-1 ; valable pour véhicule immatriculé seulement | explication précisée (véhicule immatriculé, FVA, justice.fr) ; réponses inchangées | R233-1 I (titre, certificat d'immatriculation ; 6° abrogé) ; justice.fr : carte verte « plus exigée » depuis le 1er avril 2024 pour les véhicules immatriculés |
| 7.2 | OK | - | - | R233-1 III (1re classe) et V (5 jours, 4e classe) |
| 7.3 | OK | - | - | R233-1 II : deux mois |
| 7.4 | CORRIGÉ | option « depuis le 1er avril 2024... » non contenue dans L324-2 (source citée) | remplacée par « amende forfaitaire de 500 € » (vraie, L324-2 IV) ; explication mise à jour ; indices inchangés | L324-2 I, I bis, IV : 3 750 €, cumul sans confusion, forfaitaire 500 € |
| 7.5 | OK | - | - | R323-22 I ; F2878 |
| 7.6 | OK | - | - | F2878 |
| 7.7 | OK | - | - | R323-1 : 4e classe, immobilisation, fourrière ; pas de retrait de points |
| 7.8 | OK | - | - | R322-4 I : quinze jours |
| 7.9 | OK | - | - | R322-7 I : dans le mois |
| 8.1 | OK | - | - | R412-12 I, V, VII |
| 8.2 | OK | - | - | R412-12 II : 50 m |
| 8.3 | OK | - | - | R412-8 |
| 8.4 | OK | - | - | R412-30 al. 2 2° |
| 8.5 | OK | - | - | L231-1 / CP 434-10 : 3 ans, 75 000 € |
| 8.6 | OK | - | - | L224-1 I 1°, 2°, 5° |
| 8.7 | OK | - | - | L224-2 I A : représentant de l'État, 72 h / 120 h |
| 8.8 | OK | - | - | L224-2 II, III |
| 8.9 | OK | - | - | 120 - 110 = 10 km/h : 1 point (R413-14 III 4°) |
| 8.10 | OK | - | - | R234-1 I 1° ; 6 points la 1re année (R223-1) |
| 8.11 | OK | - | - | L223-5 I, III, V |

## Réserves signalées (non modifiées)
- 4.5, 4.6, 8.9 raisonnent sur la vitesse réelle ; en cas de radar, les marges techniques (5 km/h ou 5 %) sont déduites.
- 4.6 : le montant 68 € vient de justice.fr (pas de l'article).
- Aucune question avec média supprimée ; docs/scenes/dispositions-legales.json non modifié.
