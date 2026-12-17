# Contrôle qualité : ai-fluency-for-scientists

Cours : « AI Fluency for Scientists (beta) », 40 leçons. Branche feat/cqa-5.

## Méthode et limites

- Les 40 pages de leçon ont été lues via WebFetch sur https://academy.claude.com/courses/ai-fluency-for-scientists/<leçon> (URLs prises dans le sitemap). Ce sont des pages rendues côté client : WebFetch renvoie un résumé détaillé produit par un petit modèle, pas le HTML brut. Certaines sections de page n'ont pas chargé (leçon 2 : section « collaboration » ; leçon 29 : « See the difference »). Les citations littérales ne sont donc pas garanties ; les chiffres ont été relevés dans ces résumés.
- La page /fr/ du cours n'a pas été exploitée ; les titres de leçon ont été traduits depuis les titres anglais des pages /en/ (équivalent sitemap).
- L'API interne de l'Academy n'a pas été appelée (robots.txt interdit /api/).
- Sources externes réellement lues : https://www.anthropic.com/research/how-researchers-use-claude (via WebFetch), https://arxiv.org/abs/2311.12022 (GPQA), https://support.claude.com/en/articles/16975617 (programme de vérification, via WebFetch). Recherche web pour Kubovy et Psotka (1976) : résumé secondaire seulement.
- Les 200 questions d'origine n'ont pas été comparées une à une : toute la banque a été réécrite à partir du texte des leçons (229 questions, 5 à 6 par leçon). Le statut est donc « VERIFIED (réécrite) » pour chaque question ; je ne peux pas chiffrer précisément combien des anciennes étaient fausses. Aucune question n'a été conservée si je ne retrouvais pas son contenu dans la leçon.

## Rééquilibrage

