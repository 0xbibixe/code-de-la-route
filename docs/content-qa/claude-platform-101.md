# QA contenu : claude-platform-101

Cours : https://academy.claude.com/fr/courses/claude-platform-101

## Bilan
- Questions : 78
- VERIFIED : 74 / FIXED : 3 / REMOVED (remplacées par une question vérifiée) : 1
- partial : false (toutes les leçons couvertes par du texte réel)

## Sources lues, par leçon
- Leçon 1 : https://academy.claude.com/fr/courses/claude-platform-101/what-is-the-claude-platform
- Leçon 2 : https://academy.claude.com/fr/courses/claude-platform-101/your-first-api-call
- Leçon 3 : https://academy.claude.com/fr/courses/claude-platform-101/choosing-the-right-model
- Leçon 4 : https://academy.claude.com/fr/courses/claude-platform-101/the-agent-loop-explained
- Leçon 5 : https://academy.claude.com/fr/courses/claude-platform-101/what-is-tool-use
- Leçon 6 : https://academy.claude.com/fr/courses/claude-platform-101/what-is-thinking
- Leçon 7 : https://academy.claude.com/fr/courses/claude-platform-101/built-in-tools
- Leçon 8 : https://academy.claude.com/fr/courses/claude-platform-101/skills
- Leçon 9 : https://academy.claude.com/fr/courses/claude-platform-101/mcp
- Leçon 10 : https://academy.claude.com/fr/courses/claude-platform-101/context-management
- Leçon 11 : https://academy.claude.com/fr/courses/claude-platform-101/what-are-managed-agents
- Leçon 12 : https://academy.claude.com/fr/courses/claude-platform-101/building-your-first-managed-agent
- Leçon 13 : https://academy.claude.com/fr/courses/claude-platform-101/building-with-claude-code

## Sources complémentaires
- https://platform.claude.com/docs/en/build-with-claude/effort (effort dans output_config.effort ; niveaux low/medium/high/xhigh/max)
- https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons (valeurs de stop_reason : end_turn, max_tokens, stop_sequence, tool_use, pause_turn, refusal, model_context_window_exceeded)
- https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls (tool_result, is_error)

## Corrections et remplacements
- CORRIGÉ : leçon 6, « niveau par défaut high » généralisé en « le niveau par défaut dépend du modèle » (la doc indique high sur la plupart des modèles mais medium sur certains) ; explication de l'ordre des niveaux et keyPoints mis à jour.
- CORRIGÉ : leçon 6, vrai/faux sur la réflexion sans mot absolu (« toujours »).
- CORRIGÉ : leçon 7, explication de l'outil bash (schéma publié par Anthropic et intégré à Claude, exécution chez vous).
- REMPLACÉ : leçon 3, vrai/faux « règle du modèle le moins cher » devenu un énoncé faux vérifié (on part du plus léger, pas du plus puissant) pour équilibrer vrai/faux.
- `effort` dans `output_config` : confirmé par la leçon 6 et par la doc Effort.

## Doutes restants
- Les identifiants de modèle cités dans les explications (claude-haiku-4-5 pour l'exemple de brouillon) viennent de la leçon ; aucun nom de version récente n'est utilisé comme réponse.
- Le tool runner est décrit comme bêta par la leçon ; ce statut peut changer.

## Méthode et limites
- Les pages de leçon Academy (FR) ont été lues via WebFetch, qui renvoie un résumé détaillé et non le texte verbatim ; la version /en/ des pages a renvoyé un contenu vide (seul le titre « Claude Academy »), donc seule la version FR a servi de source.
- Les pages docs.claude.com redirigent vers platform.claude.com (302) ; les pages platform.claude.com ont été lues directement.
- Ré-équilibrage : bonnes réponses réparties sur les 4 positions (aucune > 40 %), longueur des choix rapprochée (bonne réponse la plus longue dans 23-36 % des QCM), vrai/faux autour de 50 %, aucun « toutes/aucune de ces réponses », mots absolus retirés des distracteurs.
