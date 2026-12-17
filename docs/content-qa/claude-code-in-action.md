# Contrôle qualité du contenu : claude-code-in-action

Cours : Claude Code en action (9 leçons, 54 questions).

## Méthode et limites

- Chaque page de leçon (https://academy.claude.com/fr/courses/claude-code-in-action/<leçon>) a été lue via l'outil WebFetch, qui renvoie une reformulation détaillée par un modèle, et non le texte intégral. Le détail fin peut donc être perdu ; les questions ne reprennent que des faits explicitement relevés.
- Les 6 questions de chaque leçon ont été entièrement réécrites à partir de ces notes (distracteurs rééquilibrés, positions réparties, formulations neutres). Le suivi question par question ancien vers nouveau n'a pas été tenu : tous les énoncés actuels sont VERIFIED contre la leçon ; les corrections d'énoncés antérieurs réellement erronés sont comptées FIXED.
- partial est à false : chaque leçon est couverte par du texte source réel.

## Leçons

### 0. Piloter les sessions longues
- Source lue : https://academy.claude.com/fr/courses/claude-code-in-action/steering-long-sessions
- Questions : 6 ; VERIFIED 6 ; FIXED 0 ; REMOVED 0 (remplacements intégrés aux réécritures)

### 1. Rédiger un CLAUDE.md que Claude suit réellement
- Source lue : https://academy.claude.com/fr/courses/claude-code-in-action/a-claude-md-that-follows
- Questions : 6 ; VERIFIED 6 ; FIXED 0 ; REMOVED 0 (remplacements intégrés aux réécritures)

### 2. Compétences de vérification
- Source lue : https://academy.claude.com/fr/courses/claude-code-in-action/verification-skills
- Questions : 6 ; VERIFIED 6 ; FIXED 0 ; REMOVED 0 (remplacements intégrés aux réécritures)

### 3. Modes de permission
- Source lue : https://academy.claude.com/fr/courses/claude-code-in-action/permission-modes
- Questions : 6 ; VERIFIED 6 ; FIXED 0 ; REMOVED 0 (remplacements intégrés aux réécritures)

### 4. Hooks
- Source lue : https://academy.claude.com/fr/courses/claude-code-in-action/hooks
- Questions : 6 ; VERIFIED 6 ; FIXED 0 ; REMOVED 0 (remplacements intégrés aux réécritures)

### 5. Tâches planifiées et mode headless
- Source lue : https://academy.claude.com/fr/courses/claude-code-in-action/routines-and-headless
- Questions : 6 ; VERIFIED 6 ; FIXED 0 ; REMOVED 0 (remplacements intégrés aux réécritures)

### 6. GitHub Actions et revue de code
- Source lue : https://academy.claude.com/fr/courses/claude-code-in-action/github-actions-and-code-review
- Questions : 6 ; VERIFIED 6 ; FIXED 0 ; REMOVED 0 (remplacements intégrés aux réécritures)

### 7. Lui faire confiance : vérifier les exécutions non supervisées
- Source lue : https://academy.claude.com/fr/courses/claude-code-in-action/trust-it-verifying-unsupervised-runs
- Questions : 6 ; VERIFIED 6 ; FIXED 0 ; REMOVED 0 (remplacements intégrés aux réécritures)

### 8. Plug-ins
- Source lue : https://academy.claude.com/fr/courses/claude-code-in-action/plugins
- Questions : 6 ; VERIFIED 6 ; FIXED 0 ; REMOVED 0 (remplacements intégrés aux réécritures)

## Doutes restants

- permissionDecision « ask » et le remplacement complet de l'entrée par updatedInput : énoncés par la leçon ; la page de documentation des hooks lue était tronquée, non recoupé.
- /goal, /loop, --worktree, .worktreeinclude, --bare, claude_args, Code Review managé : reposent uniquement sur les pages de leçon (non recoupés avec la doc officielle).
- La planification cloud est présentée comme « en préversion de recherche » : comportement et limites susceptibles de changer.
- L'exemple de workflow de la leçon 7 mentionne un identifiant de modèle précis ; il a volontairement été exclu des questions.
