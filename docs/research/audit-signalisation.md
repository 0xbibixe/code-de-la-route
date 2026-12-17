# Audit d’exactitude du cours signalisation

Date de l’audit : 2026-12-17. Périmètre : 138 questions de `src/content/courses/signalisation.json`.

## Sources utilisées

- Arrêté du 24 novembre 1967, copie Légifrance (préfecture de Haute-Saône), version en vigueur au 31/05/2021 : lue intégralement (pdftotext). C’est la date correcte pour `source.date` des questions citant l’arrêté.
- Arrêtés modificatifs lus dans le JO : 13/06/2022 (JO 05/07/2022), 11/04/2023 (JO 14/04/2023), 15/03/2024 (JO 23/03/2024), 06/11/2026 (JO 24/11/2026). Les arrêtés du 04/04/2025 et 04/09/2025 n’ont pu être lus que via leurs notices (Landot, Banque des Territoires) : aucun impact identifié sur les questions (corridor de sécurité, flèches lumineuses, ligne d’effet dans l’IISR). Les copies consolidées Légifrance/Cerema (403) n’étaient pas accessibles : risque résiduel faible sur les articles 2-1 à 8 pour 2025.
- Code de la route : `node scripts/legi.mjs` (base consolidée 2026-11-26). Pour chaque question citant un article, la `source.date` et l’identifiant LEGIARTI ont été comparés automatiquement à la base : 23 articles, 0 écart.
- Panneaux créés par l’arrêté du 6/11/2026 (C118, C119, M4aa, SR54, SR55) : aucun n’est utilisé dans ce cours ; rien à supprimer.
- `source.verified` = 2026-12-17 : vérifié par moi pour les 138 questions.

## Défauts principaux

1. 7.9 (M12) : fait périmé, la copie 2021 ne reflétait pas l’arrêté du 15/03/2024 (EDPM et cyclomobiles légers).
2. 8.11 / keyPoint L8 : « exclusivement aux cyclistes » périmé pour la même raison.
3. 6.8 : D21 présenté comme « panneau de position » alors que le type D20 regroupe D21a/D21b.
4. Médias : alt de C12 faux, AB3b sans panonceau, 9.10 (marquage) illustré par un panneau.

## Panneaux sans SVG restants

B56, M12, C26a (les autres des 15 en cours de dessin existent désormais).

À noter pour l’agent des scènes : aucune spec `docs/scenes/signalisation*.json` modifiée.

## Tableau

