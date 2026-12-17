# 02 - Le conducteur (ETG) : fiche de recherche

Date de la recherche : 2026-12-17. Périmètre : état physique/psychologique, alcool, drogues, médicaments, vue, vigilance, distraction, nuit, positionnement, ceinture, courtoisie, vitesse et perception, aptitude médicale.

## Sources et abréviations

Codes de lecture : **V** = vérifié sur texte primaire lu en entier ; **V-ext** = vérifié sur un extrait/snippet de résultat de recherche, page non relue en entier ; **NON VÉRIFIÉ** = source secondaire ou officielle non accessible.

| Code | Source | URL | Date source |
|---|---|---|---|
| CDR | Code de la route, base Légifrance consolidée 2026-11-26 (via `scripts/legi.mjs`) | https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006074228 | consolidé 2026-11-26 |
| G26 | DSR, « Le guide du bon conducteur en voiture » (cite ONISR bilan 2025) | https://www.securite-routiere.gouv.fr/sites/default/files/2026-07/nv_guide_bon_conducteur-exe_bd.pdf | dépôt 2026-07 (date interne absente) |
| G24 | DSR, « Le guide du bon conducteur » (ONISR bilan 2023) | https://www.securite-routiere.gouv.fr/sites/default/files/2024-09/dsr_guide_bon_conducteur.pdf | dépôt 2024-09 |
| ALC23 | DSR, « L'alcool et la conduite : prenez la mesure du risque » | https://www.securite-routiere.gouv.fr/sites/default/files/2024-03/depliant_alcool-conduite-070823.pdf | sept. 2023 |
| DRO21 | DSR, « Drogues au volant : connaissez-vous les risques ? » | https://www.securite-routiere.gouv.fr/sites/default/files/2024-03/sr_drogues_2022_bd.pdf | oct. 2021 |
| VUE26 | DSR, « Au volant, bien voir, c'est la vie » | https://www.securite-routiere.gouv.fr/sites/default/files/2026-04/depliant_vue.pdf | févr. 2026 |
| SP-ALC | service-public.gouv.fr, Alcool au volant (F2881) | https://www.service-public.gouv.fr/particuliers/vosdroits/F2881 | vérifié 27 août 2026 |
| SP-STUP | service-public.gouv.fr, Stupéfiants au volant (F2886) | https://www.service-public.gouv.fr/particuliers/vosdroits/F2886 | vérifié 27 août 2026 |
| SP-SUSP | service-public.gouv.fr, Suspension administrative du permis (F14836) | https://www.service-public.gouv.fr/particuliers/vosdroits/F14836 | vérifié 12 oct. 2026 |
| SP-PTS | service-public.gouv.fr, Barème des points retirés (F31551) | https://www.service-public.gouv.fr/particuliers/vosdroits/F31551 | vérifié 27 févr. 2026 |
| SP-TEL | service-public.gouv.fr, actualité « Téléphone au volant : suspension » (A19086) | https://www.service-public.gouv.fr/particuliers/actualites/A19086 | publié 8 oct. 2026 |

Limites : securite-routiere.gouv.fr (pages HTML) est rendu en JavaScript et n'a pas pu être lu ; seuls les PDF officiels ont été lus. interieur.gouv.fr et legifrance.gouv.fr renvoient 403 aux robots (Légifrance remplacé par `legi.mjs`). ANSM/Légifrance (arrêté pictogrammes) non lus directement.

## 1. Alcool