Après réécriture (script d'audit) : bonne réponse la plus longue dans 23 % des mcq (avant : 93 %), aucune réponse correcte > 1,6x la plus longue mauvaise, positions 22 % / 29 % / 27 % / 21 % (index 0 à 3), vrai/faux 44 % de « vrai » (avant : 25 %), types : mcq 113, vrai/faux 61, texte à trous 40, ordre 8, appariement 7. Résumés tous <= 240 caractères. Mots absolus (toujours, jamais, aucun) évités dans les mauvaises réponses ; pas de « toutes/aucune de ces réponses ».

## Par leçon

### 0 : Programmer un rappel quotidien
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/set-a-daily-reminder
- Questions : 5 (VERIFIED : 5, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 1 : Découvrir comment les scientifiques utilisent l'IA
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/see-how-scientists-use-ai ; https://www.anthropic.com/research/how-researchers-use-claude
- Questions : 5 (VERIFIED : 5, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : Le rapport d'Anthropic (anthropic.com/research/how-researchers-use-claude, lu) classe les sessions en huit catégories ; ses quatre premières (analyse de données 33,7 %, rédaction 32,0 %, collecte 11,5 %, lecture/acquisition de connaissances 7,6 %) font environ 85 %, mais « génération d'idées » n'y pèse que 4,2 %. Les questions sont donc formulées « selon la leçon » ; la formulation de la leçon (idées, collecte, analyse, rédaction) n'est pas strictement celle du rapport.

### 2 : Trouver des premiers cas d'usage de l'IA
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/come-up-with-use-cases
- Questions : 5 (VERIFIED : 5, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 3 : Lire la politique de confidentialité de votre outil d'IA
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/read-the-privacy-policy
- Questions : 5 (VERIFIED : 5, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 4 : Décider quelles données partager avec l'IA
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/decide-what-data-to-share
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 5 : Vérifier si votre équipe peut être vérifiée pour les sciences du vivant
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/check-life-sciences-verification ; https://support.claude.com/en/articles/16975617
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : Page d'aide support.claude.com/en/articles/16975617 lue : programme bêta réservé aux plans Enterprise, Team et API, candidature par Admin/Owner/Primary Owner, pas de PHI pendant la bêta. La question sur les plans personnels (Team Plan for Scientists) repose uniquement sur la leçon.

### 6 : Donner à l'IA le bon contexte
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/give-the-right-context
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 7 : Fixer un objectif clair pour vous et pour l'IA
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/set-a-clear-goal
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 8 : Changer sa façon de poser des questions pour obtenir des réponses vérifiables
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/ask-for-answers-you-can-validate
- Questions : 5 (VERIFIED : 5, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : Le chiffre de 28 % (Kubovy et Psotka, 1976) vient de la leçon ; je n'ai pas lu l'article original (PDF sur gwern.net non ouvert), seulement un résumé secondaire (28,4 %).

### 9 : Donner à Claude un contexte persistant
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-persistent-context
- Questions : 5 (VERIFIED : 5, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 10 : Comprendre le fonctionnement de la mémoire de Claude
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/learn-how-memory-works
- Questions : 5 (VERIFIED : 5, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 11 : Donner à Claude un espace de travail
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-a-space-to-work
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 12 : Laisser Claude vous interviewer
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/let-claude-interview-you
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 13 : S'inspirer d'autres scientifiques : à quoi servent leurs usages de l'IA
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/what-other-scientists-use-ai-for
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : Chiffres (75 %, 1 061 pages, 11 problèmes, moins de trois heures contre plus de 25) repris de la leçon ; les billets Anthropic liés n'ont pas été ouverts.

### 14 : Traiter la première réponse comme un brouillon
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/treat-the-first-output-as-a-draft
- Questions : 5 (VERIFIED : 5, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 15 : Décomposer un flux de travail en étapes
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/break-a-workflow-into-steps
- Questions : 5 (VERIFIED : 5, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 16 : Répartir les rôles entre vous et l'IA
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/decide-roles-for-you-and-the-ai
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 17 : Essayer de parler à voix haute
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/try-speaking-out-loud
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 18 : Utiliser l'IA pour modéliser des décisions, pas pour décider
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/use-ai-to-model-decisions
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 19 : Écrire avec l'IA en restant responsable de ce que vous envoyez
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/write-with-ai
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 20 : Savoir ce qu'il faut déclarer
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/find-out-what-to-disclose
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 21 : S'inspirer d'autres scientifiques : leurs principaux enseignements
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/other-scientists-top-lessons
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : Chiffres (trois jours à 90 minutes, deux semaines) repris de la leçon ; billets sources non ouverts.

### 22 : Comprendre ce qu'est une compétence (skill)
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/learn-what-a-skill-is
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 23 : Faire le travail, puis demander la compétence
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/do-the-work-then-ask-for-the-skill
- Questions : 5 (VERIFIED : 5, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 24 : Cadrer une compétence pour votre travail
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/scope-a-skill
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 25 : Tester sa compétence et l'améliorer
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/test-your-skill
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 26 : Écrire une évaluation pour votre compétence
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/write-an-eval-for-your-skill
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 27 : Donner à Claude un résultat à atteindre, pas des instructions
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-an-outcome
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : Montant « plus de 20 000 $ » et détails du laboratoire repris de la leçon uniquement.

### 28 : Comprendre ce qu'est un agent
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/learn-what-an-agent-is
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 29 : S'inspirer d'autres scientifiques : leurs compétences et agents favoris
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/other-scientists-skills-and-agents
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : Exemples (agent à centaines d'outils, ~20 compétences, ~10 revues) repris de la leçon ; billets sources non ouverts.

### 30 : Trouver la limite : essayer ce qui devrait échouer
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/find-the-limit
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : Cas du haut-parleur repris de la leçon ; billet source non ouvert.

### 31 : Voir plus grand : élever ses idées
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/think-more-ambitiously
- Questions : 5 (VERIFIED : 5, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 32 : Pousser la visualisation : demander ce qu'elle peut montrer
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/push-visualization
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : Descriptions des jeux de données (NASA Exoplanet Archive, PDB 4HHB, USGS) reprises de la leçon ; non rouverts à la source.

### 33 : Pousser les données : rassembler ses données
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/push-data
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : Licences (CC0 pour 4HHB, CC BY 4.0 pour UniProt P68871) et numérotation 7/6 du variant de la drépanocytose reprises de la leçon ; non vérifiées dans PDB/UniProt.

### 34 : S'inspirer d'autres scientifiques : comment ils repoussent les limites
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/how-other-scientists-push-the-limits
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : Chiffres (950 agents, 21 h, 200 000 → 20, ~10 %) repris de la leçon ; billets sources non ouverts.

### 35 : Comprendre ce qu'est un benchmark
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/learn-what-a-benchmark-is ; https://arxiv.org/abs/2311.12022
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : GPQA (448 questions, experts à 65 %) vérifié sur arxiv.org/abs/2311.12022 (65 %, ou ~74 % après exclusion d'erreurs identifiées). LAB-Bench (>2 400), SciCode (80 problèmes, 16 domaines) et BixBench (>50 analyses, ~300 questions) repris de la leçon uniquement.

### 36 : Construire un petit benchmark à partir de son travail
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/build-a-small-benchmark
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 37 : L'exécuter deux fois
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/run-your-benchmark-twice
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 38 : Décider ce que chaque score changerait
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/decide-what-each-score-would-change
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : aucun identifié ; contenu limité aux faits de la page de leçon.

### 39 : S'inspirer d'autres scientifiques : les benchmarks qu'ils ont construits
- Source lue : https://academy.claude.com/courses/ai-fluency-for-scientists/benchmarks-other-scientists-built
- Questions : 6 (VERIFIED : 6, FIXED : 0 identifié individuellement, REMOVED : voir note de méthode ; 5 avant)
- Doutes restants : Chiffres (120 demandes, >90 %, 99 questions, jusqu'à cinq experts) repris de la leçon ; billets sources non ouverts.

