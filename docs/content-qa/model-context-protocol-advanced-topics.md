# Contrôle qualité du contenu : model-context-protocol-advanced-topics

Branche feat/cqa-3. Sources lues : pages Academy FR de chaque leçon (texte intégral lu via WebFetch, résumé fidèle par le fetcher).

## Leçon 1 : Échantillonnage
- Source : https://academy.claude.com/fr/courses/model-context-protocol-advanced-topics/sampling
- Questions : 6 ; vérifiées 5 (dont distracteurs réécrits), corrigées 1, remplacées 0

## Leçon 2 : Présentation du sampling
- Source : https://academy.claude.com/fr/courses/model-context-protocol-advanced-topics/sampling-walkthrough
- Questions : 6 ; vérifiées 4 (dont distracteurs réécrits), corrigées 1, remplacées 1
- Page sans texte de corps : vérification via la spécification MCP et la doc du SDK Python (voir ci-dessous).

## Leçon 3 : Notifications de journalisation et de progression
- Source : https://academy.claude.com/fr/courses/model-context-protocol-advanced-topics/log-and-progress-notifications
- Questions : 6 ; vérifiées 6 (dont distracteurs réécrits), corrigées 0, remplacées 0

## Leçon 4 : Présentation des notifications
- Source : https://academy.claude.com/fr/courses/model-context-protocol-advanced-topics/notifications-walkthrough
- Questions : 6 ; vérifiées 4 (dont distracteurs réécrits), corrigées 0, remplacées 2
- Page sans texte de corps : vérification via la spécification MCP et la doc du SDK Python (voir ci-dessous).

## Leçon 5 : Roots
- Source : https://academy.claude.com/fr/courses/model-context-protocol-advanced-topics/roots
- Questions : 6 ; vérifiées 6 (dont distracteurs réécrits), corrigées 0, remplacées 0

## Leçon 6 : Présentation des roots
- Source : https://academy.claude.com/fr/courses/model-context-protocol-advanced-topics/roots-walkthrough
- Questions : 6 ; vérifiées 5 (dont distracteurs réécrits), corrigées 0, remplacées 1
- Page sans texte de corps : vérification via la spécification MCP et la doc du SDK Python (voir ci-dessous).

## Leçon 7 : Types de messages JSON
- Source : https://academy.claude.com/fr/courses/model-context-protocol-advanced-topics/json-message-types
- Questions : 6 ; vérifiées 6 (dont distracteurs réécrits), corrigées 0, remplacées 0

## Leçon 8 : Le transport STDIO
- Source : https://academy.claude.com/fr/courses/model-context-protocol-advanced-topics/the-stdio-transport
- Questions : 6 ; vérifiées 6 (dont distracteurs réécrits), corrigées 0, remplacées 0

## Leçon 9 : Le transport StreamableHTTP
- Source : https://academy.claude.com/fr/courses/model-context-protocol-advanced-topics/the-streamablehttp-transport
- Questions : 6 ; vérifiées 6 (dont distracteurs réécrits), corrigées 0, remplacées 0

## Leçon 10 : StreamableHTTP en profondeur
- Source : https://academy.claude.com/fr/courses/model-context-protocol-advanced-topics/streamablehttp-in-depth
- Questions : 6 ; vérifiées 3 (dont distracteurs réécrits), corrigées 3, remplacées 0

## Leçon 11 : L'état et le transport StreamableHTTP
- Source : https://academy.claude.com/fr/courses/model-context-protocol-advanced-topics/state-and-the-streamablehttp-transport
- Questions : 6 ; vérifiées 6 (dont distracteurs réécrits), corrigées 0, remplacées 0

## Sources complémentaires lues
- https://modelcontextprotocol.io/specification/2025-06-18/client/sampling
- https://modelcontextprotocol.io/specification/2025-06-18/client/roots
- https://modelcontextprotocol.io/specification/2025-06-18/server/utilities/logging
- https://modelcontextprotocol.io/specification/2025-06-18/basic/utilities/progress
- https://modelcontextprotocol.io/specification/2025-06-18/basic/transports
- https://modelcontextprotocol.io/specification/2025-06-18/basic/lifecycle
- https://modelcontextprotocol.io/specification/2026-07-28/changelog
- https://raw.githubusercontent.com/modelcontextprotocol/python-sdk/v1.x/docs/server.md
- https://raw.githubusercontent.com/modelcontextprotocol/python-sdk/v1.x/docs/client.md

## Totaux
- Questions : 66 ; vérifiées 57 ; corrigées 5 ; remplacées 4
- Équilibrage : bonne réponse la plus longue 9/34 26% ; positions {"0":8,"1":9,"2":8,"3":9} ; vrai/faux 6/11 vrais
- partial : true

## Doutes restants
- partial reste true : les pages Academy des leçons 2 (sampling-walkthrough), 4 (notifications-walkthrough) et 6 (roots-walkthrough) ne contiennent aucun texte de corps (métadonnées seules, probablement des vidéos). Leurs questions sont fondées sur la spécification MCP 2025-06-18, le journal des modifications 2026-07-28 et la doc du SDK Python v1 (ClientSession, sampling_callback, create_message, CreateMessageResult, logging_callback, report_progress), pas sur le contenu de la leçon.
- Correction notable : la leçon 'StreamableHTTP en profondeur' affirme que la progression circule sur le flux SSE principal (GET) et les logs sur le flux de l'appel. Le journal 2026-07-28 et la spécification indiquent que les notifications liées à une requête suivent le flux de cette requête ; l'affirmation a donc été retirée (questions 9.3, 9.4, 9.5, points clés).
- Le cours décrit la spécification antérieure à 2026-07-28 (sessions, handshake, sampling/logging/roots) ; la révision 2026-07-28 déprécie Roots, Sampling et Logging et retire sessions et handshake. Les questions restent valables pour le SDK Python v1 présenté ; cela est signalé dans la question 3.6.
- Détails de transport (en-têtes, codes) vérifiés sur la spécification 2025-06-18, pas sur la dernière révision.