| # | Fait | Valeur exacte | Réf. | Source URL | Date source |
|---|---|---|---|---|---|
| 1 | Limite générale | Interdit si >= 0,50 g/L sang ou >= 0,25 mg/L air expiré (« autres conducteurs ») | CDR R234-1 I 2° (V) ; G26 | G26 ; CDR | 2026-11-26 |
| 2 | Limite permis probatoire / apprentissage (AAC, conduite supervisée) / EAD / transport en commun | >= 0,20 g/L sang ou >= 0,10 mg/L air | CDR R234-1 I 1° (V) ; ALC23 | CDR ; ALC23 | 2026-11-26 |
| 3 | Piège de rédaction G26 | G26 écrit « inférieure à 0,2 g/L » pour probatoire (limite autorisée) ; le code écrit « égale ou supérieure à 0,20 » = infraction. Même seuil, formulations inverses | G26 p.6 ; R234-1 | G26 | 2026 |
| 4 | Conducteur novice = « zéro verre » | « 0,2 g, c'est zéro verre d'alcool, limite dépassée dès le premier verre » | ALC23 (V) | ALC23 | sept. 2023 |
| 5 | Qualification 0,5 à <0,8 g/L | Contravention de 4e classe ; amende forfaitaire 135 € (minorée 90 €) ; immobilisation possible ; suspension jusqu'à 3 ans ; 6 points | CDR R234-1 (V) ; G26 ; SP-ALC | SP-ALC | 27 août 2026 |
| 6 | Maximum de l'amende 4e classe | 750 € (V-ext via SP-ALC en anglais) | SP-ALC | SP-ALC | 27 août 2026 |
| 7 | Délit alcool >= 0,8 g/L (0,40 mg/L air) | **3 ans d'emprisonnement et 9 000 € d'amende** (depuis 2026-08-19) ; points : réduction de la moitié du maximum = 6 points | CDR L234-1 I et IV (V) | CDR ; SP-ALC | 2026-11-26 |
| 8 | CHANGEMENT : l'ancien chiffre « 2 ans / 4 500 € » est périmé | G26 (2026) et G24 donnent encore 2 ans/4 500 € ; le code consolidé et SP disent 3 ans/9 000 €. Retenir le code | CDR L234-1 vs G26 | CDR ; G26 | 2026 |
| 9 | Refus de vérification alcool | Délit : 3 ans et 9 000 € ; 6 points ; suspension jusqu'à 3 ans ; annulation jusqu'à 3 ans | CDR L234-8 (V) | CDR | 2026-11-26 |
| 10 | Ivresse manifeste | Délit : 3 ans et 9 000 € ; 5 ans et 15 000 € si cumulée avec stupéfiants ; 6 points | CDR L237-1 I 1° (V) | CDR | 2026-11-26 |
| 11 | Peines complémentaires délit alcool | Suspension jusqu'à 5 ans (non limitable à l'activité pro), annulation jusqu'à 5 ans, stage à ses frais, confiscation, EAD jusqu'à 5 ans | CDR L234-2 (V) | CDR | 2026-11-26 |
| 12 | Homicide routier avec alcool >= 0,8 g/L | Jusqu'à 7 ans et 100 000 € (blessures >3 mois ITT : 5 ans/75 000 € ; <= 3 mois : 3 ans/45 000 €) | SP-ALC (V) ; loi n° 2025-622 du 9 juillet 2025 | SP-ALC | 27 août 2026 |
| 13 | Un verre « standard » | 3 cl whisky 40° + soda = 10 cl vin 12° = 25 cl bière 5° = 2,5 cl anisé 45° : mêmes ~10 g d'alcool, +0,25 g/L en moyenne (varie sexe/âge/corpulence) | G26 ; ALC23 (V) | ALC23 | sept. 2023 |
| 14 | Verre à domicile | Doses plus importantes qu'au bar | G26 ; ALC23 | G26 | 2026 |
| 15 | Élimination | 0,10 à 0,15 g/L par heure en moyenne ; aucune « recette » (café, douche, sport) n'accélère | ALC23 (V) | ALC23 | sept. 2023 |
| 16 | Pic d'alcoolémie | ALC23 : 30 min à jeun, 1 h pendant un repas. **G26 dit « 1/2 heure après une absorption au cours d'un repas »** : incohérence entre deux documents officiels. Retenir ALC23, signaler à relire | ALC23 ; G26 | ALC23 ; G26 | 2023 ; 2026 |
| 17 | Effets dès 0,5 g/L | Champ visuel rétréci ; relief/profondeur/distances modifiés ; sensibilité accrue à l'éblouissement ; vigilance et résistance à la fatigue en baisse ; coordination perturbée ; risques sous-estimés et capacités surestimées | ALC23 (V) | ALC23 | sept. 2023 |
| 18 | Part des accidents mortels | « Près de 30 % » dus à une prise excessive d'alcool ; « plus de 1 000 morts/an » avec un conducteur au-dessus des limites | ALC23 (V) | ALC23 | sept. 2023 |
| 19 | Sanctions listées dans ALC23 | « amende de 200 € » (différente du forfait 135 €) : à ne pas utiliser en question | ALC23 | ALC23 | sept. 2023 |
| 20 | Éthylotests en vente | Commerces de boissons à emporter : éthylotests en vente ; discothèques/bars de nuit : mise à disposition | ALC23 (V) | ALC23 | sept. 2023 |
| 21 | EAD (éthylotest antidémarrage) | Bloque le démarrage au-delà du taux autorisé ; peut être imposé par préfet ou juge ; limite 0,2 g/L pour ces conducteurs | G26 ; R234-1 | G26 | 2026 |
| 22 | Délai de décision après rétention du permis | Préfet : 72 h ; 120 h si vérifications alcool/stupéfiants ; à défaut le permis est rendu | CDR L224-2 I (V) | CDR | 2026-11-26 |
| 23 | Durée de suspension préfectorale | Maximum 6 mois ; 1 an pour alcool, stupéfiants, accident corporel/mortel, refus d'obtempérer ; doublé pour conducteur professionnel de transport de personnes | CDR L224-2 II (V) ; SP-SUSP | SP-SUSP | 12 oct. 2026 |
| 24 | Valeurs de risque d'accident mortel (x2 à 0,5 ; x10 à 0,8 ; x35 à 1,2 g/L) | **NON VÉRIFIÉ** : snippet de recherche, deux fiches DSR se contredisent (x5 à 0,7 g/L) | - | - | - |
| 25 | « Champ visuel réduit jusqu'à 30 % » et « temps de réaction 1,5 s avec alcool » | **NON VÉRIFIÉ** : snippets secondaires | - | - | - |