| id | verdict | problème | correction | preuve |
|---|---|---|---|---|
| signalisation.0.1 | OK | — | — | Arrêté du 24 novembre 1967, article 3 (2021-05-31) |
| signalisation.0.2 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.0.3 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.0.4 | CORRIGÉ | Énoncé vrai « en règle générale » mais B52/B54 (carrés bleus à pictogrammes blancs) sont des prescriptions zonales : risque de généralisation fausse | Explication complétée avec l’exception B52/B54 | Arrêté 1967 art. 4 E (B52, B54 carrés bleus) vs art. 5 (type C) |
| signalisation.0.5 | OK | — | — | Arrêté du 24 novembre 1967, article 3-1 (2021-05-31) |
| signalisation.0.6 | OK | — | — | Arrêté du 24 novembre 1967, article 3-1 (2021-05-31) |
| signalisation.0.7 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.0.8 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.0.9 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.0.10 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.1.1 | OK | — | — | Code de la route R415-11 (2018-09-18) |
| signalisation.1.2 | OK | — | — | Arrêté du 24 novembre 1967, article 3 (2021-05-31) |
| signalisation.1.3 | OK | — | — | Arrêté du 24 novembre 1967, article 3 (2021-05-31) |
| signalisation.1.4 | OK | — | — | Arrêté du 24 novembre 1967, article 3 (2021-05-31) |
| signalisation.1.5 | OK | — | — | Arrêté du 24 novembre 1967, article 3 (2021-05-31) |
| signalisation.1.6 | OK | Remarque non corrigée : SVG A8 = face de train ressemblant à A9b (le panneau officiel montre une locomotive à vapeur de profil) | — | Arrêté du 24 novembre 1967, article 3 (2021-05-31) |
| signalisation.1.7 | OK | — | — | Arrêté du 24 novembre 1967, article 3 (2021-05-31) |
| signalisation.1.8 | OK | — | — | Arrêté du 24 novembre 1967, article 3 (2021-05-31) |
| signalisation.1.9 | OK | — | — | Arrêté du 24 novembre 1967, article 3 (2021-05-31) |
| signalisation.1.10 | OK | — | — | Arrêté du 24 novembre 1967, article 3 (2021-05-31) |
| signalisation.1.11 | OK | — | — | Arrêté du 24 novembre 1967, article 3 (2021-05-31) |
| signalisation.2.1 | OK | — | — | Code de la route R415-6 (2001-03-25) |
| signalisation.2.2 | OK | — | — | Code de la route R415-7 (2001-03-25) |
| signalisation.2.3 | OK | — | — | Code de la route R415-6 (2001-03-25) |
| signalisation.2.4 | OK | — | — | Arrêté du 24 novembre 1967, article 3-1 (2021-05-31) |
| signalisation.2.5 | OK | — | — | Arrêté du 24 novembre 1967, article 3-1 (2021-05-31) |
| signalisation.2.6 | OK | — | — | Arrêté du 24 novembre 1967, article 3-1 (2021-05-31) |
| signalisation.2.7 | OK | — | — | Code de la route R415-10 (2001-03-25) |
| signalisation.2.8 | OK | — | — | Code de la route R415-10 (2001-03-25) |
| signalisation.2.9 | OK | — | — | Arrêté du 24 novembre 1967, article 2-1 (2021-05-31) |
| signalisation.2.10 | CORRIGÉ (media) | SVG AB3b = simple triangle AB3a, sans panonceau M1 ; l’alt décrivait un panonceau « surmontant » (faux : il est dessous) | Alt réécrit honnêtement ; défaut SVG signalé (public/signs/AB3b.svg, scripts/gen-signs.mjs) | Arrêté 1967 art. 3-1 : AB3b = AB3a + M1 ; art. 2-1 : panonceaux placés en dessous |
| signalisation.2.11 | OK | — | — | Code de la route R411-25 (2001-03-25) |
| signalisation.2.12 | OK | — | — | Arrêté du 24 novembre 1967, article 8 (2021-05-31) |
| signalisation.3.1 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.3.2 | OK | — | — | Code de la route R412-28 (2001-03-25) |
| signalisation.3.3 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.3.4 | OK | — | — | Code de la route R110-2 (2022-04-24) |
| signalisation.3.5 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.3.6 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.3.7 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.3.8 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.3.9 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.3.10 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.3.11 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.3.12 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.3.13 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.4.1 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.4.2 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.4.3 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.4.4 | CORRIGÉ | Explication « réservé aux cycles à deux ou trois roues » incomplète depuis R110-2 (2022) et arrêté 15/03/2024 | Précision EDPM / cyclomobiles légers ajoutée | R110-2 (bande/piste cyclable) ; arrêté 15/03/2024 art. 3 |
| signalisation.4.5 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.4.6 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.4.7 | OK | — | — | Arrêté du 24 novembre 1967, article 5 (2021-05-31) |
| signalisation.4.8 | OK | Remarque : SVG B26 ressemble à une barre de navire ; texte exact | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.4.9 | OK | — | — | Code de la route R417-11 (2023-07-07) |
| signalisation.4.10 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.4.11 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.4.12 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.5.1 | CORRIGÉ (media) | Alt de C12 : « flèche verticale pointant vers le haut » alors que le SVG montre une flèche horizontale vers la droite (et un rectangle, alors que l’arrêté dit type C carré) | Alt aligné sur l’image ; écart de forme signalé | Arrêté 1967 art. 5 (C12 ; type C carré sauf C3, C14, C25, C117) |
| signalisation.5.2 | OK | — | — | Arrêté du 24 novembre 1967, article 5 (2021-05-31) |
| signalisation.5.3 | OK | — | — | Code de la route R415-11 (2018-09-18) |
| signalisation.5.4 | OK | — | — | Code de la route R415-11 (2018-09-18) |
| signalisation.5.5 | OK | — | — | Code de la route R110-2 (2022-04-24) |
| signalisation.5.6 | OK | — | — | Code de la route R110-2 (2022-04-24) |
| signalisation.5.7 | OK | — | — | Code de la route R110-2 (2022-04-24) |
| signalisation.5.8 | OK | — | — | Code de la route R110-2 (2022-04-24) |
| signalisation.5.9 | OK | — | — | Code de la route R110-2 (2022-04-24) |
| signalisation.5.10 | OK | B56 sans SVG ; depuis l’arrêté 13/06/2022 B56+M11d peut signaler une ZFE-m (réponse inchangée) | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.5.11 | OK | — | — | Arrêté du 24 novembre 1967, article 5 (2021-05-31) |
| signalisation.6.1 | OK | — | — | Arrêté du 24 novembre 1967, article 5-8 (2021-05-31) |
| signalisation.6.2 | OK | — | — | Code de la route R413-3 (2014-01-05) |
| signalisation.6.3 | OK | — | — | Arrêté du 24 novembre 1967, article 5-2 (2021-05-31) |
| signalisation.6.4 | OK | — | — | Arrêté du 24 novembre 1967, article 5-2 (2021-05-31) |
| signalisation.6.5 | OK | — | — | Arrêté du 24 novembre 1967, article 6-1 (2021-05-31) |
| signalisation.6.6 | OK | — | — | Arrêté du 24 novembre 1967, article 6-1 (2021-05-31) |
| signalisation.6.7 | OK | — | — | Arrêté du 24 novembre 1967, article 6-1 (2021-05-31) |
| signalisation.6.8 | CORRIGÉ | Énoncé « panneau de position D21 » / explication « D20 » incohérents : D20 est le type, D21a/D21b les panneaux | Prompt, explication et keyPoint L6 réécrits (type D20 : D21a, D21b) | Arrêté 1967 art. 5-3 A |
| signalisation.6.9 | OK | — | — | Arrêté du 24 novembre 1967, article 5-4 (2021-05-31) |
| signalisation.7.1 | OK | — | — | Arrêté du 24 novembre 1967, article 2-1 (2021-05-31) |
| signalisation.7.2 | OK | — | — | Arrêté du 24 novembre 1967, article 2-1 (2021-05-31) |
| signalisation.7.3 | OK | — | — | Arrêté du 24 novembre 1967, article 2-1 (2021-05-31) |
| signalisation.7.4 | OK | — | — | Arrêté du 24 novembre 1967, article 3-1 (2021-05-31) |
| signalisation.7.5 | OK | — | — | Arrêté du 24 novembre 1967, article 2-1 (2021-05-31) |
| signalisation.7.6 | OK | — | — | Arrêté du 24 novembre 1967, article 3 (2021-05-31) |
| signalisation.7.7 | OK | — | — | Arrêté du 24 novembre 1967, article 2-1 (2021-05-31) |
| signalisation.7.8 | OK | — | — | Arrêté du 24 novembre 1967, article 2-1 (2021-05-31) |
| signalisation.7.9 | CORRIGÉ (GRAVE) | « Il concerne exclusivement les cyclistes » donné faux/vrai selon version 2021 : depuis l’arrêté du 15/03/2024, M12 vaut aussi pour EDPM et cyclomobiles légers (la copie 2021 était périmée) | Choix 1 reformulé (cyclistes + EDPM + cyclomobiles légers) -> réponses [0,1,3] inchangées en indices ; source remplacée par le JO 23/03/2024 (date 2024-03-23) ; keyPoint L7 mis à jour | JO 23/03/2024 texte 8, art. 2 (alinéas 97-98 de l’art. 2-1) |
| signalisation.7.10 | OK | — | — | Arrêté du 24 novembre 1967, article 2-1 (2021-05-31) |
| signalisation.7.11 | OK | — | — | Arrêté du 24 novembre 1967, article 2-1 (2021-05-31) |
| signalisation.8.1 | OK | — | — | Code de la route R412-30 (2019-12-11) |
| signalisation.8.2 | OK | — | — | Code de la route R412-30 (2019-12-11) |
| signalisation.8.3 | OK | — | — | Code de la route R412-31 (2001-03-25) |
| signalisation.8.4 | OK | — | — | Code de la route R412-30 (2019-12-11) |
| signalisation.8.5 | OK | — | — | Code de la route R412-33 (2017-01-08) |
| signalisation.8.6 | OK | — | — | Code de la route R415-11 (2018-09-18) |
| signalisation.8.7 | OK | — | — | Code de la route R412-32 (2001-03-25) |
| signalisation.8.8 | OK | — | — | Code de la route R412-32 (2001-03-25) |
| signalisation.8.9 | OK | — | — | Arrêté du 24 novembre 1967, article 7 (2021-05-31) |
| signalisation.8.10 | OK | — | — | Arrêté du 24 novembre 1967, article 7 (2021-05-31) |
| signalisation.8.11 | CORRIGÉ | « destinée exclusivement aux cyclistes » devenu inexact (art. 7 modifié par arrêté 15/03/2024 art. 9 : pictogramme cycle vaut aussi EDPM/cyclomobiles légers) | Choix 0 reformulé : « signalisation distincte (R415-15) qui ne s’adresse pas aux automobilistes » ; keyPoint L8 corrigé | Arrêté 1967 art. 7 5 i ; arrêté 15/03/2024 art. 9 |
| signalisation.8.12 | OK | — | — | Code de la route R412-38 (2015-07-04) |
| signalisation.8.13 | OK | — | — | Arrêté du 24 novembre 1967, article 7 (2021-05-31) |
| signalisation.8.14 | OK | — | — | Arrêté du 24 novembre 1967, article 7 (2021-05-31) |
| signalisation.9.1 | OK | — | — | Code de la route R412-19 (2022-01-15) |
| signalisation.9.2 | OK | — | — | Code de la route R412-19 (2022-01-15) |
| signalisation.9.3 | OK | — | — | Code de la route R412-20 (2001-03-25) |
| signalisation.9.4 | OK | — | — | Code de la route R412-19 (2022-01-15) |
| signalisation.9.5 | OK | — | — | Code de la route R414-4 (2003-06-22) |
| signalisation.9.6 | OK | — | — | Code de la route R415-6 (2001-03-25) |
| signalisation.9.7 | OK | — | — | Arrêté du 24 novembre 1967, article 8 (2021-05-31) |
| signalisation.9.8 | OK | — | — | Arrêté du 24 novembre 1967, article 8 (2021-05-31) |
| signalisation.9.9 | OK | — | — | Arrêté du 24 novembre 1967, article 8 (2021-05-31) |
| signalisation.9.10 | CORRIGÉ (media) | Question sur le marquage au sol en damiers illustrée par un panneau C26a (sujet différent, trompeur) | Prompt rattache l’image : le panneau C26a annonce la voie de détresse dont le début est marqué par des damiers | Arrêté 1967 art. 8 (damiers) ; art. 5 (C26a) |
| signalisation.9.11 | OK | — | — | Arrêté du 24 novembre 1967, article 8 (2021-05-31) |
| signalisation.9.12 | OK | — | — | Code de la route R415-2 (2022-01-15) |
| signalisation.9.13 | OK | — | — | Arrêté du 24 novembre 1967, article 8 (2021-05-31) |
| signalisation.10.1 | OK | — | — | Code de la route R411-28 (2001-03-25) |
| signalisation.10.2 | OK | — | — | Code de la route R411-28 (2001-03-25) |
| signalisation.10.3 | OK | — | — | Code de la route R411-28 (2001-03-25) |
| signalisation.10.4 | OK | — | — | Arrêté du 24 novembre 1967, article 7-1 (2021-05-31) |
| signalisation.10.5 | OK | — | — | Code de la route R415-12 (2001-03-25) |
| signalisation.10.6 | OK | — | — | Code de la route R415-12 (2001-03-25) |
| signalisation.10.7 | OK | — | — | Code de la route R432-1 (2001-03-25) |
| signalisation.10.8 | OK | — | — | Code de la route R415-12 (2001-03-25) |
| signalisation.10.9 | OK | — | — | Code de la route R411-25 (2001-03-25) |
| signalisation.10.10 | OK | — | — | Code de la route R412-38 (2015-07-04) |
| signalisation.11.1 | OK | — | — | Arrêté du 24 novembre 1967, article 5 (2021-05-31) |
| signalisation.11.2 | OK | — | — | Arrêté du 24 novembre 1967, article 4 (2021-05-31) |
| signalisation.11.3 | OK | — | — | Code de la route R413-2 (2020-08-15) |
| signalisation.11.4 | OK | — | — | Code de la route R413-2 (2020-08-15) |
| signalisation.11.5 | OK | — | — | Code de la route R413-2 (2020-08-15) |
| signalisation.11.6 | OK | — | — | Code de la route R413-2 (2020-08-15) |
| signalisation.11.7 | OK | — | — | Arrêté du 24 novembre 1967, article 3-1 (2021-05-31) |
| signalisation.11.8 | OK | — | — | Code de la route R417-11 (2023-07-07) |
| signalisation.11.9 | OK | — | — | Code de la route R417-11 (2023-07-07) |
| signalisation.11.10 | OK | — | — | Code de la route R415-6 (2001-03-25) |
| signalisation.11.11 | OK | — | — | Code de la route R415-10 (2001-03-25) |
| signalisation.11.12 | OK | — | — | Code de la route R411-25 (2001-03-25) |

Total : 130 OK, 8 corrigées, 0 supprimées.
