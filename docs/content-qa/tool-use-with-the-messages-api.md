# QA contenu : tool-use-with-the-messages-api

Cours : https://academy.claude.com/fr/courses/tool-use-with-the-messages-api

## Bilan
- Questions : 54
- VERIFIED : 49 / FIXED : 2 / REMOVED (remplacées par une question vérifiée) : 3
- partial : false (toutes les leçons couvertes par du texte réel)

## Sources lues, par leçon
- Leçon 1 : https://academy.claude.com/fr/courses/tool-use-with-the-messages-api/creating-tools-that-claude-picks
- Leçon 2 : https://academy.claude.com/fr/courses/tool-use-with-the-messages-api/strict-tool-use
- Leçon 3 : https://academy.claude.com/fr/courses/tool-use-with-the-messages-api/parallel-tool-calling
- Leçon 4 : https://academy.claude.com/fr/courses/tool-use-with-the-messages-api/streaming-tool-calls
- Leçon 5 : https://academy.claude.com/fr/courses/tool-use-with-the-messages-api/code-execution
- Leçon 6 : https://academy.claude.com/fr/courses/tool-use-with-the-messages-api/web-search
- Leçon 7 : https://academy.claude.com/fr/courses/tool-use-with-the-messages-api/computer-use
- Leçon 8 : https://academy.claude.com/fr/courses/tool-use-with-the-messages-api/cut-the-cost-of-tool-heavy-workflows
- Leçon 9 : https://academy.claude.com/fr/courses/tool-use-with-the-messages-api/next-steps

## Sources complémentaires
- https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls (tool_result obligatoire pour chaque tool_use, erreur « tool_use ids were found without tool_result », is_error)
- https://platform.claude.com/docs/en/build-with-claude/streaming (partial_json à accumuler, parsing une fois content_block_stop reçu)
- https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons (tool_use, pause_turn)

## Corrections et remplacements
- CORRIGÉ : leçon 2, exemple de licence « PE-12345 » retiré (la leçon dit seulement préfixe + cinq chiffres) : la question porte sur l'écart entre schéma et validateur.
- CORRIGÉ : leçon 4, vrai/faux sur le JSON partiel reformulé d'après la doc streaming (le JSON complet se parse après content_block_stop).
- REMPLACÉ : leçon 2 (vrai/faux faux→vrai sur null sans invention), leçon 7 (vrai/faux confirm → vrai/faux sur les captures qui s'accumulent ; la question sur confirm devient un QCM), leçon 7 (QCM outil navigateur remplacé par le QCM confirm).
- Chiffres vérifiés : 14/30 → 26/30 ; 20 outils strict ; 1 124 799 → 28 486 tokens d'entrée ; 606 puis 47 905 tokens ; 2 citations sur 4 correctes.

## Doutes restants
- Les contraintes de la leçon 2 (20 outils strict, 24 paramètres optionnels, 16 anyOf) et les dates « novembre 2026 » sont datées ; elles ne sont pas utilisées comme réponses exactes sauf « plus de 20 outils strict » dans un appariement.
- Le suffixe de date d'outil (code_execution_20260120, web_search_20260209) change selon les versions : la leçon invite à copier la valeur courante.

## Méthode et limites
- Les pages de leçon Academy (FR) ont été lues via WebFetch, qui renvoie un résumé détaillé et non le texte verbatim ; la version /en/ des pages a renvoyé un contenu vide (seul le titre « Claude Academy »), donc seule la version FR a servi de source.
- Les pages docs.claude.com redirigent vers platform.claude.com (302) ; les pages platform.claude.com ont été lues directement.
- Ré-équilibrage : bonnes réponses réparties sur les 4 positions (aucune > 40 %), longueur des choix rapprochée (bonne réponse la plus longue dans 23-36 % des QCM), vrai/faux autour de 50 %, aucun « toutes/aucune de ces réponses », mots absolus retirés des distracteurs.