## 2. Drogues, stupéfiants, médicaments

| # | Fait | Valeur exacte | Réf. | Source URL | Date source |
|---|---|---|---|---|---|
| 26 | Délit stupéfiants | **3 ans et 9 000 €** ; avec alcool caractérisé : 5 ans et 15 000 € (depuis 2026-08-19) | CDR L235-1 I (V) ; SP-STUP | CDR ; SP-STUP | 27 août 2026 |
| 27 | CHANGEMENT : « 2 ans/4 500 € » périmé | G26, G24 et DRO21 donnent encore 2 ans/4 500 € (et 3 ans/9 000 € avec alcool) ; le code consolidé dit 3 ans/9 000 € | CDR vs G26/DRO21 | CDR | 2026-11-26 |
| 28 | Points stupéfiants | Seul : 6 (moitié du maximum) ; avec alcool : 9 (trois quarts) | CDR L235-1 IV (V) ; SP-STUP ; SP-PTS | SP-PTS | 27 févr. 2026 |
| 29 | Seuil de quantité | Aucun : « l'interdiction s'applique quelle que soit la quantité » | SP-STUP (V) | SP-STUP | 27 août 2026 |
| 30 | Peines complémentaires | Suspension jusqu'à 5 ans (non limitable), annulation jusqu'à 5 ans, stage à ses frais, confiscation (obligatoire si alcool) | CDR L235-1 II (V) | CDR | 2026-11-26 |
| 31 | Dépistage | Salivaire en premier ; obligatoire après accident mortel/corporel ; possible sans accident ni infraction ; confirmation par prélèvement ; contre-expertise sanguine à demander sous 5 jours | SP-STUP (V) ; DRO21 | SP-STUP | 27 août 2026 |
| 32 | Détectable longtemps | « Plusieurs heures, voire plusieurs jours » après la prise | DRO21 (V) | DRO21 | oct. 2021 |
| 33 | Risques x cannabis | Cannabis seul : risque d'accident mortel x2 ; cannabis + alcool : **x29** (G26, DRO21, ALC23). G24 disait x14 : périmé | G26 ; DRO21 | G26 | 2026 |
| 34 | Part des accidents | « Plus de 700 morts/an, 1 accident mortel sur 5 » avec conducteur ayant pris des drogues | DRO21 (V) | DRO21 | oct. 2021 |
| 35 | Effets par produit | Cannabis : somnolence, coordination ralentie, temps de réaction allongé, vue/ouïe diminuées ; ecstasy : masque la fatigue, fausse maîtrise ; cocaïne : conduite agressive, baisse d'attention ; opiacés : baisse d'attention, décision lente ; hallucinogènes : troubles de perception, panique | DRO21 (V) | DRO21 | oct. 2021 |
| 36 | Assurance | Après accident sous stupéfiants : réparations du véhicule non prises en charge, garanties complémentaires perdues, résiliation possible | G26 (V) | G26 | 2026 |
| 37 | Nouveau délit RIPOST | Loi n° 2026-798 du 18 août 2026, art. L237-1 : conduire après consommation manifeste de substances psychoactives d'une liste fixée par décret (3 ans/9 000 €) ; décret de liste **non vérifié publié** | CDR L237-1 (V) | CDR | 2026-11-26 |
| 38 | Suspension administrative sans conduite (cannabis) | Nouvelle cause annoncée par la loi RIPOST ; SP : « vers un nouveau cas de suspension... » ; périmètre exact **NON VÉRIFIÉ** | SP-SUSP | SP-SUSP | 12 oct. 2026 |
| 39 | Pictogrammes médicaments, 3 niveaux | Niveau 1 jaune « Soyez prudent » (conduite non remise en cause, rester vigilant) ; niveau 2 orange « Soyez très prudent » (peut remettre en cause la capacité, effets indésirables fréquents, limiter/adapter la conduite) ; niveau 3 rouge « Danger ! Ne pas conduire » (pendant la durée du traitement) | G26 (V) | G26 | 2026 |
| 40 | Niveau 3 : reprise | Avis d'un médecin pour reprendre la conduite (formule de la boîte) | V-ext (Vidal ; arrêté du 8 août 2008 modifié) | https://www.vidal.fr/medicaments/utilisation/prendre-traitement/medicaments-conduite-voiture/indications-emballages.html | NON VÉRIFIÉ officiel |
| 41 | Texte de référence pictogrammes | Arrêté du 8 août 2008 (art. R5121-139 CSP), modifié ; liste des substances par DCI en annexe, dernière mise à jour à confirmer sur ANSM/Légifrance | V-ext | https://www.legifrance.gouv.fr/affichTexte.do?cidTexte=JORFTEXT000019563838 | NON VÉRIFIÉ |
| 42 | Benzodiazépines = niveau 3 ; hydroxyzine = niveau 2 ; buspirone = niveau 1 | Selon Vidal ; liste 2017 (33 médicaments ajoutés, 16 relevés) | NON VÉRIFIÉ (source secondaire) | https://www.vidal.fr/actualites/21096-conduite-automobile-actualisation-de-la-liste-des-medicaments-a-risque-de-somnolence.html | NON VÉRIFIÉ |
| 43 | « 3,4 % des accidents mortels dus aux médicaments niv. 2-3 » | **NON VÉRIFIÉ** (secondaire) | - | - | - |
| 44 | Conduite après prise de médicaments : conseil | Lire la notice, vérifier le pictogramme, demander conseil à un pharmacien/médecin | G26 (V) | G26 | 2026 |

