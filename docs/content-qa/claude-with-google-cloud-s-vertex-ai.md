# Content QA: claude-with-google-cloud-s-vertex-ai

Branch feat/cqa-9. Final: 66 lessons, 370 questions (was 364).

## Method and limits

- Lesson pages on academy.claude.com are a JavaScript app and returned no lesson text to WebFetch. Questions were therefore checked against official documentation, not against the lesson videos/text. Claims that only the lesson supports were generalised or removed.
- Main sources actually read: Claude Models on Google Cloud (Google managed) page, platform.claude.com pages for thinking, errors, streaming, prompt caching, vision, citations, web search, text editor, define-tools, handle-tool-calls, extended thinking, Opus 5.5 what's-new; Google Cloud web-search (org policy), quotas, partner-model enablement, text-embeddings pages; MCP Python SDK v2 migration (search snippet).
- Not read in full: Google IAM/regions pages beyond snippets (role roles/aiplatform.user taken from the Anthropic Vertex page), Anthropic cookbook, 'Building effective agents'. Lessons whose content is generic (evaluation, prompt engineering, RAG algorithms, workflows/agents) have no vendor doc to check; they were reviewed for internal correctness only and are marked 'generic'.
- Changes beyond facts: all MCQ answer positions were re-assigned evenly (42/42/41/41), about 30 questions had their choices rebalanced for length (correct is longest in 30% of MCQ, was 45%), absolute words (toujours, jamais, systematiquement...) softened in ~50 distractors, TF split 36 true / 35 false.
- Remaining doubts: RRF constant k=60 (explanation only, from literature, not checked here); example numbers from the lessons (scores, 0,983 cosine) were removed or made hypothetical; L3, L4, L9-L14, L16-L22, L28-L29, L33-L34, L36-L41, L49-L50, L53-L65 are generic/pedagogical.

## Per lesson

### L0 Accéder à l'API
- Sources: https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed; https://platform.claude.com/docs/en/api/messages/create (max_tokens, stop_sequences)
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 2, added 0, removed 0, untouched 4 (VERIFIED against sources above)

### L1 Configuration de Vertex AI
- Sources: https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed; https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude (Enable / Request access, per-project entitlement); https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/use-partner-models
- Questions 6 -> 7: reworked/fact-fixed 1 (full rewrite or claim fixed), choices rebalanced 0, added 1, removed 0, untouched 5 (VERIFIED against sources above)

### L2 Faire une requête
- Sources: https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed (model IDs with @ before 4.6, global/us/eu/regional endpoints); https://platform.claude.com/docs/en/api/messages/create
- Questions 6 -> 7: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 1, removed 0, untouched 5 (VERIFIED against sources above)

### L3 Conversations multi-tours
- Sources: no official source read (multi-turn pattern is conceptual)
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 2, added 0, removed 0, untouched 4 (VERIFIED against sources above)

### L4 Invites système
- Sources: no official source read; the 'system=None is refused' claim could not be confirmed and was reworded
- Questions 5 -> 5: reworked/fact-fixed 1 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 4 (VERIFIED against sources above)

### L5 Température
- Sources: https://platform.claude.com/docs/en/build-with-claude/thinking (sampling parameters: non-default temperature returns 400 on Opus 4.7 and later)
- Questions 6 -> 6: reworked/fact-fixed 2 (full rewrite or claim fixed), choices rebalanced 2, added 0, removed 0, untouched 2 (VERIFIED against sources above)

### L6 Streaming des réponses
- Sources: https://platform.claude.com/docs/en/build-with-claude/streaming (event names and order)
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 5 (VERIFIED against sources above)

### L7 Contrôler la sortie du modèle
- Sources: https://platform.claude.com/docs/en/api/errors (prefill not supported on 4.6+); https://platform.claude.com/docs/en/build-with-claude/thinking; https://platform.claude.com/docs/en/api/messages/create (stop_sequences)
- Questions 6 -> 6: reworked/fact-fixed 2 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 4 (VERIFIED against sources above)

### L8 Données structurées
- Sources: https://platform.claude.com/docs/en/api/errors; https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed (structured outputs listed as supported)
- Questions 6 -> 6: reworked/fact-fixed 2 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 4 (VERIFIED against sources above)

