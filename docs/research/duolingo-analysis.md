# Analyse de Duolingo : mécaniques, UX, économie, rétention

Objectif : s'inspirer des **mécaniques et patterns UX uniquement** pour concevoir une app originale d'apprentissage des cours Claude Academy. Aucun code, asset, marque, mascotte ni texte de Duolingo n'est repris.

Date de l'étude : 2026-12-16.

## 0. Méthode, sources et limites

Légende de fiabilité, appliquée à chaque affirmation :
- **[P: url]** source publique consultée pendant cette étude.
- **[O]** observé directement (ici : métadonnées du paquet Store installé).
- **[K]** connaissance du modèle, non vérifiée en session. À considérer comme hypothèse.

Limites rencontrées :
- Le Help Center (support.duolingo.com) redirige (301) vers `https://www.duolingo.com/help`, page vide pour un fetch automatisé. Les règles exactes (tailles de zones de ligue, prix en gems, quotas) n'ont donc pas pu être lues à la source. Elles sont marquées [K] ou signalées comme non vérifiées.
- Le blog Duolingo n'a fourni que certains articles (streak, friend streak, path, Birdbrain, notifications, HLR). Pas d'article first-party sur les ligues trouvé.
- Le navigateur Chrome n'a pas été piloté : l'UI web observée l'est seulement via les articles et la connaissance du modèle. Toute description visuelle est [K] sauf mention contraire.
- Les règles bougent vite (hearts devenus "energy" selon Wikipedia ; Max fusionné dans Super fin 2026). Toute valeur numérique de l'économie est à revérifier avant de s'y référer.

### 0.1 App Store Windows installée [O]

