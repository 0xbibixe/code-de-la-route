# QA contenu : introduction-to-evals

Cours : https://academy.claude.com/fr/courses/introduction-to-evals

## Bilan
- Questions : 24
- VERIFIED : 21 / FIXED : 0 / REMOVED (remplacées par une question vérifiée) : 3
- partial : false (toutes les leçons couvertes par du texte réel)

## Sources lues, par leçon
- Leçon 1 : https://academy.claude.com/fr/courses/introduction-to-evals/when-to-use-what-model
- Leçon 2 : https://academy.claude.com/fr/courses/introduction-to-evals/build-a-minimum-viable-eval
- Leçon 3 : https://academy.claude.com/fr/courses/introduction-to-evals/iterate-the-prompt-before-you-upgrade-the-model
- Leçon 4 : https://academy.claude.com/fr/courses/introduction-to-evals/evals-in-production

## Corrections et remplacements
- Tous les faits (seuil 90 %, coût par tâche réussie, usage, juge sans réponse attendue, option unknown, 84 % → 100 %, deux exécutions minimum, smoke eval de 10 cas, protection de branche, Batch à moitié prix, custom_id, request_counts, deux écarts types) sont confirmés par les quatre leçons.
- REMPLACÉ : trois vrai/faux (leçons 1, 3, 4) réécrits pour équilibrer vrai/faux ; le vrai/faux sur le Batch est devenu un énoncé faux (le smoke eval reste synchrone).

## Doutes restants
- Les noms de modèles et prix (août 2026) de la leçon 1 ne servent pas de réponses.

## Méthode et limites
- Les pages de leçon Academy (FR) ont été lues via WebFetch, qui renvoie un résumé détaillé et non le texte verbatim ; la version /en/ des pages a renvoyé un contenu vide (seul le titre « Claude Academy »), donc seule la version FR a servi de source.
- Les pages docs.claude.com redirigent vers platform.claude.com (302) ; les pages platform.claude.com ont été lues directement.
- Ré-équilibrage : bonnes réponses réparties sur les 4 positions (aucune > 40 %), longueur des choix rapprochée (bonne réponse la plus longue dans 23-36 % des QCM), vrai/faux autour de 50 %, aucun « toutes/aucune de ces réponses », mots absolus retirés des distracteurs.