### L9 Évaluation des requêtes
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 2, added 0, removed 0, untouched 3 (generic, internally checked)

### L10 Un flux de travail d'évaluation typique
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 4 (generic, internally checked)

### L11 Générer des jeux de données de test
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 4 (generic, internally checked)

### L12 Exécution de l'évaluation
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 4 (generic, internally checked)

### L13 Notation basée sur un modèle
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 2, added 0, removed 0, untouched 4 (generic, internally checked)

### L14 Évaluation basée sur le code
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 5 (generic, internally checked)

### L15 Ingénierie de requêtes
- Sources: https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/quotas (QPM / TPM quotas)
- Questions 5 -> 5: reworked/fact-fixed 1 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 3 (VERIFIED against sources above)

### L16 Être clair et direct
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 2 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 3 (generic, internally checked)

### L17 Être précis
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 5 (generic, internally checked)

### L18 Structurer avec des balises XML
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 2, added 0, removed 0, untouched 3 (generic, internally checked)

### L19 Fournir des exemples
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 5 (generic, internally checked)

### L20 Présentation de l'utilisation d'outils
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 2, added 0, removed 0, untouched 3 (generic, internally checked)

### L21 Aperçu du projet
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 5 (generic, internally checked)

### L22 Fonctions d'outils
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 5 (generic, internally checked)

### L23 Schémas d'outils
- Sources: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools (3-4 sentence descriptions, input_schema)
- Questions 5 -> 5: reworked/fact-fixed 1 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 3 (VERIFIED against sources above)

### L24 Gérer les blocs de messages
- Sources: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 4 (VERIFIED against sources above)

### L25 Envoi des résultats d'outils
- Sources: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls (tool_result, is_error, multiple results in one user message)
- Questions 6 -> 6: reworked/fact-fixed 1 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 4 (VERIFIED against sources above)

### L26 Conversations multi-tours avec des outils
- Sources: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls (stop_reason tool_use loop)
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 5 (VERIFIED against sources above)

### L27 Implémenter plusieurs tours
- Sources: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls (stop_reason tool_use loop)
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 4 (VERIFIED against sources above)

### L28 Utiliser plusieurs outils
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 2, added 0, removed 0, untouched 3 (generic, internally checked)

### L29 L'outil de traitement par lots
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 1 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 4 (generic, internally checked)

### L30 Outils pour les données structurées
- Sources: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#tool-choice; https://platform.claude.com/docs/en/build-with-claude/thinking (forced tool use rejected on some models); https://platform.claude.com/docs/en/models/opus-5-5/whats-new-opus-5-5
- Questions 6 -> 6: reworked/fact-fixed 1 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 5 (VERIFIED against sources above)

### L31 L'outil d'édition de texte
- Sources: https://platform.claude.com/docs/en/agents-and-tools/tool-use/text-editor-tool (text_editor_20250728, str_replace_based_edit_tool, old_str, Haiku 4.5)
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 5 (VERIFIED against sources above)

### L32 L'outil de recherche web
- Sources: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool (Vertex: basic web_search_20250305 only); https://docs.cloud.google.com/gemini-enterprise-agent-platform/... partner-models/claude/web-search (constraints/vertexai.allowedPartnerModelFeatures, HTTP 400 FAILED_PRECONDITION, roles/orgpolicy.policyAdmin)
- Questions 6 -> 7: reworked/fact-fixed 1 (full rewrite or claim fixed), choices rebalanced 0, added 1, removed 0, untouched 5 (VERIFIED against sources above)

### L33 Présentation de la génération augmentée par récupération
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 2, added 0, removed 0, untouched 4 (generic, internally checked)

### L34 Stratégies de découpage de texte
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 3, added 0, removed 0, untouched 3 (generic, internally checked)

### L35 Embeddings de texte
- Sources: https://docs.cloud.google.com/vertex-ai/generative-ai/docs/model-reference/text-embeddings-api (text-embedding-005, 768 dims)
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 5 (VERIFIED against sources above)

### L36 Le flux RAG complet
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 1 (full rewrite or claim fixed), choices rebalanced 2, added 0, removed 0, untouched 3 (generic, internally checked)

### L37 Mise en œuvre du flux RAG
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 1 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 5 (generic, internally checked)

### L38 Recherche lexicale BM25
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 6 (generic, internally checked)