Lecture de `Get-AppxPackage *duolingo*` et de `AppxManifest.xml` (lisible) :
- Nom : `D5EA27B7.Duolingo-LearnLanguagesforFree`, version **1.178.3.0**, éditeur Duolingo Inc., signature Store, architecture neutre.
- C'est un **PWA empaqueté** : `uap10:HostId="PWA"`, dépendance `HostRuntimeDependency` sur `Microsoft.MicrosoftEdge.Stable`. Paramètres : `--display-mode=standalone`, `start-url=https://duolingo.com/`, fallback `https://duolingo.com/`.
- Capacité unique : `runFullTrust` (standard pour l'hôte PWA Edge). Aucune capacité particulière (pas de notifications natives déclarées dans le manifeste ; les push web passent par le navigateur) [O].
- Dossier d'installation : seuls `Images`, `AppxBlockMap.xml`, `AppxManifest.xml`, `AppxSignature.p7x`, `resources.pri` sont listés. **Il n'y a pas de code natif : l'app Windows est la web app duolingo.com dans une fenêtre Edge.** Aucun asset n'a été extrait, copié ni déchiffré, aucune ACL modifiée.
- Conséquence pour nous : toute l'expérience Windows = la web app. Une PWA bien faite suffit pour une cible desktop + mobile (service worker, mode standalone, push web).

## 1. Architecture de l'information et navigation

### 1.1 Hiérarchie du contenu
- **Cours -> sections -> unités -> niveaux (nœuds) -> leçons/exercices.** Depuis le 1er novembre 2022, la home est un **chemin linéaire (path)** unique, qui a remplacé l'arbre de compétences avec couronnes [P: https://blog.duolingo.com/new-duolingo-home-screen-design/].
- Chaque nœud = un niveau, équivalent à un ancien "niveau de couronne" d'une compétence. Le tap ouvre une popup décrivant le sujet. Des sessions de practice et des Stories sont intercalées sur le chemin [P: même source].
- Unités : petits groupes avec un **guidebook** (astuces) et un objectif de communication ("get directions" au lieu de "City 3") [P: même source].
- Anciennement 5 niveaux de couronne + niveau **Legendary** par compétence ; sur le path, le statut Legendary d'une unité s'applique quand ses défis Legendary sont terminés, et il se transfère si plus de 50 % des niveaux de l'unité viennent de compétences déjà Legendary [P: même source].
- Icônes de nœuds : étoile, livre ouvert (Stories), micro, haltère (practice), caméra vidéo, casque (DuoRadio) [P: https://blog.duolingo.com/duolingo-101-how-to-learn-a-language-on-duolingo].
- Les "sections" servent de grands jalons (l'article 101 cite "five sections" comme repère de résultats sans les définir) [P: même source]. Mappage CEFR par section : [K].
- Échelle : plus de 100 cours dans plus de 40 langues [P: article 101].

### 1.2 États d'un nœud [K, non vérifié en session]
Verrouillé (gris), disponible (couleur pleine, le prochain a un halo/étiquette "Start"), terminé (doré/étoilé), niveaux de maîtrise visibles par anneau/étoiles, coffre (chest) et nœuds de bonus. Les noms et visuels exacts sont à ne pas copier.

### 1.3 Navigation principale [K sauf mention]
Barre inférieure sur mobile, rail latéral sur desktop : Learn (path), Practice/Hub, Leagues (ligues), Quests (coffre), Profile, Shop. Le Feed (cloche) montre les activités des amis [P: article 101]. L'onglet Quests contient défis mensuels et Friends Quest [P: article path]. Le score Duolingo apparaît près de l'icône du drapeau après l'unité 1 [P: article 101].
- En tête : drapeau/cours, streak, gems, hearts/energy en indicateurs permanents (le "HUD").

### 1.4 Placement
- Le débutant choisit un départ au début ou un **test de placement** qui saute des unités. Le placement **ne peut pas être annulé** [P: article 101].

## 2. Flux d'une leçon pas à pas

Les valeurs ci-dessous sont [K] sauf mention : le Help Center n'a pas été lisible.

1. **Entrée** : tap sur le nœud, écran d'amorçage (ex. "Start +X XP").
2. **Session** : environ 10 à 20 exercices ; durée typique 3 à 5 minutes [K]. Les exercices sont choisis par le **Session Generator** parmi un pool, filtrés par Birdbrain pour être "à la bonne difficulté pour ce learner" [P: https://blog.duolingo.com/learning-how-to-help-you-learn-introducing-birdbrain/].
3. **Barre de progression** en haut, avec croix de sortie (confirmation de perte de progression).
4. **Boucle exercice** : consigne -> réponse -> bouton "Vérifier" -> **barre de feedback** (verte si correct, rouge si faux avec la bonne réponse) -> "Continuer". Le feedback arrive immédiatement, avec son/animation courte.
5. **Types d'exercices [K]** (liste non exhaustive) et correction :
   - Choix multiple / sélection d'image : correct = option unique.
   - Traduction par mots à assembler (word bank) : comparaison à un ensemble de réponses acceptées.
   - Traduction par saisie libre : normalisation + tolérance aux fautes de frappe, correction "presque juste" signalée.
   - Association de paires (matching) : toutes les paires, erreurs comptées.
   - Écoute / dictée, prononciation (micro) : reconnaissance vocale, seuil de score.
   - Compléter la phrase, tap-the-pair, lecture avec Stories.
6. **Aide** : indice par tap sur un mot (tooltip de traduction), lien vers le guidebook de l'unité [K].
7. **Combo dans la leçon** : suite de réponses correctes qui augmente un bonus XP (visible par un message ou une flamme) [K].
8. **Erreurs** : les exercices ratés sont **réinsérés en fin de leçon** pour être refaits [K, comportement connu mais non vérifié ici]. Avec le système hearts, une erreur coûte un cœur [P: article 101].
9. **Fin de leçon** : écran de récap (XP gagnés, précision, temps), puis la **séquence de célébrations** [K] : XP -> streak (animation flamme + calendrier de la semaine) -> progression du quest du jour -> éventuels coffres/gems -> mise à jour du path (nœud passe en doré) -> suggestion de la suite ou proposition d'abonnement/notifications (à ne pas copier si invasive).
10. **Séquencement** : une récompense par écran, plein écran, "Continuer" unique. Chaque écran est court.

## 3. Économie

### 3.1 XP [P: article 101]
- XP gagnés via leçons, Stories, practice, défis chronométrés, avec bonus occasionnels (heure du jour, jalons). Pas de barème publié dans l'article. Ordre de grandeur couramment cité : environ 10 XP par leçon [P: résumé tiers via recherche, à confirmer].
- Rôle : classement de ligue + objectif quotidien + "niveau de profil".

### 3.2 Gems [P: article 101, Wikipedia https://en.wikipedia.org/wiki/Duolingo]
- Monnaie de la boutique, achetable ou gagnée (ligue, quests, coffres). Dépenses : Streak Freeze, remplissage de hearts/energy, boosts de timer.
- Prix : "un Streak Freeze à 200 gems" cité par une revue tierce [P: résultat de recherche, non confirmé officiellement]. Reste des valeurs : [K].

### 3.3 Hearts -> energy
- Règle historique (article 101) : -1 coeur par exercice raté ; après 5 erreurs, on doit passer par une leçon de practice pour en regagner ; achat par gems ; illimité pour abonnés [P: article 101].
- Wikipedia indique que l'abonnement donne "unlimited energy (formerly hearts)" [P: Wikipedia]. Une source tierce mentionne un passage à un système d'énergie annoncé en juillet 2025 [P: androidauthority via recherche, non confirmé first-party]. Le nombre de cœurs max (5), la régénération (1 cœur toutes les ~4 h) et le coût de refill (~350 gems) sont [K, non vérifiés].
- Controverse : les hearts/energy sont l'un des mécanismes les plus critiqués (frustration, pression d'achat). **À ne pas copier**, voir §10.

### 3.4 Streak [P: https://blog.duolingo.com/improving-the-streak]
- Compte les jours consécutifs avec **au moins une leçon** terminée. Auparavant il fallait atteindre l'objectif quotidien ; la séparation (streak = 1 leçon ; objectif quotidien suivi à part) a été testée en A/B :
  - rétention J14 : +3,3 %
  - apprenants actifs/jour : +1 %
  - apprenants quotidiens avec streak : +10,5 % en 20 jours
  - nouveaux apprenants avec streak : +19 %
  - contrepartie : moins d'objectifs quotidiens atteints.
- Les apprenants avec un streak de 7+ jours ont **2,4 fois** plus de chances de revenir le lendemain [P: même source].
- Un peu plus de la moitié des apprenants quotidiens ont un streak 7+, contre un tiers un an plus tôt [P: même source].
- Streak Freeze : achat en gems, protège un jour manqué ; abonnés ont des freezes supplémentaires [P: article 101]. Réparation de streak (repair) et wagers (paris de streak) existent [K ; le wager est mentionné comme condition d'éligibilité de templates dans l'article notifications, P: https://blog.duolingo.com/hi-its-duo-the-ai-behind-the-meme/].
- Jalons : visualisations à 7, 30, 100, 365 jours [K]. Calendrier, animations, freezes, récompenses de streak sont des itérations citées [P: https://www.lennysnewsletter.com/i/104096876/the-streak-vector].
- **Friend Streak** : jusqu'à 5 amis ; aucune interaction obligatoire ; avoir au moins un friend streak = +22 % de chance de faire sa leçon du jour ; 57 % des utilisateurs ont au moins un ami ; plafond à 5 choisi par les données ; premier prototype local sans backend [P: https://blog.duolingo.com/product-lessons-friend-streak/].

### 3.5 Ligues [P: Wikipedia ; détails K]
- Groupes d'environ **30** utilisateurs, classés par XP de la semaine [P: Wikipedia, revue tierce].
- Dix tiers : Bronze, Silver, Gold, Sapphire, Ruby, Emerald, Amethyst, Pearl, Obsidian, Diamond [P: Wikipedia].
- Cycle hebdomadaire ; les meilleurs montent, les derniers descendent. Tailles exactes des zones de promotion/relégation (ex. top 10 promus, 5 derniers relégués) : [K, non vérifié].
- Résultat mesuré : le temps d'apprentissage a augmenté de **17 %**, et les apprenants très engagés ont triplé [P: Lenny's, Mazal].

### 3.6 Quests, défis, coffres, succès
- Quêtes quotidiennes (ex. "gagner 50 XP", "3 leçons parfaites"), défis mensuels (badges), Friends Quest : accessibles via l'onglet à icône de coffre [P: article path]. Récompenses en gems/XP boost via coffres : [K].
- Badges/achievements pour objectifs spécifiques [P: Wikipedia].
- Duolingo Score (mesure de progression du cours) [P: article 101].

## 4. Science de l'apprentissage

- **Répétition espacée** : à son lancement en 2012, Duolingo utilisait un système type Leitner (demi-vie doublée si correct, divisée par deux si erreur), puis a introduit la **Half-Life Regression** : probabilité de rappel p = 2^(-Δ/h), h prédit par régression sur l'historique de l'apprenant avec chaque mot [P: https://blog.duolingo.com/how-we-learn-how-you-learn/].
- Évaluation : plus de 12 millions de sessions ; erreur moyenne absolue 0,13, environ moitié de Leitner ; A/B secret : sessions de practice +9,5 %, leçons +1,7 %, activité globale +12 % [P: même source]. Article scientifique : Settles & Meeder, ACL 2016 ; code/données sur GitHub (duolingo/halflife-regression) [P: même source].
- **Birdbrain** : estime la connaissance de chaque apprenant et la difficulté de chaque exercice pour prédire la réussite ; alimente le Session Generator. Déploiement mars 2020, environ 5 % des leçons personnalisées en juillet, plus de 20 % en octobre 2020 [P: https://blog.duolingo.com/learning-how-to-help-you-learn-introducing-birdbrain/]. Le modèle exact (Elo/IRT) n'est pas décrit dans l'article ; l'hypothèse d'un modèle de type Elo est [K].
- **Practice et révision d'erreurs** : chaque unité inclut des leçons de practice personnalisées sur le contenu à réviser et les erreurs passées ; les abonnés ont un Practice Hub (erreurs, écoute, parole, matching) [P: article 101].
- **Placement** : saute des unités, irréversible [P: article 101].
- **Limites** : la littérature critique l'efficacité de la gamification quand elle pousse à optimiser l'XP plutôt que l'apprentissage [P: Wikipedia évoque tricherie/stratégies contraires à l'apprentissage].

## 5. Rétention et automatisation

### 5.1 Modèle de croissance [P: Lenny's]
Utilisateurs répartis en buckets quotidiens : New, Current (actif aujourd'hui et dans les 6 jours précédents), Reactivated (retour après 7-29 jours), Resurrected (30+ jours). Les taux clés : CURR (rétention des utilisateurs courants), NURR, SURR. **CURR pèse environ 5 fois le second levier** sur le DAU. Résultats : DAU x4,5 en quatre ans ; CURR +21 % ; churn quotidien des meilleurs utilisateurs réduit de plus de 40 %. Échecs notés : compteur de coups (neutre), programme de parrainage (+3 % de nouveaux utilisateurs seulement).

### 5.2 Notifications [P: https://blog.duolingo.com/hi-its-duo-the-ai-behind-the-meme/ ; KDD 2020 Yancey & Settles]
- Rappels tirés d'un pool de templates personnalisés (langue, streak). Sélection passée d'aléatoire à un **bandit "sleeping/recovering"** qui apprend quel message mène à une leçon complétée ; contre l'effet de nouveauté, les messages récemment vus sont rétrogradés selon une courbe d'oubli ; contraintes d'éligibilité (ex. wager, lundi seulement).
- Échelle : environ 200 millions de rappels analysés sur 34 jours.
- Règle interne : **ne pas augmenter le volume sans forte justification** pour "protéger le canal" [P: Lenny's].
- Première grosse victoire : notification de sauvetage de streak tard le soir [P: Lenny's].
- Ton : humour, personnage insistant, mèmes (hors périmètre pour nous : pas de mascotte ni copie de ton).
- Autres canaux (widgets mobile, e-mails, notifications push) : existent [K].

### 5.3 Social
Feed d'amis, follow, encouragements, Friends Quest, Friend Streak [P: article 101, article friend streak].

### 5.4 Onboarding et paywall [K]
Choix de langue -> objectif/motivation -> niveau -> objectif quotidien -> première leçon **avant** la création de compte. Paywall proposé à la fin des leçons ou après onboarding, avec essai gratuit. Modèle freemium : abonnés payants 10,9 M (juin 2025), revenus 1,04 Md$ (2025) [P: Wikipedia]. Le détail du tunnel est [K].

## 6. UI/UX

Tout ce qui suit est [K], non observé en session (navigateur non piloté).
- **Grille** : colonne centrale unique d'environ 400-600 px pour le contenu ; rail latéral sur desktop ; zones de tap généreuses (min 44-48 px).
- **Couleur** : fond clair neutre, couleurs saturées par rôle (vert = succès/avancer, rouge = erreur, jaune/or = récompense, bleu = info), boutons 3D avec bordure basse épaisse. Principe à retenir : **une couleur = un sens**, contraste élevé. Ne pas copier la palette ni le vert caractéristique.
- **Typo** : sans-serif arrondie, titres gras, lisibilité forte.
- **Iconographie** : illustrations plates, pictos de récompense (flamme, gem). Ne pas copier la flamme + mascotte.
- **Motion/son/haptique** : micro-animations de feedback, sons de succès/erreur, vibrations à la validation sur mobile. À rendre désactivables.
- **États vides** : illustrations amicales avec un seul CTA.
- **Accessibilité** : modes d'exercices alternatifs (désactivation écoute/parole), sous-titres ; conformité WCAG à auditer (non vérifiée ici).

## 7. Adaptation à l'étude de Claude / IA

Ce qu'on garde : boucle courte, feedback immédiat, répétition espacée, objectif quotidien doux, progression visible, social léger.

Ce qu'on adapte (cours Claude Academy) :
- **Cartes de concept** (recto/verso, définition courte + exemple) au lieu de la traduction.
- **Questions de scénario** : "Un utilisateur demande X, quel prompt/outil convient ?" avec explication de la mauvaise réponse.
- **Lecture de code** : choisir ce que fait un extrait (appel API, tool use, JSON), repérer l'erreur.
- **Association** : concept <-> définition, outil <-> usage.
- **Ordonnancement** : remettre dans l'ordre les étapes d'un workflow agent.
- **Jauge de préparation à l'examen officiel** : estimation par domaine, calculée à partir de la probabilité de rappel (modèle simple type demi-vie) et de la couverture ; affichée avec marge d'incertitude, jamais présentée comme garantie de réussite.
- **Révision d'erreurs** : file d'erreurs rejouée avec espacement.

Ce qu'on abandonne : hearts/energy punitifs, ligues compétitives au départ, streak anxiogène, paywalls agressifs, mascotte à pression émotionnelle, exercices de prononciation, notifications culpabilisantes.

## 8. Fonctionnalités priorisées

**MVP** : parcours linéaire de leçons (path simplifié), 5 types d'exercices (choix, vrai/faux scénario, association, lecture de code, ordre), barre de feedback, XP, streak avec jour de grâce, objectif quotidien, file de révision d'erreurs, stockage local, PWA hors ligne.

**v1** : répétition espacée (demi-vie par concept), jauge de préparation par domaine, quêtes quotidiennes légères, badges, test de placement (réversible), mode "examen blanc", notifications locales opt-in avec fréquence plafonnée.

**Plus tard** : défis entre amis sans classement obligatoire, ligues optionnelles en équipe, génération d'exercices adaptatifs (Birdbrain-like), synchronisation multi-appareils, widgets, e-mail récap hebdomadaire.

## 9. Risques et anti-patterns à ne pas répliquer

- Mécanique de perte punitive (hearts/energy qui bloquent l'apprentissage) et pression à l'achat [P: critiques via recherche ; Wikipedia sur gamification contre apprentissage].
- Streak anxiogène, notifications culpabilisantes, sauvetage payant : préférer le non-punitif et le choix de l'utilisateur.
- Optimisation de l'XP au lieu de la compréhension (farming, tricherie) [P: Wikipedia].
- Dark patterns de paywall : fausses échelles de rareté, essai qui se renouvelle sans rappel, boutons de refus cachés [K, pratiques générales dénoncées].
- Faux sentiment de maîtrise : la jauge d'examen doit être calibrée et prudente.
- Plagiat de marque : pas de mascotte, couleurs, noms ("Duo", "streak freeze", "league" tel quel avec même habillage), textes ou sons.
- Volume de notifications : plafonner (principe "protect the channel", P: Lenny's).
- Contenu : exactitude des questions Claude Academy à valider avec les cours officiels ; ne pas inventer de questions d'examen.

## 10. Tableau : mécanique -> notre adaptation (noms originaux, chiffres)

Les chiffres de la colonne droite sont **nos propositions initiales**, pas des valeurs Duolingo.

| Mécanique source | Notre adaptation (nom original) | Valeurs proposées |
|---|---|---|
| Path (sections/unités/nœuds) | **Sentier des domaines** : domaines d'examen -> modules -> étapes | 5-6 domaines, 4-8 modules par domaine, 6-10 étapes par module |
| Leçon (10-20 exercices) | **Sprint** : session courte | 8 exercices, 3-4 min |
| Barre de feedback | **Verdict** : explication systématique, correcte ou non | 1-2 phrases, lien vers le concept |
| XP | **Points de maîtrise (PM)** | 10 PM par sprint, +5 pour sprint sans faute |
| Gems | **Pas de monnaie payante** ; "Jetons de pause" gagnés | 1 jeton / 7 jours de pratique |
| Hearts/energy | **Supprimé** ; remplacé par rejeu des erreurs en fin de sprint | 0 blocage ; erreurs rejouées 1 fois |
| Streak | **Cadence** : jours actifs, tolérance | 1 sprint/jour ; 1 jour de grâce par semaine ; pas de perte brutale |
| Streak Freeze | **Jeton de pause** (cf. ci-dessus) | max 2 stockés |
| Friend Streak | **Duo d'étude** (optionnel) | max 3 partenaires |
| Ligues | **Cohortes hebdo coopératives** (phase ultérieure) | 10-15 pers., objectif collectif, pas de relégation |
| Quêtes quotidiennes | **Missions du jour** | 3 missions : 1 sprint, 1 révision, 1 scénario |
| Défis mensuels / badges | **Jalons de domaine** + badge | 1 badge par domaine terminé, 1 badge à 80 % de maîtrise |
| Coffres | **Pas de coffre aléatoire** ; récompense déterministe | affichage de la progression, pas de loterie |
| Répétition espacée (HLR) | **Mémoire vive** : demi-vie par concept | demi-vie initiale 1 jour, x2 si correct, /2 si faux (Leitner simplifié) |
| Birdbrain/Session Generator | **Choix du prochain sprint** par difficulté estimée | score Elo simple par concept (init 1000) ; difficulté cible 70-80 % de réussite |
| Placement | **Sondage d'entrée** (réversible) | 20 questions, ajuste le point de départ ; modifiable |
| Practice/mistake review | **Atelier d'erreurs** | file d'erreurs, rappel à J+1, J+3, J+7 |
| Notifications bandit | **Rappel unique doux** opt-in | max 1/jour, plage horaire choisie, ton neutre |
| Duolingo Score | **Jauge de préparation à l'examen** | 0-100 %, par domaine, avec incertitude affichée ; seuil "prêt" à 85 % (à calibrer) |
| Paywall | **Pas de paywall au MVP** | cours gratuits ; si monétisation, essai clair et résiliation visible |
| Séquence de célébrations | **Écran de fin de sprint** en 3 étapes | PM -> cadence -> mission, sauter possible |

## Annexe : sources

- Manifeste de l'app Windows installée [O] (`AppxManifest.xml`).
- https://blog.duolingo.com/how-we-learn-how-you-learn/
- https://blog.duolingo.com/improving-the-streak
- https://blog.duolingo.com/product-lessons-friend-streak/
- https://blog.duolingo.com/hi-its-duo-the-ai-behind-the-meme/
- https://blog.duolingo.com/learning-how-to-help-you-learn-introducing-birdbrain/
- https://blog.duolingo.com/new-duolingo-home-screen-design/
- https://blog.duolingo.com/duolingo-101-how-to-learn-a-language-on-duolingo
- https://www.lennysnewsletter.com/i/104096876/the-streak-vector
- https://en.wikipedia.org/wiki/Duolingo
- Settles & Meeder, ACL 2016 ; Yancey & Settles, KDD 2020 (cités via les articles ci-dessus).
