# Audit d'exactitude : precautions-quittant-vehicule (2026-12-17)

Méthode : chaque article relu via `node scripts/legi.mjs` (base consolidée 2026-11-26), sante.fr et l'arrêté du 24/11/1967 (PDF, texte extrait, « version en vigueur au 31 mai 2021 ») relus. 47 questions auditées, 2 ajoutées.

## Constats
- Aucune erreur de fait sur les articles du Code (classes de contravention, points, 5 m, 7 jours, gilet/triangle, définitions R110-2 : tous conformes).
- 3.5 : l'énoncé généralisait R421-7 (article propre aux autoroutes) à toutes les routes (« arrêt interdit sur chaussées et accotements »), faux hors autoroute. Corrigé.
- 4.5 : les classes de contravention figuraient dans les items à classer (réponse donnée dans l'énoncé). Retirées.
- 0.7, 0.8, 4.8 : source sante.fr sans `ref`. Ajouté (le texte attribue l'information à la Prévention Routière). Date 2026-08-03 = date de publication affichée : correcte.
- Limite : 2.10, 4.4, 4.5, 4.9 citent plusieurs articles mais le schéma n'accepte qu'une URL/date ; l'URL pointe un seul des articles (les dates des autres : R417-12 2001-03-25, R417-9 2003-04-01, R414-4 2003-06-22, R412-12 2025-06-03). Laissé tel quel, ref complet.
- 1.7 / 1.8 : PDF préfectoral de l'arrêté de 1967 en version 31/05/2021 ; contenu B6a1 « Stationnement interdit » et B6d « Arrêt et stationnement interdits » confirmé dans le texte. Date 2021-05-31 honnête.

| id | verdict | problème | correction | preuve |
|---|---|---|---|---|
| 0.1 | OK | - | - | R417-7, R417-8 |
| 0.2 | OK | - | - | R417-8 |
| 0.3 | OK | - | - | R417-7 |
| 0.4 | OK | - | - | R417-7 : 1re classe, pas de points |
| 0.5 | OK | - | - | R417-7 |
| 0.6 | OK | - | - | R417-7 « tout occupant » |
| 0.7 | CORRIGÉ | ref absente | ref sante.fr ajoutée | page sante.fr, 45 °C, 15-20 °C, 10 °C/10 min |
| 0.8 | CORRIGÉ | ref absente | ref ajoutée | sante.fr « jamais laisser un enfant seul » |
| 1.1 | OK | - | - | R110-2 |
| 1.2 | OK | - | - | R110-2 |
| 1.3 | OK | - | - | R110-2 |
| 1.4 | OK | - | - | R417-1 I 2° |
| 1.5 | OK | - | - | R417-4 |
| 1.6 | OK | - | - | R417-1 I 3° |
| 1.7 | OK | source = PDF préfecture daté 2021 | - | arrêté 1967 art. 4 : B6a1 |
| 1.8 | OK | idem | - | arrêté 1967 : B6d |
| 1.9 | OK | - | - | R417-2 |
| 1.10 | OK | - | - | R417-12 |
| 2.1 | OK | - | - | R417-9 |
| 2.2 | OK | - | - | R417-9 (4e, 3 points, fourrière, 3 ans) |
| 2.3 | OK | - | - | R417-10 III 2°, IV |
| 2.4 | OK | - | - | R417-11 I 3°, 5°, 8° d ; R417-10 III 1° |
| 2.5 | OK | - | - | R417-11 I 8° a |
| 2.6 | OK | - | - | R417-10 II 1° |
| 2.7 | OK | - | - | R417-11 I 8° c |
| 2.8 | OK | - | - | R417-10 II 2°, III 1° et 3° |
| 2.9 | OK | - | - | R417-10 V |
| 2.10 | OK | source multi-articles (une URL) | - | R417-9/10/11/12 |
| 3.1 | OK | - | - | R416-19 II |
| 3.2 | OK | - | - | R416-19 II |
| 3.3 | OK | - | - | R416-19 I |
| 3.4 | OK | - | - | R416-19 V |
| 3.5 | CORRIGÉ | règle d'autoroute présentée comme générale | « Sur autoroute, » ajouté | R421-7 (texte : « autoroutes », « dégagement de l'autoroute ») |
| 3.6 | OK | - | - | R421-7 |
| 3.7 | OK | - | - | R416-19 III |
| 3.8 | OK | - | - | R416-19 II |
| 3.9 | OK | - | - | R416-19 I |
| 4.1 | OK | - | - | R417-8 |
| 4.2 | OK | - | - | R417-11 I 8° a, II, III |
| 4.3 | OK | - | - | R417-11 I 8° c |
| 4.4 | OK | source multi-articles | - | R417-5 (2e), R417-7, R417-11 5°, R417-12 |
| 4.5 | CORRIGÉ | réponse donnée dans les items | classes retirées des items | R417-7 / R417-10 / R417-11 |
| 4.6 | OK | - | - | R110-2 |
| 4.7 | OK | - | - | R417-4 I |
| 4.8 | CORRIGÉ | ref absente | ref ajoutée | sante.fr |
| 4.9 | OK | source multi-articles | - | R417-9 VII, R414-4 VII, R412-12 VII (3 points) ; R417-7 sans points |
| 4.10 | OK | - | - | R417-10 III 5°, 6° ; R417-11 |
| 0.9 | AJOUTÉ | - | vérifier frein à main serré | MAIF, màj 2025-08-12 |
| 0.10 | AJOUTÉ | - | frein à main systématique | MAIF |

Aucune suppression ; aucune scène modifiée.

## Bonus couverture
- Frein à main : source institutionnelle lisible trouvée (MAIF, guide « Frein à main qui lâche », mis à jour 2025-08-12) : 2 questions ajoutées en leçon 0, explicitement marquées « conseil de prévention, pas règle du Code ».
- Vitesse engagée, roues braquées en pente, ouverture hollandaise, clés/moteur : aucune source officielle ou institutionnelle lisible trouvée (seulement auto-écoles, Ornikar, L'Automobiliste, sources québécoises ; la page MAIF ne traite ni vitesse ni roues ; interieur.gouv.fr renvoie 403). Non ajoutés. Le Code ne contient aucun article imposant ces gestes (seul R417-8 général).
