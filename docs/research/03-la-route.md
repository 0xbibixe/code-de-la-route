# 03 - La route (recherche ETG permis B France)

Date de la recherche : 2026-12-17. Périmètre : types de routes, vitesses, météo, adhérence, distances, voies, autoroute, tunnel, travaux, éclairage, nuit, neige/chaînes, convoi. Hors périmètre : signalisation, priorités.

## Légende des sources et méthode

| Code | Source | URL | Date |
|---|---|---|---|
| CDR | Code de la route, texte consolidé. Chaque ligne cite « Code de la route <art.>, base Légifrance consolidée 2026-11-26 ». Texte vérifié avec `node scripts/legi.mjs` (Légifrance direct renvoie 403 aux robots). Date de la colonne 5 = date d'entrée en vigueur de la version actuelle de l'article. | https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006074228 (copie ouverte : https://codes.droit.org/PDF/Code%20de la route.pdf) | base 2026-11-26 |
| SP-VIT | Service-Public, « Vitesse au volant » (F19460) | https://www.service-public.gouv.fr/particuliers/vosdroits/F19460 | « Vérifié le 29 décembre 2025 » |
| G26 | DSR / Sécurité routière, « Le guide du bon conducteur en voiture » | https://www.securite-routiere.gouv.fr/sites/default/files/2026-07/nv_guide_bon_conducteur-exe_bd.pdf | dossier de dépôt 2026-07 (bilan ONISR 2025 cité) |
| BF-DIST | Bison Futé, « Respecter limitations de vitesse et distances de sécurité » | https://www.bison-fute.gouv.fr/IMG/pdf/Distances_et_vitesse.pdf | non daté |
| BF-BRO | Bison Futé / ministère, « Ne vous laissez pas surprendre par le brouillard » | https://www.bison-fute.gouv.fr/IMG/pdf/v2_Brouillard.pdf | non daté |
| DEP18 | DSR, dépliant « La vitesse » | https://www.securite-routiere.gouv.fr/sites/default/files/2019-01/depliantvitesse2018_exe_sansreperes.pdf | juin 2018 |
| DEP-HIV | DSR, dépliant équipements hivernaux | https://www.securite-routiere.gouv.fr/sites/default/files/2021-10/depliant_equipementshivernaux.pdf.pdf | octobre 2021 |
| DP03 | DSR, dossier de presse distances de sécurité (exercices Magny-Cours) | https://www.securite-routiere.gouv.fr/sites/default/files/press-kits/3728-distances_de_securite_23-06-03_2.pdf | 23 juin 2003 |
| SP-HIV | Service-Public, « Pneus hiver, chaînes : vos obligations jusqu'au 31 mars 2027 » | https://www.service-public.gouv.fr/particuliers/actualites/A14389 | publié 20 octobre 2026 |
| ECO-VF | Ministères Écologie/Transports, « Le vrai du faux sur la circulation en cas de neige ou de verglas » | https://www.ecologie.gouv.fr/actualites/vrai-du-faux-circulation-cas-neige-verglas | publié 27 nov. 2026, MAJ 1er déc. 2026 |
| ECO-HIV | Écologie, « En hiver : les bons réflexes avant de prendre la route » | https://www.ecologie.gouv.fr/dossiers/bons-reflexes-circuler-hiver/hiver-bons-reflexes-prendre-route | 20 nov. 2025 |
| ECO-TUN | Écologie/CETU, « Adopter les bons comportements dans les tunnels routiers » | https://archive-2017-2022.ecologie.gouv.fr/presse/communique-presse-adopter-bons-comportements-dans-tunnels-routiers | 20 juillet 2018 |
| CETU | CETU, Note d'information n°22 (distances de sécurité en tunnel) | https://www.cetu.developpement-durable.gouv.fr/IMG/pdf/CETU-Note_Info_22_2011.pdf | 2011 |
| MASEC | Ma Sécurité (Intérieur), « Règles de bonne conduite sur la route » | https://www.masecurite.interieur.gouv.fr/fr/fiches-pratiques/securite-routiere-et-transport/regles-bonne-conduite-route | « mis à jour le 10/11/2026 » |
| SR-NUIT | Sécurité routière, « Conduire la nuit » (lu via moteur de recherche, page non rendue par le fetch) | https://www.securite-routiere.gouv.fr/chaque-situation-sa-conduite/conduire-la-nuit | date inconnue (NON DATÉ) |
| SR-VUE | DSR, dépliant « La vue » | https://www.securite-routiere.gouv.fr/sites/default/files/2026-04/depliant_vue.pdf | février 2026 |
| INT-PANNE | Ministère de l'Intérieur, archives « Que faire en cas de panne sur autoroute » (lu via moteur de recherche) | https://www.interieur.gouv.fr/Archives/Archives-de-la-rubrique-Ma-securite/Que-faire-en-cas-de-panne-sur-autoroute | archive, date inconnue |
| PARIS | Ville de Paris, périphérique à 50 km/h | https://www.paris.fr/pages/50-km-h-sur-le-peripherique-la-mesure-mise-en-place-le-1er-octobre-28673 | septembre-octobre 2024 |

Fiabilité : « NON VÉRIFIÉ » = non confirmé par texte ou page officielle lue en entier. Les pages `securite-routiere.gouv.fr` (rendu JavaScript) et CETU/Intérieur (403) n'ont pas pu être lues directement : les faits qui en viennent sont marqués « (via recherche) ».

## Faits

### A. Types de routes et définitions

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 1 | Définition d'une agglomération | « espace sur lequel sont groupés des immeubles bâtis rapprochés et dont l'entrée et la sortie sont signalées par des panneaux placés à cet effet le long de la route » | R110-2 | CDR | en vigueur 2022-04-24 |
| 2 | Définition d'une voie de circulation | « subdivision de la chaussée ayant une largeur suffisante pour permettre la circulation d'une file de véhicules » | R110-2 | CDR | 2022-04-24 |
| 3 | Définition de la chaussée | « partie(s) de la route normalement utilisée(s) pour la circulation des véhicules » | R110-2 | CDR | 2022-04-24 |
| 4 | Définition de la bande d'arrêt d'urgence (BAU) | « partie d'un accotement située en bordure de la chaussée et spécialement réalisée pour permettre, en cas de nécessité absolue, l'arrêt ou le stationnement des véhicules » | R110-2 | CDR | 2022-04-24 |
| 5 | Définition de la bretelle de raccordement autoroutière | « route reliant les autoroutes au reste du réseau routier » ; les règles autoroute s'y appliquent aussi | R110-2, R421-1 | CDR | 2022-04-24 ; 2001-03-25 |
| 6 | Zone 30 : vitesse | limitée à 30 km/h pour tous les véhicules ; chaussées à double sens pour cyclistes (sauf décision contraire) ; entrées et sorties annoncées par signalisation | R110-2, R411-4 | CDR | 2022-04-24 ; 2008-08-01 |
| 7 | Zone de rencontre : vitesse | limitée à 20 km/h ; piétons autorisés sur la chaussée et prioritaires, sans y stationner | R110-2 | CDR | 2022-04-24 |
| 8 | Une autoroute est une route sans croisement | « routes sans croisement, seulement accessibles en des points aménagés à cet effet et réservées aux véhicules à propulsion mécanique » (Code de la voirie routière, rappelé dans le texte consolidé) | L122-1 (voirie) | https://codes.droit.org/PDF/Code%20de la route.pdf | base 2026-11-26 ; NON VÉRIFIÉ dans la version actuelle du Code de la voirie routière |
| 9 | Accès interdit aux autoroutes | animaux, piétons, véhicules sans moteur, véhicules à moteur non immatriculés, cyclomoteurs, quadricycles à moteur, tracteurs et matériels agricoles/TP, etc. | R421-2 | CDR | 2001-03-25 |
| 10 | Amende pour piéton sur autoroute | contravention de 1re classe | R421-2 II | CDR | 2001-03-25 |

### B. Limitations de vitesse (général, pluie, visibilité, jeunes conducteurs)

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 11 | Autoroute, temps sec | 130 km/h | R413-2 I 1° | CDR ; SP-VIT | 2020-08-15 ; 29/12/2025 |
| 12 | Route à 2 chaussées séparées par un terre-plein central | 110 km/h | R413-2 I 2° | CDR | 2020-08-15 |
| 13 | Autres routes hors agglomération (sens unique par chaussée non séparée / double sens) | 80 km/h | R413-2 I 3° | CDR | 2020-08-15 |
| 14 | Section avec au moins 2 voies dans le même sens (sans séparateur central) | relevée à 90 km/h « sur ces seules voies », avec signalisation | R413-2 I 3° | CDR | 2020-08-15 |
| 15 | Autoroute sous pluie ou autres précipitations (limite normale 130) | 110 km/h | R413-2 II 1° | CDR ; SP-VIT | 2020-08-15 |
| 16 | Autoroute à limite plus basse que 130 + chaussées séparées, sous pluie | 100 km/h | R413-2 II 2° | CDR | 2020-08-15 |
| 17 | Routes à 80 km/h (et sections à 90), sous pluie | 80 km/h | R413-2 II 3° | CDR | 2020-08-15 |
| 18 | Agglomération | 50 km/h | R413-3 | CDR | 2014-01-05 |
| 19 | Relèvement possible en agglomération | jusqu'à 70 km/h si accès riverains et traversées piétonnes peu nombreux et protégés, par arrêté | R413-3 | CDR | 2014-01-05 |
| 20 | Visibilité inférieure à 50 m | 50 km/h « sur l'ensemble des réseaux routier et autoroutier » | R413-4 | CDR ; BF-BRO ; SP-VIT | 2001-03-25 |
| 21 | Jeune conducteur / élève : autoroute (limite normale 130) | 110 km/h | R413-5 I 1° | CDR ; SP-VIT | 2003-07-12 |
| 22 | Jeune conducteur : autoroute à limite plus basse et chaussées séparées | 100 km/h | R413-5 I 2° | CDR | 2003-07-12 |
| 23 | Jeune conducteur : autres routes | 80 km/h | R413-5 I 3° | CDR | 2003-07-12 |
| 24 | Durée du délai probatoire | 3 ans ; réduit à 2 ans après apprentissage anticipé de la conduite (AAC) | L223-1 | CDR | 2018-03-29 |
| 25 | Disque « A » | le conducteur en période probatoire doit apposer le signe distinctif visible à l'arrière ; défaut puni de la 2e classe | R413-5 II-III | CDR | 2003-07-12 |
| 26 | Les vitesses maximales valent pour des « conditions optimales » | « bonnes conditions atmosphériques, trafic fluide, véhicule en bon état » | R413-17 I | CDR | 2023-07-07 |
| 27 | Maîtrise de la vitesse | le conducteur doit « rester constamment maître de sa vitesse » et la régler selon l'état de la chaussée, les difficultés de circulation et les obstacles prévisibles | R413-17 II | CDR ; BF-DIST | 2023-07-07 |
| 28 | Une limite plus restrictive prise par l'autorité de police prévaut | « Lorsqu'elles sont plus restrictives, les vitesses maximales édictées par l'autorité investie du pouvoir de police prévalent » | R413-1 | CDR ; SP-VIT | 2001-03-25 |
| 29 | Vitesse anormalement réduite interdite | sans raison valable ; sur autoroute, voie la plus à gauche, circulation fluide et bonne visibilité/adhérence : pas en dessous de 80 km/h | R413-19 | CDR | 2001-03-25 |
| 30 | Vitesse minimale 80 km/h | ne vaut que pour la voie la plus à gauche d'une autoroute, circulation fluide, visibilité et adhérence suffisantes ; amende de 2e classe | R413-19 | CDR | 2001-03-25 |
| 31 | Poids lourds > 3,5 t (hors transport en commun) | 90 km/h autoroute ; 80 km/h autres routes (sauf 90 pour PTAC <= 12 t sur chaussées séparées) | R413-8 | CDR | 2014-01-05 |
| 32 | Engins de travaux publics | 25 km/h sur route (50 km/h pour déneigement) | R413-12 | CDR | 2005-02-25 |
| 33 | Périphérique de Paris (texte du Code) | « cette limite est fixée à 70 km/h » dans le Code, mais abaissée à 50 km/h par arrêté municipal depuis octobre 2024 (déploiement par tronçons du 1er au 10 octobre 2024) | R413-3 ; arrêté municipal | CDR ; PARIS | 2014-01-05 ; sept.-oct. 2024 |
| 34 | 90 km/h sur routes à double sens, décision locale | l'autorité locale peut relever à 90 km/h sur sections à voies ; l'autorité peut aussi réduire | R413-2, R413-1 | SP-VIT | 29/12/2025 |
| 35 | Excès de vitesse, barème de points | 5 à <20 km/h : 1 point ; 20 à <30 : 2 ; 30 à <40 : 3 ; 40 à <50 : 4 ; excès >= 50 km/h : délit | R413-14 | CDR ; G26 | 2023-12-08 ; 2026-07 |
| 36 | Amendes de vitesse (forfaitaire) | < 5 km/h hors agglo : 68 EUR sans point ; en agglo : 135 EUR sans point ; 5 à <20 km/h hors agglo : 68 EUR / 1 pt ; en agglo : 135 EUR / 1 pt ; 20 à <50 : 135 EUR / 2 à 4 pts ; >= 50 : délit, jusqu'à 3 750 EUR | R413-14 | G26 | 2026-07 |
| 37 | Changement récent lié aux sanctions de vitesse | le décret n° 2025-1269 du 22 décembre 2025 met en oeuvre le délit d'excès de vitesse prévu par la loi du 9 juillet 2025 créant « l'homicide routier » (contenu détaillé NON VÉRIFIÉ) | L413-1 s. | SP-VIT | 29/12/2025 |
| 38 | Autoroute à 110 km/h pour tous en 2026 | AFFIRMATION NON CONFIRMÉE (un seul site tiers) ; le Code consolidé au 26/11/2026 maintient 130/110 | R413-2 | CDR | NON VÉRIFIÉ pour toute autre version |

### C. Profil, virages, pente, visibilité, état de la chaussée

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 39 | Cas où la vitesse doit être réduite (liste) | croisement/dépassement de piétons et cyclistes ; véhicules d'urgence ou en détresse sur le bord ; route non dégagée ou glissante ; visibilité insuffisante (pluie, brouillard) ; virages ; descentes rapides ; routes étroites, encombrées ou bordées d'habitations ; approche des sommets de côtes et intersections sans visibilité ; usage des feux de croisement ; animaux | R413-17 III | CDR | 2023-07-07 |
| 40 | Amende ne pas rester maître / ne pas réduire | contravention de 4e classe | R413-17 IV | CDR | 2023-07-07 |
| 41 | Se tenir près du bord droit « autant que le lui permet l'état ou le profil » de la chaussée | marche normale à droite ; exceptions giratoire, cycles | R412-9 | CDR | 2025-01-10 |
| 42 | Conduite prudente et état/position du conducteur | « comportement prudent et respectueux », « prudence accrue » envers les plus vulnérables ; champ de vision non réduit par passagers, objets ou objets non transparents sur les vitres | R412-6 | CDR | 2008-08-01 |
| 43 | Champ visuel et vitesse | plus la vitesse augmente, plus le champ visuel se réduit, jusqu'à une vision centrale ; schéma 100° à 40 km/h, 75° à 70, 45° à 100, 30° à 130 km/h (valeurs lues sur dépliant) | - | DEP18 | juin 2018 |
| 44 | Acuité visuelle minimale permis B | 5/10 binoculaire minimum ; champ visuel horizontal >= 120° | - | G26 ; SR-VUE | 2026-07 ; fév. 2026 |
| 45 | Nuit, perception | vision des contrastes diminuée, distances mal estimées : adapter la vitesse | - | SR-VUE | fév. 2026 |

### D. Météo : pluie, brouillard, neige, verglas, vent, éblouissement

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 46 | Feux arrière de brouillard | « ne peuvent être utilisés qu'en cas de brouillard ou de chute de neige » (donc jamais sous la pluie) | R416-7 II | CDR ; G26 | 2001-03-25 ; 2026-07 |
| 47 | Feux avant de brouillard | peuvent remplacer ou compléter les feux de croisement en cas de brouillard, chute de neige ou forte pluie | R416-7 I | CDR | 2001-03-25 |
| 48 | Sanction feux de brouillard | 4e classe ; 135 EUR (90 minorée) | R416-7 III | CDR ; BF-BRO | 2001-03-25 |
| 49 | Feux de croisement obligatoires si visibilité réduite par les circonstances atmosphériques | oui, avec exception en agglomération bien éclairée (feux de position suffisants sauf motos) | R416-6 II 3° | CDR | 2001-03-25 |
| 50 | Conseil brouillard | ne pas se rapprocher du véhicule qui précède pour être guidé par ses feux arrière ; augmenter la distance de sécurité ; suivre les PMV | - | BF-BRO | non daté |
| 51 | Statistiques brouillard (ONISR, 10 ans) | < 1 % des accidents corporels mais gravité 2,5 fois plus élevée ; 68 % la nuit | - | BF-BRO | non daté |
| 52 | Sol humide | « la distance d'arrêt d'un véhicule est pratiquement multipliée par deux » | - | BF-DIST | non daté |
| 53 | Pluie : conseil chiffré | doubler la distance / réduire de 20 km/h (source tierce, valeurs variables) | - | NON VÉRIFIÉ | - |
| 54 | Pneus sous-gonflés et aquaplaning | pneus sous-gonflés déstabilisent le véhicule et augmentent le risque d'aquaplaning (via recherche) | - | https://www.securite-routiere.gouv.fr/chaque-situation-sa-conduite/conduire-selon-la-meteo/conduire-par-temps-de-pluie | date inconnue |
| 55 | Sculptures des pneus et aquaplaning | profondeur de sculpture > 1,6 mm : évacuation de l'eau, limite l'aquaplaning ; la valeur 1,6 mm vient d'une fiche Bison Futé (via recherche) ; article de portée réglementaire non retrouvé dans la base | - | https://www.bison-fute.gouv.fr/IMG/pdf/Pneus_hiver_et_equipements_speciaux-4.pdf | 2017 (NON VÉRIFIÉ en base CDR) |
| 56 | Réaction à l'aquaplaning | lever le pied, ne pas freiner brusquement, tenir le volant | - | NON VÉRIFIÉ (aucune source officielle lue) | - |
| 57 | Pluie, neige, verglas : vitesse | « réduire sa vitesse d'au moins la moitié » en cas de forte baisse d'adhérence ; augmenter les distances, freiner progressivement | - | ECO-VF | 27/11/2026, MAJ 1/12/2026 |
| 58 | Salage préventif | efficace jusqu'à environ -7/-8 °C ; une fois la neige/le verglas installés « le sel seul est inefficace » | - | ECO-VF | 1/12/2026 |
| 59 | Pneus hiver : seuil de température | améliorent nettement l'adhérence « sous les 7 °C » | - | ECO-VF ; ECO-HIV | 2026 ; 20/11/2025 |
| 60 | Déneigement complet | déneiger/dégivrer pare-brise, toit, vitres, phares, plaques ; déneigement partiel peut valoir contravention | - | ECO-VF | 1/12/2026 |
| 61 | Engins de salage/déneigement | dépassement interdit des engins de service hivernal en action ; gyrophare bleu | R414-17 I 2° | CDR ; ECO-VF | 2002-04-18 |
| 62 | Neige ou verglas sur une voie : poids lourds | dépassement et changement de file interdits aux > 3,5 t ou ensembles > 7 m | R414-17 I 1° | CDR | 2002-04-18 |
| 63 | Verglas, zones à risque | ponts, sous-bois, zones ombragées (via recherche, préfecture de police) | - | https://www.prefecturedepolice.interieur.gouv.fr/Vous-aider/Securite-routiere/Circulation/Conduite-et-neige-ou-verglas | date inconnue ; NON VÉRIFIÉ par lecture directe |
| 64 | Vent | « le vent favorise le verglas » (Intérieur, via recherche) ; vent latéral : aucune règle officielle chiffrée retrouvée pour les voitures | - | NON VÉRIFIÉ | - |
| 65 | Carte « Routes en hiver » Bison Futé | 4 couleurs : vert (normal), jaune (possible verglas/neige, réduire vitesse, augmenter distance), rouge (chaussées verglacées/enneigées, équiper ou reporter), noir (impraticable) | - | ECO-HIV | 20/11/2025 |
| 66 | Éblouissement par un véhicule en sens inverse | regarder le bord droit de la chaussée pour éviter un coup de volant (via recherche) | - | SR-NUIT | NON DATÉ |
| 67 | Feux de croisement et risque d'éblouir | croisement obligatoires quand on risque d'éblouir (au croisement, ou en suivant de près sauf dépassement) | R416-6 II 1° | CDR | 2001-03-25 |
| 68 | Ne plus conduire de nuit | si gêné par les lumières de sens inverse ou si on voit mal quand la luminosité baisse | - | SR-VUE | fév. 2026 |

### E. Distances d'arrêt et de freinage, distance de sécurité

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 69 | Définition de la distance d'arrêt | distance parcourue pendant le temps de réaction + distance de freinage | - | DEP18 | juin 2018 |
| 70 | Temps de réaction | « varie de 1 à 2 secondes » ; 1 s utilisée dans les tableaux officiels | - | DEP18 ; G26 | 2018 ; 2026 |
| 71 | Distance de réaction : formule | v(km/h) / 3,6 x 1 s (50 km/h = 13,88 m ; 90 km/h = 25 m) | - | DP03 (50 km/h = 13,88 m) ; formule dérivée | 23/06/2003 |
| 72 | Hypothèse du tableau officiel | décélération de 7 m/s² (route sèche) ; d_freinage = v² / (2 x 7), v en m/s | - | G26 ; DEP18 | 2026-07 |
| 73 | Tableau officiel, 50 km/h | réaction 14 m + freinage 14 m = arrêt 28 m | - | G26 | 2026-07 |
| 74 | Tableau officiel, 80 km/h | réaction 22 m + freinage 35 m = arrêt 57 m | - | G26 | 2026-07 |
| 75 | Tableau officiel, 90 km/h | réaction 25 m + freinage 45 m = arrêt 70 m | - | DEP18 (ancienne édition) ; G26 ne le reprend pas (NON VÉRIFIÉ en G26) | juin 2018 |
| 76 | Tableau officiel, 110 km/h | réaction 30 m + freinage 67 m = arrêt 97 m | - | G26 | 2026-07 |
| 77 | Tableau officiel, 130 km/h | réaction 36 m + freinage 93 m = arrêt 129 m | - | G26 ; DEP18 | 2026-07 |
| 78 | Écart 80 vs 90 km/h | à 80 km/h on s'arrête 13 m plus tôt qu'à 90 km/h (70 - 57) | - | calcul à partir de G26/DEP18 | - |
| 79 | Distance de freinage et vitesse | croît avec le carré de la vitesse (vitesse x2 => freinage x4) | - | DP03 (« carré de la vitesse ») | 23/06/2003 |
| 80 | Règle « 2 secondes » | distance de sécurité = distance parcourue par le véhicule pendant « un délai d'au moins deux secondes » | R412-12 I | CDR ; BF-DIST | 2025-06-03 |
| 81 | Mesure des 2 secondes sur route | compter 2 s entre le passage du véhicule qui précède devant un repère fixe et le sien | - | BF-DIST ; G26 | non daté ; 2026 |
| 82 | Autoroute : repère visuel | au moins 2 lignes de BAU = 90 m (« 1 trait = danger, 2 traits = sécurité ») ; 1 ligne = 38 m, vide = 14 m | - | BF-DIST ; DEP18 ; DP03 | 2018 ; 2003 |
| 83 | 90 m à 130 km/h équivaut à environ 2,5 s | 130 km/h = 36,1 m/s ; 90 m / 36,1 = 2,5 s (calcul) ; 2 s = 72 m | - | calcul | - |
| 84 | Poids lourds hors agglomération | > 3,5 t PTAC ou > 7 m, à la même vitesse : distance d'au moins 50 m | R412-12 II | CDR ; BF-DIST | 2025-06-03 |
| 85 | Sanction non-respect distance de sécurité | 4e classe, 135 EUR forfaitaire, retrait de 3 points, suspension possible jusqu'à 3 ans | R412-12 V-VII | CDR ; G26 | 2025-06-03 ; 2026 |
| 86 | Texte modifié récemment | R412-12 modifié par le décret n° 2025-487 du 2 juin 2025 (version en vigueur depuis le 03/06/2025) | R412-12 | CDR | 2025-06-03 |
| 87 | Tunnel : distance non respectée en récidive | 6 mois d'emprisonnement et 3 750 EUR ; réduction de la moitié du capital initial de points | L412-2 | CDR | 2003-06-13 |
| 88 | Distances plus grandes pour ouvrages à risque | l'autorité de police peut imposer des distances plus grandes (tunnel, B17) | R412-12 IV | CDR ; CETU | 2025-06-03 ; 2011 |
| 89 | ABS | ne réduit pas la distance de freinage ; évite le blocage des roues et la perte de contrôle | - | DEP18 | juin 2018 |
| 90 | Règle du « carré des dizaines » (90 -> 81 m ; 130 -> 169 m) | méthode non officielle, donne des valeurs plus élevées que le tableau officiel (169 m contre 129 m à 130 km/h) | - | NON VÉRIFIÉ (sites tiers) | - |

### F. Voies, files, voies spéciales

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 91 | Ligne continue : franchissement/chevauchement | interdit ; 4e classe ; 3 points si franchissement, 1 point si chevauchement | R412-19 | CDR | 2022-01-15 |
| 92 | Ligne discontinue | autorise franchissement/chevauchement (guidage) | R412-18 | CDR | 2001-03-25 |
| 93 | Ligne continue accolée à une discontinue | franchissable si la discontinue est la plus proche au début de la manoeuvre et manoeuvre terminée avant la fin de la discontinue | R412-20 | CDR | 2001-03-25 |
| 94 | Marche normale avec lignes discontinues | emprunter la voie la plus à droite des voies de circulation générale ; franchir seulement pour dépasser ou traverser | R412-23 I 1° | CDR | 2025-01-10 |
| 95 | Voie réservée à certaines catégories | les autres catégories ne doivent pas y circuler ; ne franchissent la ligne que pour quitter ou aborder la chaussée | R412-7 II ; R412-23 I 2° | CDR | 2023-07-07 ; 2025-01-10 |
| 96 | Voies bus/taxis/covoiturage/véhicules très faibles émissions | l'autorité peut réserver une voie (transport en commun, taxis, covoiturage, véhicules à très faibles émissions) | L411-8 | CDR | 2019-12-26 |
| 97 | Circulation en files ininterrompues | rester dans sa file (routes à sens unique ou plus de deux voies), sauf changement de direction ; amende 2e classe | R412-24 | CDR | 2025-01-10 |
| 98 | Inter-files : motos seulement (L3e/L5e), pas les voitures | sur autoroute/chaussées séparées >= 2 voies, vitesse limite >= 70 km/h, files ininterrompues ; <= 50 km/h ; <= 30 km/h si une file est à l'arrêt ; interdit en travaux, neige ou verglas | R412-11-3 | CDR | 2025-01-10 |
| 99 | Trois voies ou plus dans un sens | PL > 3,5 t ou ensemble > 7 m interdits sur autre voie que les 2 plus à droite ; 5e classe si neige/verglas | R412-25 | CDR | 2023-07-07 |
| 100 | BAU : circulation interdite | interdit de circuler sur la BAU (4e classe, 3 points) | R412-8 | CDR | 2012-01-04 |
| 101 | Lignes de BAU | ne peuvent être franchies ou chevauchées qu'en cas de nécessité absolue ; 4e classe, 1 point | R412-22 | CDR | 2012-01-04 |
| 102 | Approche d'un véhicule en détresse sur BAU | réduire la vitesse et changer de voie si possible, sinon s'éloigner ; 4e classe | R412-11-1 | CDR | 2018-09-18 |
| 103 | Largeur d'une voie ; longueur des voies d'accélération/décélération | valeurs réglementaires du Code : AUCUNE (normes de conception, hors Code) | - | NON VÉRIFIÉ | - |

### G. Autoroute

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 104 | Entrée par une bretelle | le conducteur doit « céder le passage aux véhicules qui circulent sur l'autoroute » ; 4e classe, 4 points, suspension possible | R421-3 | CDR | 2001-03-25 |
| 105 | Sortie annoncée | gagner la voie de droite/gauche dès l'annonce ; manoeuvre achevée « au plus tard » aux signaux du début de la bretelle ; 2e classe | R421-4 | CDR | 2001-03-25 |
| 106 | Demi-tour, marche arrière | interdits en tout cas, même via interruption de bande centrale ; 4e classe, 4 points | R421-6 | CDR | 2001-03-25 |
| 107 | Bande centrale séparative | interdit d'y circuler, s'arrêter ou stationner ; 4e classe, 2 points | R421-5 | CDR | 2003-04-01 |
| 108 | Arrêt/stationnement sur chaussée, accotement ou BAU | interdit « sauf en cas de nécessité absolue » ; 2e classe | R421-7 | CDR | 2023-07-07 |
| 109 | Panne : où s'immobiliser | en dehors des voies de circulation ou, sinon, au plus près du bord droit ; présignalisation obligatoire ; dégagement d'urgence si impossible de repartir | R421-7 | CDR | 2023-07-07 |
| 110 | Gilet et triangle | gilet à revêtir avant de quitter le véhicule immobilisé ; triangle + feux de détresse pour véhicule immobilisé gênant ; gilet « à portée de main » en circulation | R416-19 | CDR | 2015-05-10 |
| 111 | Feux de détresse à allure fortement réduite | obligatoires ; en file ininterrompue, seulement le dernier véhicule ; 2e classe | R416-18 | CDR | 2001-03-25 |
| 112 | Triangle sur autoroute | à 30 m en amont (davantage si visibilité masquée) ; Sécurité routière : peut être omis si danger pour le conducteur (via recherche) | R416-19 ; conseil | INT-PANNE | date inconnue ; NON VÉRIFIÉ |
| 113 | Sortie du véhicule sur autoroute | sortir côté passager, se placer derrière la glissière, ne pas rester sur la BAU (via recherche) | - | INT-PANNE | date inconnue ; NON VÉRIFIÉ |
| 114 | Appel des secours | borne d'appel d'urgence (une tous les 2 km sur autoroute, d'après la source) ; 112 depuis un portable en repli | - | INT-PANNE | date inconnue ; NON VÉRIFIÉ |
| 115 | Dépannage sur BAU | réparation sur place si possible en moins de 30 min, sinon remorquage (via recherche) | R421-10 (agrément dépanneur) | INT-PANNE | NON VÉRIFIÉ |
| 116 | Fatigue : pause | pause de 10 à 20 minutes toutes les 2 heures ; au moindre signe de fatigue, dormir ~20 minutes | - | G26 | 2026-07 |
| 117 | Pause minimale | « au minimum toutes les deux heures » | - | MASEC | 10/11/2026 |
| 118 | Somnolence sur autoroute | 1 accident mortel sur 3 dû à la somnolence ou au manque d'attention | - | G26 | 2026-07 |
| 119 | Aires de repos, péages (vitesse en barrière, règle de file) | aucune règle chiffrée retrouvée dans une source officielle lue | - | NON VÉRIFIÉ | - |
| 120 | Pas de vitesse minimale hors voie de gauche | seule la voie la plus à gauche est concernée (R413-19) | R413-19 | CDR | 2001-03-25 |

### H. Tunnel, travaux, convoi

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 121 | Arrêt/stationnement en tunnel | gênant sur ponts, passages souterrains, tunnels (sauf dispositions locales) | R417-10 II 6° | CDR | 2022-01-15 |
| 122 | Tunnel : demi-tour, arrêt, stationnement | interdits en dehors des emplacements d'arrêt d'urgence | - | ECO-TUN | 20/07/2018 |
| 123 | Tunnel : feux | feux de croisement allumés (« même si le tunnel est éclairé », via recherche) ; en route éclairée en continu, le Code impose déjà le croisement | R416-6 II 2° | ECO-TUN ; SR (via recherche) | 2018 ; NON DATÉ |
| 124 | Bornes d'appel en tunnel | une tous les 200 m ; niches orange (extincteur + borne), issues vertes | - | ECO-TUN | 20/07/2018 |
| 125 | Panne en tunnel | feux de détresse, se ranger à droite, couper le moteur, gilet, rejoindre la niche à pied | - | ECO-TUN | 20/07/2018 |
| 126 | Incendie en tunnel | sortie proche : continuer ; sinon s'arrêter, couper le moteur, évacuer par les issues vertes, « ne retournez pas vers votre véhicule » | - | ECO-TUN | 20/07/2018 |
| 127 | Feu rouge clignotant/barrière à l'entrée | interdiction d'entrer | R411-21-1 | CDR ; ECO-TUN | 2014-07-10 |
| 128 | Panneau B17 et plots bleus | B17 indique la distance de sécurité réglementaire en tunnel ; plots bleus = repère d'espacement (ou 2 s) | R412-12 IV | CETU | 2011 |
| 129 | Interdiction de dépassement en tunnel | pas de règle nationale générale lue ; dépend du règlement du tunnel et de la signalisation | - | NON VÉRIFIÉ | - |
| 130 | Fermeture de route pour chantier | l'autorité peut fermer ou interdire la circulation sur tout ou partie de la chaussée ; non-respect 4e classe, 5e classe si tunnel/descente dangereuse | R411-21-1 | CDR | 2014-07-10 |
| 131 | Zones de travaux : vitesse | respecter les limitations imposées par la signalisation jusqu'à la sortie de la zone balisée ; réduire à l'approche | R413-17, R413-1 ; G26 | CDR ; G26 | 2026-07 |
| 132 | Zone d'intervention : véhicule avec feux spéciaux/détresse | réduire la vitesse et s'éloigner ; 4e classe | R413-17 III 1° bis | CDR | 2023-07-07 |
| 133 | Convoi : ne pas couper | interdit de couper les éléments de colonnes militaires, de forces de police ou de cortèges en marche ; 2e classe | R412-15 | CDR | 2001-03-25 |
| 134 | Convois : distance de sécurité | la distance de 50 m (PL) ne s'applique pas aux convois militaires et de police | R412-12 III | CDR | 2025-06-03 |
| 135 | Dépassement de convois à l'arrêt | la vitesse doit être réduite | R413-17 III 2° | CDR | 2023-07-07 |

### I. Éclairage et conduite de nuit

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 136 | Principe | « La nuit, ou le jour lorsque la visibilité est insuffisante » : utiliser les feux obligatoires | R416-4 | CDR | 2001-03-25 |
| 137 | Feux de route par défaut | sauf dispositions contraires, les véhicules à moteur circulent feux de route allumés ; interdits à l'arrêt ou en stationnement ; 4e classe | R416-5 | CDR | 2001-03-25 |
| 138 | Feux de croisement : portée équipement | éclairer la route sur une distance minimale de 30 m, sans éblouir | R313-3 | CDR ; G26 | 2020-08-26 ; 2026 |
| 139 | Feux de route : portée équipement | distance minimale de 100 m | R313-2 | CDR ; G26 | 2020-08-26 ; 2026 |
| 140 | Feux de position avant | visibles à 150 m par temps clair | R313-4 | CDR | 2024-11-29 |
| 141 | Feux de croisement en agglomération et hors agglomération éclairée | obligatoires en route éclairée (agglo « suffisamment éclairée », hors agglo « éclairée en continu ») | R416-6 II 2° | CDR | 2001-03-25 |
| 142 | Substitution route -> croisement | doit se faire « suffisamment à l'avance pour ne pas gêner » | R416-6 III | CDR | 2001-03-25 |
| 143 | Feux de route + croisement simultanés | autorisé | R416-6 IV | CDR | 2001-03-25 |
| 144 | Amende feux de croisement | 4e classe | R416-6 V | CDR | 2001-03-25 |
| 145 | Feux de position | allumés avec les feux de brouillard dans tous les cas | R416-8 II 2° | CDR | 2003-06-22 |
| 146 | Feux arrière rouges, plaque, encombrement | doivent être allumés en circulation ; 4e classe | R416-9 | CDR | 2001-03-25 |
| 147 | Circuler de nuit sans éclairage ni signalisation (lieu non éclairé) | 4e classe ; retrait de 4 points ; suspension possible | R416-11 | CDR | 2001-03-25 |
| 148 | Stationnement de nuit chaussée non éclairée sans signalisation | retrait de 3 points | R416-12 IV | CDR | 2003-04-01 |
| 149 | Avertissements de nuit | par l'allumage intermittent des feux de croisement ou de route ; signaux sonores seulement en cas d'absolue nécessité ; 2e classe | R416-2 | CDR | 2001-03-25 |
| 150 | Avertisseur sonore | hors agglomération : pour avertir les usagers ; en agglomération : seulement en cas de danger immédiat | R416-1 | CDR | 2001-03-25 |
| 151 | Deux-roues motorisés de jour | feux de croisement ou feux de circulation diurne | R416-17 | CDR | 2016-04-14 |
| 152 | Visibilité de nuit et vitesse | feux de croisement n'éclairent qu'à 30 m ; dès 70 km/h un obstacle surgissant dans la zone éclairée est inévitable | - | G26 ; DEP18 | 2026-07 ; 2018 |
| 153 | Conduite de nuit : feux de route | « utilisez vos feux de route » (route non éclairée) ; croisement si véhicule présent (via recherche) | R416-5 | G26 ; SR-NUIT | 2026-07 |
| 154 | Rétroviseur de nuit | régler/passer en position nuit pour éviter l'éblouissement par l'arrière | - | SR-NUIT ; MASEC | NON DATÉ ; 2026 |
| 155 | Appels de phares jour | non défini dans le Code (R416-2 ne concerne que la nuit) | R416-2 | CDR | NON VÉRIFIÉ pour l'usage de jour |

### J. Neige, chaînes, équipements hivernaux

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 156 | Période d'obligation | du 1er novembre au 31 mars | D314-8 IV | CDR ; SP-HIV | 2020-10-18 ; 20/10/2026 |
| 157 | Territoire | communes des massifs fixées par arrêté préfectoral (34 départements) | D314-8 I | CDR ; SP-HIV | 2020-10-18 ; 2026 |
| 158 | Obligation voiture/utilitaire (M1, N1) | détenir des dispositifs antidérapants amovibles pour >= 2 roues motrices OU porter 4 pneus hiver (2 roues de chaque essieu au sens du texte) | D314-8 II 1° | CDR ; SP-HIV | 2020-10-18 |
| 159 | Pneu hiver au sens du Code | marquage « symbole alpin » (3PMSF) conjoint avec M+S | D314-8 V | CDR | 2020-10-18 |
| 160 | Fin de la tolérance « M+S seul » | tolérés jusqu'au 1er novembre 2024 ; ensuite M+S seul exige en plus des chaînes dans les zones | D314-8 V | DEP-HIV | oct. 2021 |
| 161 | Pneus à clous | exonération de l'obligation | D314-8 III | DEP-HIV ; SP-HIV | 2021 ; 2026 |
| 162 | Poids lourds avec remorque | doivent détenir des dispositifs antidérapants amovibles même avec pneus hiver | D314-8 II 4° | CDR ; SP-HIV | 2020-10-18 |
| 163 | Chaînes : usage | autorisé uniquement sur routes enneigées ; 4e classe | R314-3 | CDR | 2020-08-26 |
| 164 | Chaînes : vitesse conseillée | maximum 50 km/h avec chaînes | - | DEP-HIV | oct. 2021 |
| 165 | Chaînes : installation | monter sur aire plane, gilet, retendre après quelques km, s'entraîner avant | - | DEP-HIV | oct. 2021 |
| 166 | Panneau « équipements spéciaux obligatoires » | chaînes à installer si la route est enneigée ; pneus hiver admis sauf mention « chaînes obligatoires » | - | DEP-HIV | oct. 2021 |
| 167 | Amende équipement hivernal manquant | 135 EUR selon Intérieur (via recherche) ; l'article de sanction n'a pas été retrouvé dans la base | - | https://www.interieur.gouv.fr/actualites/actualites-du-ministere/cap-sur-montagne-roulez-en-toute-securite-en-hiver | NON VÉRIFIÉ |
| 168 | Panneaux B58/B59/B26 | entrée/sortie de zone (B58/B59) et chaussettes/chaînes (B26) : hors périmètre (signalisation) | - | voir agent signalisation | - |
| 169 | Équipement recommandé | gratte-givre, chaînes ou chaussettes dans le coffre, téléphone chargé, couverture, eau | - | ECO-HIV | 20/11/2025 |

### K. Autres rappels utiles (pénalités et contraventions)

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 170 | Montant 4e classe forfaitaire | 135 EUR (90 EUR minorée) | - | G26 | 2026-07 |
| 171 | Téléphone tenu en main | interdit ; oreillettes/écouteurs interdits ; 4e classe ; 3 points | R412-6-1 | CDR ; G26 | 2020-05-21 ; 2026 |
| 172 | Vitesse excessive, part d'accidents mortels | « au moins 30 % » (G26) | - | G26 | 2026-07 |
| 173 | Réduction de 1 % de la vitesse moyenne | = 4 % d'accidents mortels en moins | - | G26 | 2026-07 |

## Idées de questions types ETG et pièges

1. Vitesse maximale par temps de pluie sur autoroute (110, pas 100 ; 100 seulement si limite normale < 130 ou chaussées séparées). Piège : confondre 110 « route à chaussées séparées sec » et 110 « autoroute pluie ».
2. Route à 2 voies dans un sens sans séparateur : 90 sec / 80 pluie. Piège : « 90 partout » ou 90 sur la voie de gauche seulement ; 90 uniquement s'il y a signalisation.
3. Visibilité < 50 m : 50 km/h partout (autoroute comprise). Piège : appliquer 80 ou 110 selon le réseau.
4. Brouillard : feux arrière de brouillard autorisés ? Oui en brouillard/neige, non sous la pluie. Piège : « forte pluie ». Distinguer R416-7 I (avant : forte pluie possible) et II (arrière : brouillard ou neige seulement).
5. Distance de sécurité : au moins 2 s ; PL > 3,5 t ou > 7 m : 50 m hors agglomération. Piège : mélanger 2 s, 50 m, 90 m (2 lignes de BAU).
6. Distance d'arrêt à 130 km/h = 129 m (tableau officiel : 36 + 93). Piège : confondre réaction et freinage ; vitesse x2 => freinage x4.
7. Sol mouillé : la distance d'arrêt est « pratiquement multipliée par deux » (formulation officielle).
8. ABS : réduit-il la distance de freinage ? Non, il évite le blocage et conserve la direction.
9. Feux de croisement portée 30 m ; feux de route 100 m ; dès 70 km/h un obstacle apparaissant à la limite de la zone éclairée est inévitable.
10. Éclairage : en agglomération éclairée de nuit, feux de croisement ou de position ? (R416-6 II 2° impose le croisement sur route suffisamment éclairée).
11. Vitesse minimale 80 km/h : voie de gauche de l'autoroute seulement, circulation fluide et bonnes conditions.
12. Panne sur autoroute : gilet avant de sortir, côté passager, derrière la glissière, pas sur la BAU ; triangle à 30 m si sans danger.
13. Entrée sur autoroute : céder le passage ; sortie : gagner la voie dès l'annonce, manoeuvre achevée au plus tard au début de la bretelle.
14. Demi-tour/marche arrière sur autoroute : jamais, même par une interruption de la bande centrale.
15. Tunnel : allumer les feux de croisement, ne pas s'arrêter hors emplacements d'urgence, ne pas faire demi-tour ; en incendie ne pas retourner au véhicule.
16. Chaînes : seulement sur route enneigée ; pneus hiver : symbole alpin (3PMSF) ; M+S seul ne suffit plus depuis le 1er novembre 2024 ; période 1er novembre - 31 mars.
17. Neige/verglas : réduire sa vitesse « d'au moins la moitié » (ministères, 2026) ; ne pas doubler un engin de déneigement en action.
18. Pièges d'année : jeunes conducteurs 110/100/80 ; disque A ; délai probatoire 3 ans (2 ans en AAC).
19. Inter-files : réservé aux motos L3e/L5e depuis le décret du 9 janvier 2025 (pas pour les voitures).
20. Périphérique de Paris : texte du Code 70 km/h mais 50 km/h par arrêté municipal depuis oct. 2024 ; ne pas retenir à l'ETG sauf contexte local.
21. Vitesses : « zone 30 = 30 km/h », « zone de rencontre = 20 km/h ».
22. Excès de vitesse >= 50 km/h : délit (3 750 EUR maxi, selon G26) ; < 5 km/h hors agglo 68 EUR sans retrait.
23. Fatigue : pause 10 à 20 minutes toutes les 2 heures.

## Scénarios de mise en situation candidats

1. Autoroute sous la pluie battante, limite 130 : quelle vitesse max, quelle distance, quels feux ? (110 ; au moins 2 s, 90 m repères ; croisement + brouillard avant éventuel, arrière interdit).
2. Brouillard dense (visibilité 40 m) sur route à chaussées séparées : vitesse ? (50 km/h), feux ? (croisement + brouillard avant et arrière), ne pas se coller au véhicule de devant.
3. Route de montagne, panneau zone équipements hivernaux, 15 décembre : quel équipement ? (4 pneus 3PMSF ou chaînes/chaussettes dans le coffre) ; quand les chaînes sont-elles obligatoires ? (route enneigée + panneau).
4. Panne sur autoroute la nuit, BAU : feux de détresse, se ranger, gilet, sortir côté passager, rester derrière la glissière, borne d'appel.
5. Tunnel : feux de croisement, distance de sécurité (B17/plots bleus), file à l'arrêt, incendie devant : consignes d'évacuation.
6. Conduite de nuit : route non éclairée, véhicule en sens inverse : passage en croisement suffisamment tôt, regard sur le bord droit si ébloui.
7. Entrée sur autoroute par une bretelle avec trafic dense sur la voie de droite : céder le passage, adapter sa vitesse, s'insérer.
8. Sortie d'autoroute manquée : continuer jusqu'à la sortie suivante (pas de demi-tour, pas de marche arrière).
9. Virage en descente par temps pluvieux : réduire la vitesse avant le virage (R413-17 III 6° et 7°), ne pas freiner en courbe, tenir sa droite.
10. Aquaplaning ressenti sur autoroute : lever le pied, ne pas freiner brutalement, tenir le volant (action NON VÉRIFIÉE officiellement : à valider avant d'en faire une réponse).
11. Arrivée sur chantier balisé : respecter la vitesse imposée jusqu'à la fin de la zone, réduire à l'approche, attention aux personnes au travail.
12. Voie bus/covoiturage sur voie rapide : interdite aux autres catégories (R412-7 II) ; seulement traverser la ligne pour quitter/aborder la chaussée.
13. Trafic dense, files ininterrompues sur 3 voies : rester dans sa file (R412-24) ; une moto passe en inter-files : ne pas se décaler brusquement.
14. Neige tombante, route verglacée, engin de déneigement avec gyrophare bleu : ne pas dépasser, suivre dans ses traces, augmenter les distances.
15. Convoi (cortège funéraire, colonne militaire) : ne pas couper la colonne (R412-15), adapter sa vitesse.

## Points NON VÉRIFIÉS à ne pas utiliser tels quels

- Réaction officielle à l'aquaplaning (aucune source officielle lue).
- Largeur des voies, longueurs de voies d'accélération/décélération, vitesse et règles aux péages, aires de repos.
- Montant de l'amende pour équipements hivernaux manquants (135 EUR via recherche, article de sanction non retrouvé).
- Conseil « réduire de 20 km/h sous la pluie » (source tierce).
- Vitesse d'un jeune conducteur sous la pluie sur autoroute : R413-5 plafonne à 110 et R413-2 II fixe 110 pour tous sous la pluie, mais le tableau officiel Service-Public ne donne pas de colonne « pluie » pour les jeunes (arbitrage à valider avant d'en faire une question).
- Date de publication des pages Sécurité routière JS (conduire la nuit, par temps de pluie, véhicule en panne).
- Détail du décret n° 2025-1269 du 22 décembre 2025 (délit d'excès de vitesse).