## 3. Fatigue, somnolence, vigilance, stress

| # | Fait | Valeur exacte | Réf. | Source URL | Date source |
|---|---|---|---|---|---|
| 45 | Pause en long trajet | « Pause de **10 à 20 minutes toutes les 2 heures**, même si vous êtes reposé » | G26 (V) | G26 | 2026 |
| 46 | Au premier signe de fatigue | S'arrêter et dormir **au moins une vingtaine de minutes** | G26 (V) | G26 | 2026 |
| 47 | Signes de fatigue | Bâillements, paupières lourdes, picotement des yeux, raidissement de la nuque, douleurs dans le dos, regard fixe | G26 (V) | G26 | 2026 |
| 48 | Autoroute | « 1 accident mortel sur 3 dû à la somnolence **ou à un manque d'attention** » (G26). G24 : « dû à la somnolence » seulement : formulation élargie en 2026 | G26 ; G24 | G26 | 2026 |
| 49 | Avant le départ | Partir reposé, respecter son rythme de sommeil, ne pas se fixer d'heure d'arrivée (tentation d'accélérer) | G26 (V) | G26 | 2026 |
| 50 | Stress et préoccupations | « Ne doivent pas prendre le volant avec vous » ; rester concentré, vigilant sur trajets quotidiens | G26 (V) | G26 | 2026 |
| 51 | Fatigue visuelle | « Évitez de conduire fatigué : vos yeux aussi ont besoin de repos » | VUE26 (V) | VUE26 | févr. 2026 |
| 52 | Obligation de comportement | Conducteur « prudent et respectueux », prudence accrue envers usagers vulnérables | CDR R412-6 I (V) | CDR | 2026-11-26 |
| 53 | Position et état de conduite | Doit se tenir « constamment en état et en position d'exécuter commodément et sans délai toutes les manœuvres » ; mouvements et champ de vision non réduits par passagers/objets/objets non transparents sur vitres ; amende 2e classe | CDR R412-6 II-III (V) | CDR | 2026-11-26 |
| 54 | Pauses toutes les 2 h : portée juridique | Recommandation (guide), pas une obligation du code | G26 | G26 | 2026 |

## 4. Distraction : téléphone, écrans, GPS

| # | Fait | Valeur exacte | Réf. | Source URL | Date source |
|---|---|---|---|---|---|
| 55 | Téléphone tenu en main | Interdit ; contravention 4e classe, forfait 135 € (90 € minoré), **3 points** | CDR R412-6-1 (V) ; G26 | CDR | en vigueur depuis 2020-05-21 |
| 56 | Dispositif à l'oreille | Interdit : écouteurs, oreillettes, casque, tout dispositif susceptible d'émettre du son (appel, musique, radio) ; exception : appareils correcteurs de surdité. Même sanction | CDR R412-6-1 al.2 (V) ; G26 | CDR | 2026-11-26 |
| 57 | Kit intégré (voiture/casque moto) | Autorisé mais déconseillé | G26 (V) | G26 | 2026 |
| 58 | Suspension judiciaire | Jusqu'à 3 ans (limitable à l'activité hors pro) | CDR R412-6-1 (V) | CDR | 2026-11-26 |
| 59 | CHANGEMENT 2026 : suspension administrative généralisée | SP : le préfet peut suspendre jusqu'à 6 mois sans autre infraction simultanée ; instruction du ministre de l'Intérieur du 29 sept. 2026 ; généralisée depuis le 5 oct. 2026 après test de 18 départements (indication presse/ministère, page ministère inaccessible) | SP-TEL (V) ; CDR L224-2, L224-7, L224-8 | SP-TEL | 8 oct. 2026 |
| 60 | Nuance code vs SP | L224-2 I 5° (suspension après rétention) vise le téléphone « commis simultanément » avec une autre infraction listée ; SP parle d'un pouvoir de suspension sans infraction simultanée. À présenter à l'élève en simple : « 135 €, 3 points, suspension possible » | CDR L224-2 ; SP-TEL | SP-TEL | 2026 |
| 61 | Risque téléphone | G26 : x3 le risque d'accident ; x23 si on lit/écrit un message. **G24 disait x4 : périmé** | G26 (V) | G26 | 2026 |
| 62 | Mode conduite | Android « Ne pas déranger » ; iPhone « Mode de concentration conduite » ; laisser un passager répondre | G26 (V) | G26 | 2026 |
| 63 | Écran dans le champ de vision | Interdit si l'appareil n'est pas une aide à la conduite/navigation ; contravention 5e classe, 3 points, saisie/confiscation | CDR R412-6-2 (V) | CDR | en vigueur depuis 2012-01-04 |
| 64 | GPS | Le programmer avant le départ, « en aucun cas en conduisant » (G24, repris dans le chapitre « véhicule ») | G24 (V) | G24 | 2024-09 |
| 65 | Aide au stationnement | Téléphone en main toléré uniquement hors véhicule, <= 6 m, pour contrôler la manœuvre | CDR R412-6-3 (V) | CDR | en vigueur depuis 2024-06-11 |
| 66 | Accident + téléphone | Rétention du permis possible si accident mortel/corporel et soupçon d'usage du téléphone tenu en main | CDR L224-1 6° (V) | CDR | 2026-11-26 |

