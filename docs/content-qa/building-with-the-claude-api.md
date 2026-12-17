# QA contenu : building-with-the-claude-api

Branche feat/cqa-7. 67 leçons, 406 questions (192 QCM, 71 vrai/faux, 67 trou, 41 association, 35 ordre). Validateur OK, audit OK (bonne réponse la plus longue : 24 % ; vrai : 62 % ; positions réparties, max 29 %).

## Sources effectivement lues
- Catalogue du cours : https://academy.claude.com/fr/courses/building-with-the-claude-api (10 sections).
- Leçon « données structurées » : lue en détail (Haiku 4.5, erreur 400 du prefill dès Claude 4.6, prefill ```json + séquence d'arrêt ```).
- Docs plateforme (platform.claude.com/docs) : bonnes pratiques de prompting (migration hors du prefill), paramètres d'échantillonnage (temperature/top_p/top_k non défaut refusés sur modèles récents), extended/adaptive thinking (budget_tokens, effort, signature, display), prompt caching (ordre outils/système/messages, 4 points d'arrêt, TTL 5 min/1 h, tarifs, champs usage, minimum variable selon le modèle), outil éditeur de texte, recherche web, fine-grained tool streaming, embeddings (Voyage), vision, PDF, citations.
- Spécification MCP 2025-06-18 : transports stdio et Streamable HTTP (WebSockets n'est pas un transport standard).

## Non lu / limites
- Les pages de leçons de l'Academy n'ont été vues que sous forme de résumés (hors « données structurées »). Le détail de chaque leçon repose sur le contenu d'origine du JSON.
- Non revérifiés dans la doc : SDK Python MCP (FastMCP, @mcp.tool, @mcp.resource, @mcp.prompt, `mcp dev`, inspecteur), Claude Code CLI (/init, /memory, `claude mcp add --`), conteneur d'exécution de code (sans réseau, container_upload), minimum 1024 tokens du budget manuel. Les questions correspondantes ont été reformulées de façon générale mais restent à confirmer.
- Les chaînes de type d'outils datées (text_editor_20250728, web_search_2025xxxx) dépendent du modèle.

## Corrections principales (par groupe de leçons)
- L0-L9 (bases API, streaming, prefill, température) : prefill signalé comme refusé (400) sur modèles récents ; température fixe sur modèles récents ; plafond max_tokens ; chiffres de coût retirés. Environ 34 questions modifiées.
- L10-L19 (évaluations, prompt engineering) : scores numériques propres à une leçon généralisés (ex. 2.32 vers 3.92 retiré) ; choix de modèles et détails d'exemple remplacés par des principes stables. Environ 33 modifiées.
- L20-L29 (outils, text editor, streaming d'outils) : `tools` requis avec historique d'outils (de mémoire, à reconfirmer) ; `eager_input_streaming` vérifié ; accumulation/parse JSON protégé ; détail InputJsonEvent.snapshot retiré. Environ 36 modifiées.
- L30-L41 (recherche web, RAG, thinking, vision, PDF, citations) : embeddings Voyage (voyage-4 en code), adaptive thinking vs budget_tokens (nouvelle Q38.7), images avant texte (Q39.7), trois façons de fournir un PDF (Q40.7), cited_text non compté en sortie. 47 modifiées, 4 ajoutées.
- L42-L45 (prompt caching, exécution de code) : minimum de tokens généralisé, 4 points d'arrêt et ordre vérifiés, conteneur sans réseau.
- L46-L55 (MCP) : CORRECTION DE FOND en L47 : WebSockets retiré, transports = stdio, Streamable HTTP, personnalisé ; Q53.6 mal formée remplacée.
- L56-L66 (Claude Code, workflows, agents) : exemples propres à la leçon généralisés ; patterns (chaînage, routage, parallélisation, évaluateur-optimiseur) conformes aux concepts « Building effective agents ».

## Statut global (approximatif, par question)
- Corrigées (FIXED) : environ 230 questions (réécriture des distracteurs et/ou des faits).
- Supprimées-remplacées : environ 25.
- Ajoutées : 4 (L38 à L41, 7e question).
- Vérifiées sans modification de fond : le reste, sur la base du contenu d'origine et des sources ci-dessus.

## Équilibrage
- Distracteurs réécrits à longueur voisine ; bonne réponse parfois la plus courte ; positions rééquilibrées par tirage équilibré.
- Registre passé au vouvoiement/impersonnel ; résumés tous <= 240 caractères.

## Doutes restants
Voir « Non lu / limites ». Détail par leçon non tracé question par question : les compteurs par leçon ne sont pas fournis, seulement ces totaux par groupe.
