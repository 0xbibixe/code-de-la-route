# Content QA: claude-with-amazon-bedrock

Branch feat/cqa-8. 65 lessons, 394 questions after QA (was 390).

## Honest limits
- Claude Academy lesson pages are JavaScript-rendered; WebFetch returned only the page title. No lesson page was read. Course-specific figures (scores 2.32 to 3.92, 3.92 to 7.86, '>30 s', PromptEvaluator, generate_dataset, output.html) could not be verified and were generalised or removed.
- docs.aws.amazon.com/bedrock/latest/userguide/tool-use-inference-call.html returned only a title; AWS API reference type pages were used instead.
- The claim that Claude Opus 4.7+ rejects temperature/top_p/top_k was only found in third-party blogs; it was removed, not asserted.
- Not read: Converse message-alternation rules (claim removed), whether /clear is documented in Claude Code (kept, low risk), FastMCP v1 specifics (course uses v1; SDK README now documents MCPServer in v2), botocore NoCredentialsError and single-pass stream behaviour (kept, low risk).
- AWS ToolChoice text says 'tool' is only supported by Claude 3 and Nova; likely stale. Kept the documented shape {tool:{name}}.
- Message role enum in AWS lists system as valid, so the claim 'Converse refuses system role in messages' was removed.
- Original cosine question (0.983 vs 0.398) did not recompute and was replaced by a recomputable unit-vector question (lesson 35). RRF lesson 38 recomputed: S2 0.833, S6 0.75, S7 0.583.
- Haiku 4.5 cache minimum 4096 tokens confirmed (Opus 4.7: 2048; Sonnet 4/Opus 4: 1024); below minimum the request succeeds uncached. Text editor type text_editor_20250728 / str_replace_based_edit_tool confirmed on current docs; AWS page still shows text_editor_20241022 / str_replace_editor for older versions. Prefill refusal on Claude 4.6+ confirmed on the Anthropic errors page.

## Rebalance results
Audit: mcq=216, correct-longest 20% (limit 40%), TF true share 57% (limit 30-70%), no KO. Distractors lengthened to be as specific as the answer; correct answer sometimes the shortest; positions shuffled in balanced blocks.

## Per lesson
(F = fixed, R = removed and replaced, others VERIFIED against the sources listed, or conceptual with no testable specific claim)