## 5. Vue, audition, aptitude médicale

| # | Fait | Valeur exacte | Réf. | Source URL | Date source |
|---|---|---|---|---|---|
| 67 | Acuité visuelle permis léger | **>= 5/10e binoculaire** (avec lunettes/lentilles si besoin) | VUE26 (V) ; G26 | VUE26 | févr. 2026 |
| 68 | Champ visuel | Horizontal binoculaire **>= 120°**, et **20° vers le haut et le bas** | VUE26 (V) | VUE26 | févr. 2026 |
| 69 | Lunettes sur le permis | Mention obligatoire de conduire avec lunettes/lentilles ; garder une paire de lunettes de secours | VUE26 (V) | VUE26 | févr. 2026 |
| 70 | Contrôle de la vue | Conseillé tous les 5 ans après 45 ans, tous les 2 à 3 ans après 65 ans | VUE26 (V) | VUE26 | févr. 2026 |
| 71 | Test de dépistage | Page tenue à 4 m : si 2 lettres illisibles, vision < 5/10e | VUE26 (V) | VUE26 | févr. 2026 |
| 72 | Verres | Catégorie 4 (ski) fortement déconseillée ; verres trop foncés altèrent les couleurs | VUE26 (V) | VUE26 | févr. 2026 |
| 73 | Cataracte | Ne plus conduire tant que non opéré et sans acuité binoculaire > 5/10e | VUE26 (V) | VUE26 | févr. 2026 |
| 74 | Signaux d'alerte | Flou, éblouissement, dédoublement, déformation, ombres, taches | VUE26 (V) | VUE26 | févr. 2026 |
| 75 | Aptitude médicale | Commission médicale de la préfecture ; arrêté du 28 mars 2022 (liste des affections compatibles/incompatibles, annexe I groupe léger = permis B) ; détail de chaque affection **NON VÉRIFIÉ** | G26 (V) ; arrêté 28/03/2022 (V-ext) | https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000045464112 | 28 mars 2022 |
| 76 | Audition | Aucune valeur chiffrée trouvée dans les sources lues ; seule règle : appareils correcteurs de surdité exemptés de l'interdiction d'écouteurs (R412-6-1) | CDR R412-6-1 | CDR | 2026-11-26 |

## 6. Vitesse, perception, temps de réaction, nuit

