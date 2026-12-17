# Audit d'exactitude : reglementation-generale (2026-12-17)

Méthode : chaque question relue contre le texte consolidé (`scripts/legi.mjs`, base au 2026-11-26) ou la page officielle (service-public F19459, F33354, F12096, F2683 ; justice.fr). Toutes les URL Légifrance et toutes les `source.date` ont été recoupées automatiquement avec l'id LEGIARTI et la date d'entrée en vigueur de la base : aucun écart. Dates service-public = date « Vérifié le » de la page.

Bilan : 73 questions, 71 OK, 2 CORRIGÉES, 0 SUPPRIMÉE (aucune référence media touchée). Validation : `validate-content --only reglementation-generale` sans erreur.

Points de vigilance (non modifiés) : 1.6 et 1.1 citent plusieurs articles alors que l'URL n'ouvre que le premier (R313-3 ; R416-1) ; le seuil légal de 1,6 mm (6.5) vient d'un arrêté (2019) non relu directement.

| id | verdict | problème | correction | preuve |
|---|---|---|---|---|
| reglementation-generale.0.1 | OK | - | - | F19459 : « il n'est pas obligatoire d'avoir un éthylotest » |
| reglementation-generale.0.2 | OK | - | - | R233-1 8°/9° triangle, gilet ; F19459 |
| reglementation-generale.0.3 | OK | - | - | R416-19 II : « disposer de ce gilet à portée de main » |
| reglementation-generale.0.4 | OK | - | - | F19459 : triangle à 30 m au moins + feux de détresse |
| reglementation-generale.0.5 | OK | - | - | R416-19 I/II ; F19459 |
| reglementation-generale.0.6 | OK | - | - | F19459 : triangle homologué, pas obligé si vie en danger ; R416-19 II gilet avant de quitter |
| reglementation-generale.0.7 | OK | - | - | R416-19 I/II |
| reglementation-generale.0.8 | OK | - | - | R416-19 V : alinéa 1 du II (revêtir) = 4e classe, alinéa 2 (disposer) = 1re ; R233-1 III 1re classe ; F19459 135 €/750 €. L'option « gilet non enfilé = 1re classe » est bien fausse |
| reglementation-generale.1.1 | OK | - | - | R416-1, R416-3, R313-33 |
| reglementation-generale.1.2 | OK | - | - | R413-15 I-IV : 5e classe, saisie, suspension 3 ans, confiscation, 6 points |
| reglementation-generale.1.3 | OK | - | - | R316-3 : « d'au moins 70 % » |
| reglementation-generale.1.4 | OK | - | - | R317-23 al.2 : réemploi interdit |
| reglementation-generale.1.5 | OK | - | - | R317-8 I, III ; R313-12 I (20 m) |
| reglementation-generale.1.6 | OK | - | - | R313-3 30 m ; R313-2 100 m ; R313-4 150 m ; R313-12 20 m |
| reglementation-generale.1.7 | OK | - | - | F19459 liste des feux, brouillard AR après 01/10/1990 |
| reglementation-generale.1.8 | OK | - | - | F19459 : 1 essuie-glace + lave-glace, 68 € |
| reglementation-generale.1.9 | OK | - | - | R416-18 al.2 |
| reglementation-generale.2.1 | OK | - | - | R323-22 I 1°-2° ; F33354 |
| reglementation-generale.2.2 | OK | - | - | R323-1 : « à l'initiative du propriétaire » |
| reglementation-generale.2.3 | CORRIGÉ | Énoncé trop général : l'interdiction de circuler « dès le lendemain » est liée au classement « stop drive » (F33354, depuis 2026-01-01) ; le distracteur « le jour même à minuit » était quasi équivalent à la bonne réponse (ambiguïté). | Énoncé restreint aux véhicules « stop drive » ; distracteur remplacé par « 15 jours après le contrôle ». | F33354 : « si le véhicule est classé stop drive et que la défaillance critique n'a pas été réparée, il ne peut plus circuler dès le lendemain du contrôle » |
| reglementation-generale.2.4 | OK | - | - | F33354 |
| reglementation-generale.2.5 | OK | - | - | F33354 : 750 € max, 135 € forfaitaire |
| reglementation-generale.2.6 | OK | - | - | R323-22 I 3°-4° ; R323-1 |
| reglementation-generale.2.7 | OK | - | - | R323-1 : 4e classe, immobilisation, fourrière |
| reglementation-generale.2.8 | OK | - | - | R323-22 |
| reglementation-generale.2.9 | OK | - | - | F33354 |
| reglementation-generale.3.1 | OK | - | - | F12096 |
| reglementation-generale.3.2 | OK | - | - | F12096 : B si ≤750 kg ou ensemble ≤3500 |
| reglementation-generale.3.3 | OK | - | - | F12096 : 96 entre 3500 et 4250 |
| reglementation-generale.3.4 | OK | - | - | F12096 : >4250 = BE |
| reglementation-generale.3.5 | OK | - | - | F12096 : PTAC |
| reglementation-generale.3.6 | OK | - | - | F12096 |
| reglementation-generale.3.7 | OK | - | - | F12096 : 7 heures |
| reglementation-generale.3.8 | OK | - | - | F12096 |
| reglementation-generale.3.9 | OK | - | - | R317-8 II ; R233-1 I 2° (500 kg) |
| reglementation-generale.4.1 | OK | - | - | L324-2 IV : 500/400/1000 € ; justice.fr +50 % FGAO |
| reglementation-generale.4.2 | OK | - | - | L324-2 I : 3 750 € |
| reglementation-generale.4.3 | OK | - | - | L324-2 II 1°-7° |
| reglementation-generale.4.4 | OK | - | - | F2683 |
| reglementation-generale.4.5 | OK | - | - | F2683 : 5 jours ouvrés |
| reglementation-generale.4.6 | OK | - | - | F2683 conditions e-constat |
| reglementation-generale.4.7 | OK | - | - | R322-4 I : quinze jours |
| reglementation-generale.4.8 | OK | - | - | R322-4 I, V |
| reglementation-generale.4.9 | OK | - | - | R322-5 I : un mois |
| reglementation-generale.4.10 | OK | - | - | R322-7 I, VIII |
| reglementation-generale.5.1 | OK | - | - | R417-12 |
| reglementation-generale.5.2 | OK | - | - | R417-11 I 3°,5°,8°a ; R417-10 III |
| reglementation-generale.5.3 | OK | - | - | justice.fr (maj 20/05/2025) 35/135/135+3 pts ; R417-9, 10, 11 |
| reglementation-generale.5.4 | OK | - | - | R417-9 al.2 |
| reglementation-generale.5.5 | OK | - | - | R417-11 I 8° c : cinq mètres |
| reglementation-generale.5.6 | OK | - | - | R312-20 : 2,55 m |
| reglementation-generale.5.7 | OK | - | - | R312-21 : 3 m |
| reglementation-generale.5.8 | OK | - | - | R312-21, 22 |
| reglementation-generale.5.9 | OK | - | - | R417-11 III |
| reglementation-generale.6.1 | OK | - | - | R412-2 II-III |
| reglementation-generale.6.2 | OK | - | - | R412-3 I 1°-3° |
| reglementation-generale.6.3 | OK | - | - | R412-2 I al.2 |
| reglementation-generale.6.4 | OK | - | - | R412-1 II 4°, III, IV |
| reglementation-generale.6.5 | CORRIGÉ | Fausse date par défaut (2022-05-01) ; R314-1 (en vigueur 2020-08-26) ne contient PAS le seuil de 1,6 mm (renvoie à un arrêté) : ref trompeuse. | date = 2022-03-24 (métadonnées du PDF Sécurité routière) ; ref = checklist Sécurité routière (1,6 mm) + R314-1 (toile apparente seulement). Source secondaire : seuil de l'arrêté du 18/07/2019 non relu directement (Légifrance bloqué). | Checklist PDF : « la profondeur des rainures doit être supérieure à 1,6 mm » ; R314-1 : « Aucune toile ne doit apparaître » |
| reglementation-generale.6.6 | OK | - | - | D314-8 IV |
| reglementation-generale.6.7 | OK | - | - | D314-8 II 1° |
| reglementation-generale.6.8 | OK | - | - | R314-3 : « n'est autorisé que sur les routes enneigées » |
| reglementation-generale.6.9 | OK | - | - | D314-8 V |
| reglementation-generale.7.1 | OK | - | - | R416-19 I |
| reglementation-generale.7.2 | OK | - | - | R233-1 I 1°,2°,8°,9° |
| reglementation-generale.7.3 | OK | - | - | R417-10 III ; R417-11 I 8° d (bouche d'incendie très gênant) |
| reglementation-generale.7.4 | OK | - | - | F12096 : 3400 ≤ 3500 |
| reglementation-generale.7.5 | OK | - | - | R412-2 II |
| reglementation-generale.7.6 | OK | - | - | R416-2, R416-3 |
| reglementation-generale.7.7 | OK | - | - | R417-7 |
| reglementation-generale.7.8 | OK | - | - | R322-4, R322-5, F2683, F33354 |
| reglementation-generale.7.9 | OK | - | - | R412-8 |
| reglementation-generale.7.10 | OK | - | - | R413-15 IV, R412-1 IV, R417-9 |