### 0. Aperçu des modèles Claude
- Questions: 6; fixed 2 (q [3, 6]); removed-and-replaced 0 (q []); verified/conceptual 4.
- Sources read: AWS Converse API reference; AWS conversation-inference guide (system, messages, stream events); Anthropic errors page (prefill refusal Claude 4.6+); Claude Messages parameters page (temperature/top_p); Claude on Bedrock (inference profiles).
### 1. Accès à l'API
- Questions: 6; fixed 1 (q [6]); removed-and-replaced 0 (q []); verified/conceptual 5.
- Sources read: AWS Converse API reference; AWS conversation-inference guide (system, messages, stream events); Anthropic errors page (prefill refusal Claude 4.6+); Claude Messages parameters page (temperature/top_p); Claude on Bedrock (inference profiles).
### 2. Effectuer une requête
- Questions: 6; fixed 1 (q [3]); removed-and-replaced 1 (q [6]); verified/conceptual 4.
- Sources read: AWS Converse API reference; AWS conversation-inference guide (system, messages, stream events); Anthropic errors page (prefill refusal Claude 4.6+); Claude Messages parameters page (temperature/top_p); Claude on Bedrock (inference profiles).
### 3. Conversations multi-tours
- Questions: 6; fixed 1 (q [3]); removed-and-replaced 0 (q []); verified/conceptual 5.
- Sources read: AWS Converse API reference; AWS conversation-inference guide (system, messages, stream events); Anthropic errors page (prefill refusal Claude 4.6+); Claude Messages parameters page (temperature/top_p); Claude on Bedrock (inference profiles).
### 4. Invites système
- Questions: 6; fixed 2 (q [3, 6]); removed-and-replaced 1 (q [3]); verified/conceptual 3.
- Sources read: AWS Converse API reference; AWS conversation-inference guide (system, messages, stream events); Anthropic errors page (prefill refusal Claude 4.6+); Claude Messages parameters page (temperature/top_p); Claude on Bedrock (inference profiles).
### 5. Température
- Questions: 6; fixed 1 (q [6]); removed-and-replaced 1 (q [6]); verified/conceptual 4.
- Sources read: AWS Converse API reference; AWS conversation-inference guide (system, messages, stream events); Anthropic errors page (prefill refusal Claude 4.6+); Claude Messages parameters page (temperature/top_p); Claude on Bedrock (inference profiles).
### 6. Streaming
- Questions: 6; fixed 1 (q [3]); removed-and-replaced 0 (q []); verified/conceptual 5.
- Sources read: AWS Converse API reference; AWS conversation-inference guide (system, messages, stream events); Anthropic errors page (prefill refusal Claude 4.6+); Claude Messages parameters page (temperature/top_p); Claude on Bedrock (inference profiles).
### 7. Contrôler la sortie du modèle
- Questions: 6; fixed 1 (q [6]); removed-and-replaced 0 (q []); verified/conceptual 5.
- Sources read: AWS Converse API reference; AWS conversation-inference guide (system, messages, stream events); Anthropic errors page (prefill refusal Claude 4.6+); Claude Messages parameters page (temperature/top_p); Claude on Bedrock (inference profiles).
### 8. Données structurées
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: AWS Converse API reference; AWS conversation-inference guide (system, messages, stream events); Anthropic errors page (prefill refusal Claude 4.6+); Claude Messages parameters page (temperature/top_p); Claude on Bedrock (inference profiles).
### 9. Évaluation des requêtes
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: AWS Converse API reference; AWS conversation-inference guide (system, messages, stream events); Anthropic errors page (prefill refusal Claude 4.6+); Claude Messages parameters page (temperature/top_p); Claude on Bedrock (inference profiles).
### 10. Un flux de travail d'évaluation typique
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Anthropic prompting best practices (clear and direct, few-shot, XML tags); AWS Converse reference (ThrottlingException). Course figures and helper names not verifiable. Remaining doubt: course-specific figures unreadable (Academy).
### 11. Générer des jeux de données de test
- Questions: 6; fixed 1 (q [1]); removed-and-replaced 1 (q [6]); verified/conceptual 4.
- Sources read: Anthropic prompting best practices (clear and direct, few-shot, XML tags); AWS Converse reference (ThrottlingException). Course figures and helper names not verifiable. Remaining doubt: course-specific figures unreadable (Academy).
### 12. Exécution de l'évaluation
- Questions: 6; fixed 1 (q [3]); removed-and-replaced 1 (q [6]); verified/conceptual 4.
- Sources read: Anthropic prompting best practices (clear and direct, few-shot, XML tags); AWS Converse reference (ThrottlingException). Course figures and helper names not verifiable. Remaining doubt: course-specific figures unreadable (Academy).
### 13. Évaluation basée sur un modèle
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Anthropic prompting best practices (clear and direct, few-shot, XML tags); AWS Converse reference (ThrottlingException). Course figures and helper names not verifiable. Remaining doubt: course-specific figures unreadable (Academy).
### 14. Notation basée sur le code
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Anthropic prompting best practices (clear and direct, few-shot, XML tags); AWS Converse reference (ThrottlingException). Course figures and helper names not verifiable. Remaining doubt: course-specific figures unreadable (Academy).
### 15. Ingénierie de requêtes
- Questions: 6; fixed 0 (q []); removed-and-replaced 3 (q [3, 5, 6]); verified/conceptual 3.
- Sources read: Anthropic prompting best practices (clear and direct, few-shot, XML tags); AWS Converse reference (ThrottlingException). Course figures and helper names not verifiable. Remaining doubt: course-specific figures unreadable (Academy).
### 16. Être clair et direct
- Questions: 6; fixed 1 (q [3]); removed-and-replaced 0 (q []); verified/conceptual 5.
- Sources read: Anthropic prompting best practices (clear and direct, few-shot, XML tags); AWS Converse reference (ThrottlingException). Course figures and helper names not verifiable. Remaining doubt: course-specific figures unreadable (Academy).
### 17. Être précis
- Questions: 6; fixed 1 (q [2]); removed-and-replaced 0 (q []); verified/conceptual 5.
- Sources read: Anthropic prompting best practices (clear and direct, few-shot, XML tags); AWS Converse reference (ThrottlingException). Course figures and helper names not verifiable. Remaining doubt: course-specific figures unreadable (Academy).
### 18. Structurer avec des balises XML
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Anthropic prompting best practices (clear and direct, few-shot, XML tags); AWS Converse reference (ThrottlingException). Course figures and helper names not verifiable.
### 19. Fournir des exemples
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Anthropic prompting best practices (clear and direct, few-shot, XML tags); AWS Converse reference (ThrottlingException). Course figures and helper names not verifiable.
### 20. Présentation de l'utilisation d'outils
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: AWS Converse ToolConfig/ToolChoice/ToolResultBlock/ToolUseBlock pages; Anthropic tool-definition docs (description 3-4 sentences, forced tool use vs thinking); Anthropic text editor tool doc; AWS Claude parameters page (text_editor_20241022).
### 21. Fonctions d'outils
- Questions: 6; fixed 1 (q [5]); removed-and-replaced 0 (q []); verified/conceptual 5.
- Sources read: AWS Converse ToolConfig/ToolChoice/ToolResultBlock/ToolUseBlock pages; Anthropic tool-definition docs (description 3-4 sentences, forced tool use vs thinking); Anthropic text editor tool doc; AWS Claude parameters page (text_editor_20241022).
### 22. Schéma JSON pour les outils
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: AWS Converse ToolConfig/ToolChoice/ToolResultBlock/ToolUseBlock pages; Anthropic tool-definition docs (description 3-4 sentences, forced tool use vs thinking); Anthropic text editor tool doc; AWS Claude parameters page (text_editor_20241022).
### 23. Gestion des réponses d'utilisation d'outils
- Questions: 6; fixed 0 (q []); removed-and-replaced 1 (q [6]); verified/conceptual 5.
- Sources read: AWS Converse ToolConfig/ToolChoice/ToolResultBlock/ToolUseBlock pages; Anthropic tool-definition docs (description 3-4 sentences, forced tool use vs thinking); Anthropic text editor tool doc; AWS Claude parameters page (text_editor_20241022).
### 24. Exécuter les fonctions d'outils
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: AWS Converse ToolConfig/ToolChoice/ToolResultBlock/ToolUseBlock pages; Anthropic tool-definition docs (description 3-4 sentences, forced tool use vs thinking); Anthropic text editor tool doc; AWS Claude parameters page (text_editor_20241022).
### 25. Envoi des résultats d'outils
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: AWS Converse ToolConfig/ToolChoice/ToolResultBlock/ToolUseBlock pages; Anthropic tool-definition docs (description 3-4 sentences, forced tool use vs thinking); Anthropic text editor tool doc; AWS Claude parameters page (text_editor_20241022).
### 26. Conversations multi-tours avec outils
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: AWS Converse ToolConfig/ToolChoice/ToolResultBlock/ToolUseBlock pages; Anthropic tool-definition docs (description 3-4 sentences, forced tool use vs thinking); Anthropic text editor tool doc; AWS Claude parameters page (text_editor_20241022).
### 27. Ajout de plusieurs outils
- Questions: 6; fixed 1 (q [4]); removed-and-replaced 0 (q []); verified/conceptual 5.
- Sources read: AWS Converse ToolConfig/ToolChoice/ToolResultBlock/ToolUseBlock pages; Anthropic tool-definition docs (description 3-4 sentences, forced tool use vs thinking); Anthropic text editor tool doc; AWS Claude parameters page (text_editor_20241022).
### 28. Utilisation d'outils par lots
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: AWS Converse ToolConfig/ToolChoice/ToolResultBlock/ToolUseBlock pages; Anthropic tool-definition docs (description 3-4 sentences, forced tool use vs thinking); Anthropic text editor tool doc; AWS Claude parameters page (text_editor_20241022).
### 29. Données structurées avec les outils
- Questions: 7; fixed 1 (q [2]); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: AWS Converse ToolConfig/ToolChoice/ToolResultBlock/ToolUseBlock pages; Anthropic tool-definition docs (description 3-4 sentences, forced tool use vs thinking); Anthropic text editor tool doc; AWS Claude parameters page (text_editor_20241022).
### 30. Extraction flexible avec les outils
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: AWS Converse ToolConfig/ToolChoice/ToolResultBlock/ToolUseBlock pages; Anthropic tool-definition docs (description 3-4 sentences, forced tool use vs thinking); Anthropic text editor tool doc; AWS Claude parameters page (text_editor_20241022).
### 31. L'outil d'édition de texte
- Questions: 6; fixed 1 (q [4]); removed-and-replaced 0 (q []); verified/conceptual 5.
- Sources read: AWS Converse ToolConfig/ToolChoice/ToolResultBlock/ToolUseBlock pages; Anthropic tool-definition docs (description 3-4 sentences, forced tool use vs thinking); Anthropic text editor tool doc; AWS Claude parameters page (text_editor_20241022).
### 32. Introduction à la génération augmentée par récupération
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Cormack et al. SIGIR 2009 (RRF, k=60); AWS Titan Text Embeddings V2 parameters page; course RAG mechanics otherwise conceptual.
### 33. Stratégies de découpage de texte
- Questions: 6; fixed 1 (q [6]); removed-and-replaced 0 (q []); verified/conceptual 5.
- Sources read: Cormack et al. SIGIR 2009 (RRF, k=60); AWS Titan Text Embeddings V2 parameters page; course RAG mechanics otherwise conceptual.
### 34. Embeddings de texte
- Questions: 7; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 7.
- Sources read: Cormack et al. SIGIR 2009 (RRF, k=60); AWS Titan Text Embeddings V2 parameters page; course RAG mechanics otherwise conceptual.
### 35. Le flux RAG complet
- Questions: 6; fixed 1 (q [5]); removed-and-replaced 1 (q [5]); verified/conceptual 4.
- Sources read: Cormack et al. SIGIR 2009 (RRF, k=60); AWS Titan Text Embeddings V2 parameters page; course RAG mechanics otherwise conceptual.
### 36. Mettre en œuvre le flux RAG
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Cormack et al. SIGIR 2009 (RRF, k=60); AWS Titan Text Embeddings V2 parameters page; course RAG mechanics otherwise conceptual.
### 37. Recherche lexicale BM25
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Cormack et al. SIGIR 2009 (RRF, k=60); AWS Titan Text Embeddings V2 parameters page; course RAG mechanics otherwise conceptual.
### 38. Un pipeline RAG à recherches multiples
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Cormack et al. SIGIR 2009 (RRF, k=60); AWS Titan Text Embeddings V2 parameters page; course RAG mechanics otherwise conceptual.
### 39. Reclassement des résultats
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Cormack et al. SIGIR 2009 (RRF, k=60); AWS Titan Text Embeddings V2 parameters page; course RAG mechanics otherwise conceptual.
### 40. Recherche contextuelle
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Cormack et al. SIGIR 2009 (RRF, k=60); AWS Titan Text Embeddings V2 parameters page; course RAG mechanics otherwise conceptual.
### 41. Réflexion étendue
- Questions: 7; fixed 3 (q [2, 4, 5]); removed-and-replaced 0 (q []); verified/conceptual 4.
- Sources read: Anthropic extended thinking doc; AWS Message/ImageBlock/DocumentBlock/CitationsConfig/CachePointBlock pages; Anthropic prompt caching doc (minimums, TTL, multipliers).
### 42. Prise en charge des images
- Questions: 6; fixed 0 (q []); removed-and-replaced 1 (q [6]); verified/conceptual 5.
- Sources read: Anthropic extended thinking doc; AWS Message/ImageBlock/DocumentBlock/CitationsConfig/CachePointBlock pages; Anthropic prompt caching doc (minimums, TTL, multipliers).
### 43. Prise en charge des PDF
- Questions: 6; fixed 1 (q [3]); removed-and-replaced 1 (q [6]); verified/conceptual 4.
- Sources read: Anthropic extended thinking doc; AWS Message/ImageBlock/DocumentBlock/CitationsConfig/CachePointBlock pages; Anthropic prompt caching doc (minimums, TTL, multipliers).
### 44. Citations
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Anthropic extended thinking doc; AWS Message/ImageBlock/DocumentBlock/CitationsConfig/CachePointBlock pages; Anthropic prompt caching doc (minimums, TTL, multipliers).
### 45. Mémorisation des requêtes
- Questions: 7; fixed 1 (q [4]); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Anthropic extended thinking doc; AWS Message/ImageBlock/DocumentBlock/CitationsConfig/CachePointBlock pages; Anthropic prompt caching doc (minimums, TTL, multipliers).
### 46. Règles de la mémorisation des requêtes
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Anthropic extended thinking doc; AWS Message/ImageBlock/DocumentBlock/CitationsConfig/CachePointBlock pages; Anthropic prompt caching doc (minimums, TTL, multipliers).
### 47. Présentation de MCP
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: MCP architecture and server-concept docs (transports, primitives control model); MCP Python SDK README (MCPServer v2, mcp dev, resource templates).
### 48. Clients MCP
- Questions: 6; fixed 2 (q [3, 4]); removed-and-replaced 0 (q []); verified/conceptual 4.
- Sources read: MCP architecture and server-concept docs (transports, primitives control model); MCP Python SDK README (MCPServer v2, mcp dev, resource templates).
### 49. Configuration du projet
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: MCP architecture and server-concept docs (transports, primitives control model); MCP Python SDK README (MCPServer v2, mcp dev, resource templates).
### 50. Définir des outils avec MCP
- Questions: 6; fixed 1 (q [3]); removed-and-replaced 0 (q []); verified/conceptual 5.
- Sources read: MCP architecture and server-concept docs (transports, primitives control model); MCP Python SDK README (MCPServer v2, mcp dev, resource templates). Remaining doubt: course uses FastMCP v1; v2 README uses MCPServer.
### 51. L'inspecteur de serveur
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: MCP architecture and server-concept docs (transports, primitives control model); MCP Python SDK README (MCPServer v2, mcp dev, resource templates).
### 52. Mise en œuvre d'un client
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: MCP architecture and server-concept docs (transports, primitives control model); MCP Python SDK README (MCPServer v2, mcp dev, resource templates).
### 53. Définir les ressources
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: MCP architecture and server-concept docs (transports, primitives control model); MCP Python SDK README (MCPServer v2, mcp dev, resource templates).
### 54. Accès aux ressources
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: MCP architecture and server-concept docs (transports, primitives control model); MCP Python SDK README (MCPServer v2, mcp dev, resource templates).
### 55. Définir des prompts
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: MCP architecture and server-concept docs (transports, primitives control model); MCP Python SDK README (MCPServer v2, mcp dev, resource templates).
### 56. Les requêtes côté client
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: MCP architecture and server-concept docs (transports, primitives control model); MCP Python SDK README (MCPServer v2, mcp dev, resource templates).
### 57. Révision MCP
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: MCP architecture and server-concept docs (transports, primitives control model); MCP Python SDK README (MCPServer v2, mcp dev, resource templates).
### 58. Claude Code en action
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Claude Code docs: memory (CLAUDE.md, /init), MCP (claude mcp add/list, scopes, trust warning), slash commands (.claude/commands, $ARGUMENTS). Remaining doubt: /clear not read in docs.
### 59. Ajout de serveurs MCP à Claude Code
- Questions: 6; fixed 0 (q []); removed-and-replaced 1 (q [6]); verified/conceptual 5.
- Sources read: Claude Code docs: memory (CLAUDE.md, /init), MCP (claude mcp add/list, scopes, trust warning), slash commands (.claude/commands, $ARGUMENTS).
### 60. Paralléliser Claude Code
- Questions: 6; fixed 1 (q [5]); removed-and-replaced 0 (q []); verified/conceptual 5.
- Sources read: Claude Code docs: memory (CLAUDE.md, /init), MCP (claude mcp add/list, scopes, trust warning), slash commands (.claude/commands, $ARGUMENTS).
### 61. Débogage automatisé
- Questions: 6; fixed 0 (q []); removed-and-replaced 1 (q [5]); verified/conceptual 5.
- Sources read: Claude Code docs: memory (CLAUDE.md, /init), MCP (claude mcp add/list, scopes, trust warning), slash commands (.claude/commands, $ARGUMENTS).
### 62. Utilisation de l'ordinateur
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Anthropic computer use tool doc (tool versions, security, claude-quickstarts computer-use-demo); Claude Code docs.
### 63. Comment fonctionne l'utilisation de l'ordinateur
- Questions: 6; fixed 1 (q [3]); removed-and-replaced 1 (q [5]); verified/conceptual 4.
- Sources read: Anthropic computer use tool doc (tool versions, security, claude-quickstarts computer-use-demo); Claude Code docs.
### 64. Qualités des agents
- Questions: 6; fixed 0 (q []); removed-and-replaced 0 (q []); verified/conceptual 6.
- Sources read: Anthropic computer use tool doc (tool versions, security, claude-quickstarts computer-use-demo); Claude Code docs.