| # | Fait | Valeur exacte | Réf. | Source URL | Date source |
|---|---|---|---|---|---|
| 77 | Temps de réaction de référence | 1 seconde (hypothèse du tableau officiel) | G26 (V) | G26 | 2026 |
| 78 | Distances (réaction + freinage = arrêt, décélération 7 m/s², chaussée sèche) | 50 km/h : 14 + 14 = 28 m ; 80 : 22 + 35 = 57 m ; 110 : 30 + 67 = 97 m ; 130 : 36 + 93 = 129 m | G26 (V) | G26 | 2026 |
| 79 | 90 km/h (calcul, non publié dans G26) | Réaction 25 m (90/3,6) | calcul | - | - |
| 80 | Distance de sécurité | Distance parcourue en **au moins 2 secondes** ; plus grande si vitesse plus élevée ; hors agglo, véhicules >3,5 t ou >7 m : au moins 50 m | CDR R412-12 I-II (V) | CDR | en vigueur depuis 2025-06-03 |
| 81 | Infraction aux distances | 4e classe, forfait 135 €, 3 points, suspension possible jusqu'à 3 ans | CDR R412-12 (V) ; G26 | CDR | 2026-11-26 |
| 82 | Autoroute | « 1 trait = danger, 2 traits = sécurité » (chevrons) | G26 (V) | G26 | 2026 |
| 83 | Vitesse et champ visuel | « Plus la vitesse augmente, plus votre champ visuel est réduit » ; le champ fonctionnel se rétrécit. Valeurs publiées DSR 2013 : environ 100° à 40 km/h, 45° à 100 km/h (V-ext) ; 30° à 130 km/h = Prévention Routière (association, NON VÉRIFIÉ officiel) | G26 ; VUE26 (V) | VUE26 | févr. 2026 |
| 84 | Poids de la vitesse | Au moins 30 % des accidents mortels ; -1 % de vitesse moyenne = -4 % d'accidents mortels | G26 (V) | G26 | 2026 |
| 85 | Feux de croisement | Éclairent la route sur au moins **30 m** sans éblouir | CDR R313-3 (V) ; G26 | CDR | en vigueur depuis 2020-08-26 |
| 86 | Feux de route | Éclairent au moins **100 m** ; à utiliser route non éclairée et sans autre véhicule | CDR R313-2 (V) ; G26 | CDR | en vigueur depuis 2020-08-26 |
| 87 | Nuit et distance d'arrêt | Dès 70 km/h, obstacle surgissant dans la zone éclairée par les feux de croisement : collision impossible à éviter | G26 (V) | G26 | 2026 |
| 88 | Nuit, perception | Contrastes/couleurs diminuent, relief perturbé, distances mal estimées : adapter la vitesse | VUE26 (V) | VUE26 | févr. 2026 |
| 89 | Éblouissement | Avec une bonne vue on n'est pas ébloui par les voitures ; gêné par les phares en sens inverse : ne plus conduire de nuit ; ne pas laisser les feux de route en croisement | VUE26 (V) | VUE26 | févr. 2026 |
| 90 | Conduite face à l'éblouissement | Regarder le bord droit de la chaussée (V-ext, page « Conduire la nuit » non lue) | V-ext | https://www.securite-routiere.gouv.fr/chaque-situation-sa-conduite/conduire-la-nuit | NON VÉRIFIÉ |
| 91 | Feux de brouillard arrière | Interdits par temps de pluie (très éblouissants) | G26 (V) | G26 | 2026 |
| 92 | Usagers vulnérables à la tombée de la nuit | Réduire la vitesse, redoubler de vigilance | G26 (V) | G26 | 2026 |
| 93 | Zone d'intervention | Réduire la vitesse à l'approche de la zone balisée, respecter la limitation jusqu'à la sortie | G26 (V) | G26 | 2026 |
| 94 | Excès de vitesse (rappel) | < 5 km/h hors agglo : 68 €, 0 point ; <5 km/h agglo : 135 €, 0 point ; 5 à <20 : 1 point ; 20 à <50 : 2 à 4 points ; >= 50 km/h : délit (G26 : 3 750 € max ; G24 : 1 500 € : divergence, hors périmètre) | G26 | G26 | 2026 |

## 7. Positionnement, réglages, ceinture, courtoisie, éco-conduite