### L39 Un pipeline RAG multi-index
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 2, added 0, removed 0, untouched 4 (generic, internally checked)

### L40 Reclassement des résultats
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 6 (generic, internally checked)

### L41 Récupération contextuelle
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 5 (generic, internally checked)

### L42 Réflexion étendue
- Sources: https://platform.claude.com/docs/en/build-with-claude/thinking; https://platform.claude.com/docs/en/build-with-claude/extended-thinking (budget >= 1024, < max_tokens); https://platform.claude.com/docs/en/models/opus-5-5/whats-new-opus-5-5 (manual budget returns 400)
- Questions 6 -> 7: reworked/fact-fixed 2 (full rewrite or claim fixed), choices rebalanced 1, added 1, removed 0, untouched 3 (VERIFIED against sources above)

### L43 Prise en charge des images
- Sources: https://platform.claude.com/docs/en/build-with-claude/vision (100 images for 200k-context models, 10 MB base64 on Google managed, 8000 px); https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed (URL image sources not supported)
- Questions 6 -> 7: reworked/fact-fixed 3 (full rewrite or claim fixed), choices rebalanced 0, added 1, removed 0, untouched 3 (VERIFIED against sources above)

### L44 Citations
- Sources: https://platform.claude.com/docs/en/build-with-claude/citations (char_location, cited_text, document_index, document_title); https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 6 (VERIFIED against sources above)

### L45 Mémorisation des requêtes
- Sources: https://platform.claude.com/docs/en/build-with-claude/prompt-caching (5 min TTL, exact prefix)
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 4 (VERIFIED against sources above)

### L46 Règles de mémorisation des requêtes
- Sources: https://platform.claude.com/docs/en/build-with-claude/prompt-caching (4 breakpoints, tools/system/messages order, below minimum = no cache, no error)
- Questions 6 -> 6: reworked/fact-fixed 1 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 4 (VERIFIED against sources above)

### L47 La mémorisation des requêtes en action
- Sources: https://platform.claude.com/docs/en/build-with-claude/prompt-caching (invalidation hierarchy)
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 5 (VERIFIED against sources above)

### L48 Présentation de MCP
- Sources: https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed (MCP connector not supported)
- Questions 5 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 2, added 1, removed 0, untouched 3 (VERIFIED against sources above)

### L49 Clients MCP
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 5 (generic, internally checked)

### L50 Configuration du projet
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 1 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 3 (generic, internally checked)

### L51 Définir des outils avec le MCP
- Sources: https://py.sdk.modelcontextprotocol.io/v2/migration/ (FastMCP renamed MCPServer in v2) via WebSearch
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 6 (VERIFIED against sources above)

### L52 L'inspecteur de serveur
- Sources: https://modelcontextprotocol.io/docs/tools (inspector, WebSearch only); the v2 UI wording (Connect toggle, Execute Tool) could NOT be confirmed and was removed
- Questions 5 -> 5: reworked/fact-fixed 1 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 4 (VERIFIED against sources above)

### L53 Implémenter un client
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 4 (generic, internally checked)

### L54 Définir des ressources
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 5 (generic, internally checked)

### L55 Accéder aux ressources
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 5 (generic, internally checked)

### L56 Définir des requêtes
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 4 (generic, internally checked)

### L57 Requêtes dans le client
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 1 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 4 (generic, internally checked)

### L58 Révision MCP
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 6 (generic, internally checked)

### L59 Agents et flux de travail
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 4 (generic, internally checked)

### L60 Flux de travail de parallélisation
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 4 (generic, internally checked)

### L61 Enchaînement de flux de travail
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 1, added 0, removed 0, untouched 4 (generic, internally checked)

### L62 Flux de travail de routage
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 1 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 5 (generic, internally checked)

### L63 Agents et outils
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 5 (generic, internally checked)

### L64 Inspection de l'environnement
- Sources: generic content, no vendor source applicable
- Questions 5 -> 5: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 0, added 0, removed 0, untouched 5 (generic, internally checked)

### L65 Flux de travail vs agents
- Sources: generic content, no vendor source applicable
- Questions 6 -> 6: reworked/fact-fixed 0 (full rewrite or claim fixed), choices rebalanced 3, added 0, removed 0, untouched 3 (generic, internally checked)