| # | Fait | Valeur exacte | Réf. | Source URL | Date source |
|---|---|---|---|---|---|
| 95 | Avant de démarrer | Régler siège et rétroviseurs, mettre la ceinture (avant et arrière) | G26 (V) | G26 | 2026 |
| 96 | Ceinture obligatoire | Conducteur et passagers de tout véhicule à moteur dont le siège en est équipé | CDR R412-1 I (V) | CDR | en vigueur depuis 2018-09-18 |
| 97 | Sanction ceinture | 4e classe, forfait 135 € (90 € minoré, 375 € majoré) ; **3 points uniquement si c'est le conducteur** (passager majeur : amende seule) | CDR R412-1 III-IV (V) ; G26 | CDR | 2018-09-18 |
| 98 | Passager mineur | Le conducteur doit s'assurer que tout passager de moins de 18 ans est retenu (ceinture ou système de retenue) ; 135 € « pour chaque passager de moins de 18 ans non attaché » | CDR R412-2 I, IV (V) ; G26 | CDR | 2006-12-01 |
| 99 | Enfants | < 10 ans : système de retenue adapté ; dos à la route le plus longtemps possible jusqu'à 10 ans : classes de 83 cm, 1 m, 1,50 m (G26) ; < 3 ans interdit sur siège sans ceinture | CDR R412-2 II (V) ; G26 | CDR | 2026 |
| 100 | Exemptions ceinture | Morphologie manifestement inadaptée ; certificat médical d'exemption ; taxi en service ; livraison porte à porte/services publics en agglo ; véhicules d'intérêt général/ambulance en intervention | CDR R412-1 II (V) | CDR | 2018-09-18 |
| 101 | Choc à 50 km/h | Enfant non attaché = projectile de plus de 1 tonne | G26 (V) | G26 | 2026 |
| 102 | Appuie-tête | Bord supérieur au niveau du sommet de la tête ; proche de la tête (Prévention Routière : < 6 cm) ; trop loin = blessure possible à la nuque | Ameli/INRS/Prévention Routière (V-ext) | https://www.ameli.fr/assure/sante/themes/cervicalgie/prevention | NON VÉRIFIÉ en officiel DSR |
| 103 | Posture | Dos droit, jambes presque tendues pédale enfoncée, mains à 10h10, bras légèrement fléchis | Prévention Routière (V-ext) | https://www.preventionroutiere.asso.fr/ | NON VÉRIFIÉ en officiel DSR |
| 104 | Rétroviseurs | Les contrôler régulièrement ; ils ne suppriment pas les angles morts : contrôle visuel de l'épaule avant changement de direction ou insertion | G26 ; VUE26 (V) | VUE26 | févr. 2026 |
| 105 | Angles morts | Piéton, cycliste, EDPM peuvent s'y cacher ; poids lourd/camionnette/bus entouré d'angles morts | G26 (V) | G26 | 2026 |
| 106 | Courtoisie : avertisseur | Hors agglo : seulement pour avertir ; en agglo : seulement en cas de danger immédiat ; 2e classe | CDR R416-1 (V) | CDR | 2001-03-25 |
| 107 | Courtoisie : cyclistes | Distance latérale 1 m en agglo, 1,5 m hors agglo (G26) | G26 (V) | G26 | 2026 |
| 108 | Clignotants | À actionner suffisamment à l'avance pour signaler ses manœuvres | G26 (V) | G26 | 2026 |
| 109 | Éco-conduite | « Comportement de conduite citoyen » : réduire risque d'accident, consommation, émissions ; conseil « levez le pied » ; éviter la voiture pour les trajets courts. Éco-gestes chiffrés (régime, anticipation) **NON VÉRIFIÉ** (ADEME non lu) | G26 (V) | G26 | 2026 |

## 8. Changements 2023-2026 à connaître

| Date | Changement | Source |
|---|---|---|
| 2023-09 | Dépliant alcool DSR : 0,2 g/L = « zéro verre » pour novices | ALC23 |
| 2025-06-03 | R412-12 modifié (version en vigueur) : 2 s, 50 m pour poids lourds/longs véhicules hors agglo | CDR |
| 2025-07-09 (en vigueur ~11 juil. 2025, source secondaire) | Loi n° 2025-622 : homicide routier (7 ans/100 000 €) | SP-ALC ; https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051871463 |
| 2026-02 | Dépliant vue : 5/10e, 120°, 20° haut/bas | VUE26 |
| 2026-05 (environ) | G26 : chiffres risque téléphone x3/x23, cannabis+alcool x29 | G26 |
| 2026-08-19 | Loi RIPOST n° 2026-798 du 18 août 2026 : délits alcool/stupéfiants/refus portés à 3 ans/9 000 € (code consolidé) ; nouveau L237-1 | CDR L234-1, L235-1, L237-1 |
| 2026-09-29 / 2026-10-05 | Suspension administrative téléphone au volant généralisée | SP-TEL |

## Idées de questions types ETG et pièges

1. Quel est le taux légal pour un conducteur expérimenté ? Réponse 0,5 g/L sang (0,25 mg/L air). Piège : confondre sang et air expiré, ou donner 0,8 g/L (seuil du délit).
2. Taux autorisé pour un permis probatoire ? 0,2 g/L. Piège : « 0 g/L » n'est pas la règle écrite ; tournure « inférieure à 0,2 » vs « égale ou supérieure à 0,2 ».
3. Le café, une douche froide ou du sport font-ils baisser le taux ? Non, élimination 0,10-0,15 g/L/h seulement.
4. Un verre de vin, une bière 25 cl, un whisky-soda : quel verre contient le plus d'alcool ? Piège : tous équivalents (10 g).
5. Après un repas, le taux max est atteint en combien de temps ? Éviter cette question en l'état : G26 (30 min) et ALC23 (1 h) divergent.
6. L'alcool agit-il sur le champ visuel, l'appréciation des distances, la sensibilité à l'éblouissement ? Oui aux trois.
7. Le cannabis augmente-t-il le risque ? Oui ; cannabis + alcool x29. Piège : ancien chiffre x14.
8. Dosage minimal de drogue toléré ? Aucun (« quelle que soit la quantité »).
9. Pictogramme rouge niveau 3 : signification ? Ne pas conduire pendant le traitement. Piège : orange = « très prudent », jaune = « prudent ».
10. Un médicament sans pictogramme est-il toujours sans effet ? Non, lire la notice (le pictogramme ne couvre pas tout).
11. Combien de temps entre deux pauses ? 2 h, pause de 10 à 20 min. Piège : « 1 h », « 4 h » ou pause de 5 min.
12. Au premier bâillement : continuer ? Non, s'arrêter, dormir environ 20 min. Ni café ni fenêtre ouverte ne suffisent.
13. Téléphone en main : 135 € et 3 points. Piège : l'oreillette est aussi interdite ; le kit intégré à la voiture est autorisé.
14. Utiliser un GPS en conduisant : programmer à l'arrêt ; écran non lié à la navigation interdit.
15. Distance de sécurité : au moins 2 secondes. Piège : confondre avec « 2 mètres » ou « 2 traits » (autoroute).
16. Distance d'arrêt à 50 km/h ? 28 m ; à 130 km/h ? 129 m. Distance de réaction seule ? 14 m / 36 m. Piège : donner uniquement la distance de freinage.
17. Quelle vitesse double-t-elle la distance de freinage ? Distance de freinage proportionnelle au carré de la vitesse (x4 si vitesse x2).
18. Feux de croisement portée 30 m, feux de route 100 m. Piège : feux de brouillard arrière sous la pluie interdits.
19. Ébloui par un véhicule en face : ralentir, regarder le bord droit (extrait non vérifié), ne pas fixer les phares.
20. Acuité visuelle minimale permis B ? 5/10e binoculaire. Champ visuel horizontal 120°.
21. Ceinture : le conducteur est responsable des mineurs (135 € par passager) ; un passager majeur paie lui-même, sans retrait de points.
22. Appuie-tête : haut au niveau du sommet de la tête ; réglage siège/rétros avant de démarrer.
23. Avertisseur en agglomération : seulement en cas de danger immédiat.
24. Réglage du siège : jambes légèrement fléchies pédale enfoncée, dos droit, bras fléchis (formulation à vérifier sur source DSR).
25. Rétention de permis alcool : décision préfectorale sous 72 h (120 h si analyse).

Pièges de formulation : sang vs air expiré ; « inférieur » vs « égal ou supérieur » ; points (6) vs amende (135 €) vs prison ; « permis probatoire » vs « jeune conducteur » ; confondre kit mains libres Bluetooth (oreillette interdite) et kit intégré (autorisé) ; confondre fatigue (pause) et alcool (aucun remède).

## Scénarios de mise en situation candidats

1. **Soirée anniversaire** : 3 amis, vous êtes le conducteur désigné, 1 h après deux verres de vin 10 cl. Peut-on rentrer ? (permis probatoire : non ; expérimenté : prudence, 0,50 g/L, élimination 0,10-0,15 g/L/h, éthylotest).
2. **Trajet de 4 h** : départ 7 h, 1re pause à 9 h ? Quelle durée ? Signes de somnolence à 11 h 30 : que faire ?
3. **Médicament** : boîte avec pictogramme rouge « Danger ! Ne pas conduire » ; rendez-vous demain en voiture.
4. **Message reçu** : le téléphone vibre sur le tableau de bord sur voie rapide ; GPS fixé à l'écran : lequel est permis ?
5. **Réglage avant départ** : passager arrière sans ceinture (enfant de 8 ans), siège auto ; qui est responsable, quelle amende ?
6. **Nuit sur route non éclairée** : véhicule en face et feux de route allumés ; que faites-vous (feux, regard, vitesse) ?
7. **Pluie + nuit à 90 km/h** : distance d'arrêt, distance de sécurité à 2 s, vitesse adaptée.
8. **Contrôle routier** : test salivaire positif au cannabis la veille : légal ? sanctions (3 ans/9 000 €, 6 points).
9. **Vision** : après 55 ans, difficultés au crépuscule et éblouissement : que faire (ophtalmologue, ne plus conduire de nuit).
10. **Stress** : dispute avant de partir, tension, conduite nerveuse : quelle décision (différer, pause, rester courtois, avertisseur interdit sauf danger).
11. **Conduite en agglomération avec écouteurs** : musique dans une seule oreille : infraction (135 €, 3 pts).
12. **Dépassement d'un cycliste** : distance latérale 1 m/1,5 m, angle mort, clignotant.

## À valider avant mise en production

- Quel chiffre afficher pour les délits alcool/stupéfiants : code consolidé 2026-11-26 (3 ans/9 000 €) ; guides DSR 2024 et 2026 encore en 2 ans/4 500 €.
- Pic d'alcoolémie après repas (G26 vs ALC23).
- Textes officiels ANSM (liste des médicaments, mise à jour) et arrêté du 28 mars 2022 (annexe I).
- Page DSR « Conduire la nuit » et pages HTML securite-routiere.gouv.fr non accessibles en lecture automatique.
- Décret fixant la liste des substances psychoactives de L237-1 : publication non vérifiée.
- Écart entre L224-2 I 5° (suspension avec infraction simultanée) et SP-TEL (pas d'infraction simultanée requise) pour le téléphone.
