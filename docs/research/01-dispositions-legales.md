# 01 - Dispositions légales en matière de circulation routière (ETG)

Recherche du 2026-12-17. Périmètre : permis, points, sanctions, vitesses, alcool, stupéfiants, téléphone, ceinture, casque, documents, assurance, contrôle technique, immatriculation, retrait/suspension, véhicules lourds.

## Conventions et fiabilité

- **CR** = Code de la route, texte vérifié localement via `node scripts/legi.mjs <art>`, « base Légifrance consolidée 2026-11-26 ». URL générique : https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006074228 (Légifrance renvoie 403 aux robots, d'où la vérification locale). La date « en vigueur depuis » est celle de la version de l'article.
- **SP** = service-public.gouv.fr (date = « vérifié le » de la fiche). **JF** = justice.fr. **SR** = securite-routiere.gouv.fr. **ONISR** = onisr.securite-routiere.gouv.fr.
- « NON VÉRIFIÉ » = non confirmé par un texte officiel ou source officielle contradictoire. Les sites commerciaux (digischool, actiroute, legipermis, etc.) ne sont jamais cités comme preuve, seulement comme piste.
- Les montants d'amendes forfaitaires (classes) ne figurent pas dans le Code de la route mais dans le CPP ; ils viennent de JF (11/01/2025) et ne sont pas revérifiés dans le CPP.

## Changements 2023-2026 (synthèse, avec date d'effet)

| Changement | Date d'effet | Source |
|---|---|---|
| Excès de vitesse >= 50 km/h devient un **délit dès la 1re fois** (ex-contravention 5e classe, délit seulement en récidive) : 3 mois, 3 750 EUR, 6 points ; création de l'homicide routier / blessures routières | Loi n° 2025-622 du 9 juillet 2025 (JO 10/07/2025) ; décret n° 2025-1269 du 22/12/2025 ; application **29/12/2025** | CR L413-1 (en vigueur depuis 2025-07-10) ; SP F19460 (29/12/2025) ; banquedesterritoires.fr |
| Stupéfiants au volant : peine portée de 2 ans / 4 500 EUR à **3 ans / 9 000 EUR** (5 ans / 15 000 EUR avec alcool) ; refus de dépistage idem | Loi 2025-622 puis loi RIPOST n° 2026-798 du 18/08/2026 (JO 19/08/2026) ; versions CR en vigueur **2026-08-19** | CR L235-1, L235-3 |
| Refus de dépistage alcool (L234-8) : **3 ans / 9 000 EUR** (avant : 2 ans / 4 500 EUR) | **2026-08-19** (loi RIPOST) | CR L234-8 |
| Carte grise : plus de papier d'assurance à présenter | **01/04/2024** | SP F2794 (02/02/2026) |
| Titre numérique du permis (France Identité) accepté au contrôle ; R233-1 réécrit | **2026-01-01** | CR R233-1 |
| Contrôle technique : mention des rappels de sécurité non réalisés (R323-1) | version **2025-12-09** | CR R323-1 |
| Téléphone au volant : instruction aux préfets de suspendre le permis (max 6 mois) sans autre infraction | instruction du **29/09/2026** | SP A19086 (08/10/2026) |
| RIPOST : censure de l'interdiction de véhicule « puissant » pour permis probatoire (décision n° 2026-915 DC) | **14/08/2026** | actu-juridique.fr, motor1.com (NON VÉRIFIÉ officiellement) ; SP F2390 (15/01/2026) annonçait la mesure |
| Permis B : âge minimal 17 ans révolus (R221-5, version) | version **2023-12-21** | CR R221-5 |

## Tableau des faits

### A. Permis de conduire : catégories, âges, conduite accompagnée

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 1 | Catégorie B : PTAC max | 3,5 t ; 8 passagers max hors conducteur (9 places conducteur compris) | CR R221-4 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2827 | SP 09/03/2026 ; CR 2026-11-26 |
| 2 | Remorque avec permis B sans mention | PTAC remorque <= 750 kg ; ou > 750 kg si PTAC voiture + remorque <= 3 500 kg | CR R221-4 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2827 | 09/03/2026 |
| 3 | B96 | Remorque > 750 kg et somme des PTAC entre 3 500 et 4 250 kg ; formation de 7 h ; mention portée sur le permis | CR R221-4 ; arrêté du 17/01/2013 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2827 | 09/03/2026 |
| 4 | BE | Somme des PTAC > 4 250 kg (remorque <= 3 500 kg) ; âge minimal 18 ans | CR R221-4, R221-5 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2845 | CR 2026-11-26 |
| 5 | Âge minimal B | 17 ans révolus (texte R221-5, version 2023-12-21) | CR R221-5 | Légifrance via legi.mjs | 2026-11-26 |
| 6 | Âge minimal A1 / B1 | 16 ans révolus | CR R221-5 | Légifrance via legi.mjs | 2026-11-26 |
| 7 | Âge minimal A2, C1, BE, C1E | 18 ans révolus | CR R221-5 | Légifrance via legi.mjs | 2026-11-26 |
| 8 | Âge minimal C, CE, D1, D1E | 21 ans révolus (sous réserve du Code des transports) | CR R221-5 | Légifrance via legi.mjs | 2026-11-26 |
| 9 | Âge minimal D, DE | 24 ans révolus (sous réserve du Code des transports) | CR R221-5 | Légifrance via legi.mjs | 2026-11-26 |
| 10 | Accès catégorie A | Détenir A2 depuis au moins 2 ans | CR R221-5 | Légifrance via legi.mjs | 2026-11-26 |
| 11 | Moto 125 cm3 | <= 125 cm3, <= 11 kW, rapport puissance/poids <= 0,1 kW/kg (A1) ; avec B : conditions spéciales (formation 7 h) | CR R221-4 ; SP F2827 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2827 | 09/03/2026 |
| 12 | Conduite accompagnée (AAC) : âge de départ | 15 ans minimum | CR L211-3 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2826 | SP 16/03/2026 |
| 13 | AAC : durée et distance minimales | Au moins 1 an et 3 000 km | arrêté (SP F2826) | https://www.service-public.gouv.fr/particuliers/vosdroits/F2826 | 16/03/2026 |
| 14 | AAC : rendez-vous pédagogiques | 1 préalable + 2 (4 à 6 mois après l'AFFI, puis après 3 000 km) ; 3 h chacun | CR R211-5 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2826 | 16/03/2026 |
| 15 | Accompagnateur AAC | Permis B depuis au moins 5 ans sans interruption ; assuré ; accord écrit de l'assureur | CR R211-5 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2826 | 16/03/2026 |
| 16 | AAC : limites de vitesse | Celles de l'élève conducteur : 110 / 100 / 80 / 50 | CR R413-5 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2826 | 16/03/2026 |
| 17 | AAC : signe distinctif | Disque « AAC » à l'arrière du véhicule | arrêté | https://www.service-public.gouv.fr/particuliers/vosdroits/F2826 | 16/03/2026 |
| 18 | Permis perdu/volé | Le récépissé de déclaration tient lieu de titre 2 mois au plus | CR R233-1 II | https://www.service-public.gouv.fr/particuliers/vosdroits/F2794 | 02/02/2026 |
| 19 | Conduire sans permis de la catégorie | 1 an d'emprisonnement et 15 000 EUR | CR L221-2 | Légifrance via legi.mjs | en vigueur depuis 2019-09-13 |
| 20 | Engins agricoles | Titulaire B : tracteurs <= 40 km/h ; sans permis dès 16 ans dans le cadre de l'activité agricole | CR L221-2 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2827 | 09/03/2026 |

### B. Permis à points, probatoire, récupération, invalidation

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 21 | Capital maximal de points | 12 | CR R223-1 | Légifrance via legi.mjs | 2026-11-26 |
| 22 | Capital initial permis probatoire | 6 points (la moitié du maximum) | CR L223-1, R223-1 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2390 | SP 15/01/2026 |
| 23 | Durée probatoire (formation classique) | 3 ans ; +2 points par an sans retrait (8, 10, 12) | CR L223-1, R223-1 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2390 | 15/01/2026 |
| 24 | Durée probatoire après AAC | 2 ans ; +3 points par an (9 puis 12) | CR L223-1, R223-1 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2390 | 15/01/2026 |
| 25 | Probatoire avec formation complémentaire (classique) | 2 ans : 8 pts après 1 an, 12 pts après 2 ans | CR R223-1 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2390 | 15/01/2026 |
| 26 | Probatoire avec formation complémentaire (AAC) | 1 an et 6 mois : 9 pts puis 12 pts | CR R223-1 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2390 | 15/01/2026 |
| 27 | Formation complémentaire | 1 jour (7 h), entre le 6e et le 12e mois après l'obtention | SP F2390 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2390 | 15/01/2026 |
| 28 | Infraction en probatoire | Toute infraction avec retrait de points interrompt la progression (majoration annuelle perdue) | CR L223-1 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2390 | 15/01/2026 |
| 29 | Signe « A » | Obligatoire à l'arrière pendant le délai probatoire ; oubli = contravention de 2e classe | CR R413-5 III | Légifrance via legi.mjs | 2026-11-26 |
| 30 | Réalité de l'infraction (retrait effectif) | Paiement de l'amende forfaitaire, titre exécutoire de l'amende majorée, composition pénale ou condamnation définitive | CR L223-1 | Légifrance via legi.mjs | 2026-11-26 |
| 31 | Récupération de tous les points (cas général) | 2 ans sans nouvelle infraction avec retrait | CR L223-6 | https://www.service-public.gouv.fr/particuliers/vosdroits/F1685 | SP 17/09/2025 |
| 32 | Récupération totale si délit ou contravention de 4e/5e classe | 3 ans | CR L223-6 | https://www.service-public.gouv.fr/particuliers/vosdroits/F1685 | 17/09/2025 |
| 33 | Retrait d'un seul point | Réattribué après 6 mois sans nouvelle infraction | CR L223-6 | https://www.service-public.gouv.fr/particuliers/vosdroits/F1685 | 17/09/2025 |
| 34 | Stage de sensibilisation volontaire | Jusqu'à 4 points récupérés ; 1 fois par an maximum ; solde non nul | CR L223-6 | https://www.service-public.gouv.fr/particuliers/vosdroits/F1685 | 17/09/2025 |
| 35 | Probatoire : retrait >= 3 points | Stage obligatoire dans les 4 mois (lettre recommandée) ; sinon 4e classe + suspension jusqu'à 3 ans | CR L223-6, R223-4 | Légifrance via legi.mjs | 2026-11-26 |
| 36 | Solde nul | Le permis perd sa validité (invalidation) ; remise au préfet sous 10 jours francs | CR L223-1, R223-3 | Légifrance via legi.mjs | 2026-11-26 |
| 37 | Repasser le permis après invalidation | Délai de 6 mois à compter de la remise, visite médicale et psychotechnique à ses frais ; 1 an si nouveau solde nul dans les 5 ans | CR L223-5 | Légifrance via legi.mjs | 2026-11-26 |
| 38 | Refus de restituer le permis invalidé | 2 ans d'emprisonnement, 4 500 EUR | CR L223-5 III | Légifrance via legi.mjs | 2026-11-26 |
| 39 | Confidentialité du solde | Assureurs, employeurs : interdits de collecter le nombre de points | CR L223-7 | Légifrance via legi.mjs | 2026-11-26 |
| 40 | Chiffres 2025 (contexte) | 10,5 millions de points retirés ; vitesse = 52 % des points ; 28,9 millions d'infractions | ONISR bilan 2025 | https://www.onisr.securite-routiere.gouv.fr/etat-de-linsecurite-routiere/bilans-annuels-infractions-et-permis-points/bilan-2025-des-infractions-au-code-de-la-route | publié 03/12/2026 |

### C. Vitesse : limites et sanctions

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 41 | Autoroute (sec) | 130 km/h | CR R413-2 | https://www.service-public.gouv.fr/particuliers/vosdroits/F19460 | SP 29/12/2025 ; CR depuis 2020-08-15 |
| 42 | Route à 2 chaussées séparées par terre-plein | 110 km/h | CR R413-2 | idem | idem |
| 43 | Autres routes hors agglomération | 80 km/h ; 90 km/h sur sections à au moins 2 voies dans le même sens (signalées) | CR R413-2 | idem | idem |
| 44 | Routes à double sens : 90 km/h possible | Par l'autorité locale (relèvement) | CGCT L3221-4-1 | idem | 29/12/2025 |
| 45 | Agglomération | 50 km/h ; 70 km/h possible sous conditions ; 70 km/h sur le boulevard périphérique de Paris | CR R413-3 | Légifrance via legi.mjs | en vigueur depuis 2014-01-05 |
| 46 | Pluie : autoroute 130 | 110 km/h | CR R413-2 II | https://www.service-public.gouv.fr/particuliers/vosdroits/F19460 | 29/12/2025 |
| 47 | Pluie : autoroute limitée plus bas et 2 chaussées séparées | 100 km/h | CR R413-2 II | idem | idem |
| 48 | Pluie : autres routes | 80 km/h | CR R413-2 II | idem | idem |
| 49 | Pluie : agglomération | Inchangé, 50 km/h | CR R413-2 (hors agglo) | https://www.justice.fr/fiche/limitations-vitesse | JF 29/12/2025 |
| 50 | Visibilité < 50 m | 50 km/h sur toutes les routes | SP F19460 (art. R413-?, NON VÉRIFIÉ dans la base locale) | https://www.service-public.gouv.fr/particuliers/vosdroits/F19460 | 29/12/2025 |
| 51 | Jeune conducteur / élève : autoroute 130 | 110 km/h | CR R413-5 | Légifrance via legi.mjs | depuis 2003-07-12 |
| 52 | Jeune conducteur : autoroute limitée plus bas et 2 chaussées séparées | 100 km/h | CR R413-5 | idem | idem |
| 53 | Jeune conducteur : autres routes | 80 km/h ; 50 km/h en agglomération | CR R413-5 ; SP F19460 | https://www.service-public.gouv.fr/particuliers/vosdroits/F19460 | 29/12/2025 |
| 54 | Exception de R413-5 | Ne s'applique pas à qui obtient un nouveau permis après annulation/invalidation sans repasser la pratique | CR R413-6 | Légifrance via legi.mjs | depuis 2025-06-03 |
| 55 | PTAC > 3,5 t ou ensemble (PTRA) > 3,5 t | 90 autoroute ; 80 autres routes ; 50 agglomération (hors bus) | CR R413-8 | Légifrance via legi.mjs | depuis 2014-01-05 |
| 56 | Articulé/remorque > 12 t sur autre route | 60 km/h | CR R413-8 3° | Légifrance via legi.mjs | idem |
| 57 | Pneus à crampons (PTAC <= 3,5 t) | 90 km/h + disque à l'arrière en bas à gauche | CR R413-7 | Légifrance via legi.mjs | idem |
| 58 | Voiture + remorque légère (somme <= 3,5 t) : limites propres | Aucune limite spécifique trouvée dans R413-2 : NON VÉRIFIÉ pour la valeur sur autoroute | - | - | - |
| 59 | Vitesse = conditions optimales | Limites valables par bon temps, trafic fluide, véhicule en bon état ; rester maître de sa vitesse | CR R413-17 | Légifrance via legi.mjs | depuis 2023-07-07 |
| 60 | Ne pas adapter sa vitesse | Contravention de 4e classe, forfaitaire 135 EUR | CR R413-17 | https://www.service-public.gouv.fr/particuliers/vosdroits/F19460 | 29/12/2025 |
| 61 | Rouler anormalement lentement | 2e classe, 35 EUR ; voie de gauche autoroute : min. 80 km/h si fluide | SP F19460 | idem | idem |
| 62 | Excès < 5 km/h, limite > 50 | 3e classe, 68 EUR, 0 point | CR R413-14 / SP | idem | idem |
| 63 | Excès < 5 km/h, limite <= 50 | 4e classe, 135 EUR, 0 point | SP F19460 | idem | idem |
| 64 | Excès 5 a 19 km/h | 1 point ; 68 EUR si limite > 50, 135 EUR si limite <= 50 | SP F19460 | idem | idem |
| 65 | Excès 20 a 29 km/h | 4e classe, 135 EUR, 2 points | SP F19460 | idem | idem |
| 66 | Excès 30 a 39 km/h | 135 EUR, 3 points ; suspension jusqu'à 3 ans possible ; stage | SP F19460 | idem | idem |
| 67 | Excès 40 a 49 km/h | 135 EUR, 4 points ; rétention + suspension préfet possibles | SP F19460 ; CR L224-1 5° | idem | idem |
| 68 | Excès >= 50 km/h | DÉLIT : 3 mois, 3 750 EUR, 6 points (retrait de la moitié du capital) | CR L413-1 | idem | CR depuis 2025-07-10 ; effet 29/12/2025 |
| 69 | Peines complémentaires du délit | Confiscation (obligatoire en récidive), suspension <= 3 ans sans aménagement pro, interdiction certains véhicules <= 5 ans, stage, annulation (interdiction de repasser <= 3 ans) | CR L413-1 II | Légifrance via legi.mjs | 2026-11-26 |
| 70 | Amende forfaitaire du délit | 300 EUR (minorée 250, majorée 600) | CR L413-1 IV | Légifrance via legi.mjs | 2026-11-26 |
| 71 | Excès >= 30 km/h + accident | Homicide routier : 7 ans / 100 000 EUR ; blessures ITT > 3 mois : 5 ans / 75 000 EUR ; ITT <= 3 mois : 3 ans / 45 000 EUR | CP 221-6-1 s. ; SP | https://www.service-public.gouv.fr/particuliers/vosdroits/F19460 | 29/12/2025 |
| 72 | Homicide routier : circonstance unique / multiples | 7 ans, 100 000 EUR / jusqu'à 10 ans, 150 000 EUR | CP (loi 2025-622) | https://www.banquedesterritoires.fr/creation-de-lhomicide-routier-la-loi-entre-en-vigueur | 2025 (NON VÉRIFIÉ au CP local) |
| 73 | Détecteur de radar | Interdit : jusqu'à 1 500 EUR, 6 points, saisie ; (5e classe) | CR R413-15 (NON VÉRIFIÉ) / SP | https://www.service-public.gouv.fr/particuliers/vosdroits/F19460 | 29/12/2025 |
| 74 | Marge technique radar fixe | 5 km/h si vitesse < 100 km/h ; 5 % si >= 100 km/h | arrêté du 04/06/2009 (NON VÉRIFIÉ) | https://www.securite-routiere.gouv.fr/les-medias/les-faq/faq-radar/comment-est-calculee-la-vitesse-retenue | SR (date non lue) |
| 75 | Marge voiture-radar mobile | 10 km/h (< 100) ou 10 % (>= 100) | idem | idem | idem |
| 76 | Radars : valeur probante | Constatations des appareils homologués font foi jusqu'à preuve du contraire ; vitesse moyenne : lieu = 2e constatation | CR L130-9 | Légifrance via legi.mjs | depuis 2022-02-22 |
| 77 | Mouvement intercepté, excès >= 40 km/h | Rétention du permis possible | CR L224-1 5° | Légifrance via legi.mjs | 2026-08-19 |

### D. Alcool

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 78 | Taux légal (conducteur ordinaire) | 0,5 g/l sang = 0,25 mg/l air | CR R234-1 I 2° | https://www.service-public.gouv.fr/particuliers/vosdroits/F2881 | SP 27/08/2026 |
| 79 | Taux jeune conducteur, élève/AAC, transport en commun, conducteur sous EAD | 0,2 g/l sang = 0,10 mg/l air | CR R234-1 I 1° | idem | idem |
| 80 | Contravention 0,5 a < 0,8 g/l | 4e classe, 135 EUR (max 750), 6 points ; suspension <= 3 ans ; immobilisation | CR R234-1 | idem | idem |
| 81 | Délit >= 0,8 g/l (0,40 mg/l) | 3 ans, 9 000 EUR, 6 points | CR L234-1 | Légifrance via legi.mjs | en vigueur 2026-08-19 |
| 82 | Peines complémentaires délit alcool | Suspension ou annulation jusqu'à 5 ans ; EAD jusqu'à 5 ans ; TIG ; stage ; confiscation | CR L234-2 | Légifrance via legi.mjs | 2026-08-19 |
| 83 | Refus de se soumettre aux épreuves (alcool) | 3 ans, 9 000 EUR, 6 points ; suspension/annulation <= 3 ans | CR L234-8 | Légifrance via legi.mjs | 2026-08-19 |
| 84 | Alcool + stupéfiants | 5 ans, 15 000 EUR ; 9 points retirés (JF) | CR L235-1 | https://www.justice.fr/fiche/drogue-volant | JF 11/07/2025 |
| 85 | Accompagnateur d'élève | Mêmes infractions alcool applicables à l'accompagnateur | CR L234-1 V, R234-1 V | Légifrance via legi.mjs | 2026-08-19 |
| 86 | Éthylotest embarqué obligatoire | Plus de sanction depuis 2020 (NON VÉRIFIÉ : la base locale ne montre pas de texte) | R234-7 renvoie au CSP L3341-4 | - | - |
| 87 | Rétention à titre conservatoire | À partir de 0,8 g/l, ivresse manifeste ou refus | CR L224-1 | Légifrance via legi.mjs | 2026-08-19 |

### E. Stupéfiants

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 88 | Conduite après usage de stupéfiants | 3 ans, 9 000 EUR (avant 2025/2026 : 2 ans, 4 500 EUR) ; 6 points | CR L235-1 | Légifrance via legi.mjs ; JF | 2026-08-19 ; JF 11/07/2025 |
| 89 | Refus de vérification (stupéfiants) | 3 ans, 9 000 EUR (JF affichait encore 2 ans / 4 500 EUR : périmé) | CR L235-3 | Légifrance via legi.mjs | 2026-08-19 |
| 90 | Peines complémentaires stupéfiants | Suspension jusqu'à 5 ans, annulation, TIG, stage, confiscation (obligatoire si alcool) | CR L235-1 II | Légifrance via legi.mjs | 2026-08-19 |
| 91 | Dépistage | Salivaire ; obligatoire pour conducteur impliqué dans accident mortel/corporel ; possible en contrôle sans motif | CR L235-2 | Légifrance via legi.mjs | depuis 2019-03-24 |
| 92 | Récidive alcool/stupéfiants | Annulation, confiscation obligatoire, immobilisation jusqu'à 1 an | CR L234-?, L235-? ; JF | https://www.justice.fr/fiche/drogue-volant | 11/07/2025 |
| 93 | Usage de stupéfiants (CSP), amende forfaitaire | 500 EUR (avant 200) ; suspension préfectorale jusqu'à 6 mois pour usage réitéré | CR L224-7 ; CSP L3421-1 | https://www.digischool.fr/articles/auto/reglementation/loi-ripost-permis-de-conduire/ | NON VÉRIFIÉ (montant : source secondaire) |

### F. Téléphone, ceinture, casque, enfants, distances

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 94 | Téléphone tenu en main | Interdit ; 4e classe, 135 EUR, 3 points ; suspension judiciaire <= 3 ans | CR R412-6-1 | Légifrance via legi.mjs ; SR | depuis 2020-05-21 |
| 95 | Écouteurs/oreillettes/casque audio | Interdit à l'oreille pour le conducteur ; même sanction ; exception : correcteurs de surdité | CR R412-6-1 | idem | idem |
| 96 | Suspension préfectorale téléphone | Jusqu'à 6 mois ; instruction aux préfets du 29/09/2026 ; pas besoin d'autre infraction | CR L224-2 I 5° (tenu en main + autre infraction) ; SP | https://www.service-public.gouv.fr/particuliers/actualites/A19086 | 08/10/2026 |
| 97 | Téléphone + accident mortel/corporel | Suspension possible (préfet) | CR L224-2 I 4° | Légifrance via legi.mjs | 2026-08-19 |
| 98 | Ceinture : obligation | Conducteur et passagers dès que le siège en est équipé | CR R412-1 | Légifrance via legi.mjs | depuis 2018-09-18 |
| 99 | Ceinture : sanction | 4e classe, 135 EUR ; 3 points pour le conducteur seulement | CR R412-1 III-IV | idem | idem |
| 100 | Dispenses ceinture | Morphologie inadaptée, certificat médical, véhicule d'urgence/ambulance, taxi en service, livraison porte à porte ou services publics en agglomération | CR R412-1 II | idem | idem |
| 101 | Enfants < 18 ans | Retenus par système homologué ou ceinture ; < 3 ans interdit sur un siège sans ceinture | CR R412-2 I | idem | depuis 2006-12-01 |
| 102 | Enfants < 10 ans | Système de retenue adapté à la morphologie et au poids | CR R412-2 II | idem | idem |
| 103 | Enfant < 10 ans devant | Interdit sauf : dos à la route airbag désactivé ; pas de siège arrière ou sans ceinture ; sièges arrière inutilisables ou occupés par des enfants < 10 ans | CR R412-3 | idem | idem |
| 104 | Retenue enfant : amende | 4e classe (135 EUR forfaitaire, max 750) ; une brochure SR 2026 évoque 750 EUR : NON VÉRIFIÉ | CR R412-2, R412-3 | https://www.service-public.gouv.fr/particuliers/vosdroits/F628 | SP 02/11/2026 |
| 105 | Casque moto/cyclo | Casque homologué ET attaché ; conducteur et passager | CR R431-1 | Légifrance via legi.mjs | depuis 2006-01-15 |
| 106 | Casque : sanction | 4e classe, 135 EUR ; 3 points (conducteur) ; immobilisation possible | CR R431-1 | idem | idem |
| 107 | Distance de sécurité | >= 2 secondes ; >= 50 m hors agglomération pour PTAC > 3,5 t ou longueur > 7 m | CR R412-12 | Légifrance via legi.mjs | depuis 2025-06-03 |
| 108 | Distance : sanction | 4e classe (3 points selon JF) | CR R412-12 V | https://www.justice.fr/fiche/permis-conduire-bareme-points-retires-infraction | JF 27/02/2026 |
| 109 | Bande d'arrêt d'urgence | Interdite ; 4e classe ; 3 points ; suspension <= 3 ans | CR R412-8 | Légifrance via legi.mjs | depuis 2012-01-04 |
| 110 | Feu rouge | Arrêt absolu ; 4e classe ; 4 points (JF) | CR R412-30 | https://www.justice.fr/fiche/permis-conduire-bareme-points-retires-infraction | JF 27/02/2026 |
| 111 | Champ de vision / mouvements du conducteur | Ne pas être réduits ; 2e classe | CR R412-6 II-III | Légifrance via legi.mjs | depuis 2008-08-01 |

### G. Barème de points et classes de contraventions

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 112 | Amende forfaitaire 1re classe | 11 EUR (majorée 33) | CPP | https://www.justice.fr/fiche/amende-forfaitaire-cas-contravention-code-route | JF 11/01/2025 |
| 113 | 2e classe | 35 EUR (minorée 22, majorée 75) | CPP | idem | idem |
| 114 | 3e classe | 68 EUR (minorée 45, majorée 180) | CPP | idem | idem |
| 115 | 4e classe | 135 EUR (minorée 90, majorée 375) | CPP | idem | idem |
| 116 | 5e classe | 200 EUR (minorée 150) | CPP | idem | idem |
| 117 | Plafond contravention | 1 500 EUR (3 000 EUR en récidive) pour la 5e classe ; 4e classe max 750 EUR | CP 131-13 | https://www.justice.fr/fiche/amende-forfaitaire-cas-contravention-code-route | JF 11/01/2025 (plafond détaillé NON VÉRIFIÉ) |
| 118 | Délais de paiement | Minorée : 15 jours (ou immédiatement) ; normale : 45 jours ; majorée ensuite | CPP | idem | idem (délais exacts NON VÉRIFIÉS) |
| 119 | Non-respect priorité piéton / zone piétonne | 6 points | CR R415-11 | https://www.justice.fr/fiche/permis-conduire-bareme-points-retires-infraction | 27/02/2026 |
| 120 | Sens interdit, stop, cédez-le-passage, priorité | 4 points chacun (4e classe) | CR | idem | idem |
| 121 | Ligne continue | Chevauchement 1 pt ; franchissement 3 pts | CR | idem | idem |
| 122 | Dépassement dangereux | 3 points ; accélérer quand on est dépassé : 2 points | CR | idem | idem |
| 123 | Passage à niveau : ne pas dégager les voies | 6 points | CR | idem | idem |
| 124 | Refus d'obtempérer | Délit : 2 ans, 15 000 EUR ; 5 ans / 75 000 EUR (7 ans / 100 000 EUR) si danger direct ; 6 points | CR L233-1, L233-1-1 | Légifrance via legi.mjs | 2026-08-19 |
| 125 | Rodéos | 2 ans, 30 000 EUR (3 ans / 45 000 EUR si aggravé) ; forfaitaire 800 EUR | CR L236-1 | Légifrance via legi.mjs | 2026-08-19 |
| 126 | Délit de fuite | 3 ans, 75 000 EUR ; suspension <= 5 ans | CR L231-1 (CP 434-10, 434-45) | Légifrance via legi.mjs | 2025-07-10 |

### H. Retrait, rétention, suspension, immobilisation

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 127 | Rétention : durée | 72 h max ; 120 h si vérifications en laboratoire (alcool/stupéfiants) | CR L224-1, L224-2 | https://www.service-public.gouv.fr/particuliers/vosdroits/F1040 | SP 24/08/2026 |
| 128 | Rétention : cas | Alcool, stupéfiants, refus, excès >= 40 km/h intercepté, accident mortel/corporel soupçonné de téléphone/vitesse/priorité, refus d'obtempérer, rodéo | CR L224-1 | idem | idem |
| 129 | Suspension préfectorale : délai de décision | 72 h (120 h si vérification labo) après la rétention ; sinon permis restitué | CR L224-2 | https://www.service-public.gouv.fr/particuliers/vosdroits/F14836 | SP 12/10/2026 |
| 130 | Suspension préfectorale : durée | 6 mois max ; 1 an pour accident mortel/corporel, alcool, stupéfiants, refus, refus d'obtempérer ; doublée pour conducteurs professionnels de personnes | CR L224-2 II, L224-8 | idem | idem |
| 131 | Suspension : reprise | Visite médicale si > 1 mois ; examen psychotechnique si >= 6 mois ; pas de permis blanc pour la suspension administrative | SP | idem | 12/10/2026 |
| 132 | Conduire pendant la rétention | 2 ans, 4 500 EUR, 6 points | SP F1040 | https://www.service-public.gouv.fr/particuliers/vosdroits/F1040 | 24/08/2026 |
| 133 | Immobilisation / fourrière | Possible sur délit ou 5e classe avec confiscation encourue, avec autorisation du procureur | CR L325-1-1 | Légifrance via legi.mjs | depuis 2026-06-26 |
| 134 | Après accident mortel/corporel | Examen médical sous 72 h à ses frais | SP F2881 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2881 | 27/08/2026 |
| 135 | RIPOST : substances psychoactives | Nouvelle rétention/suspension pour usage détourné ou excessif (4° bis L224-1) ; décret fixant la liste | CR L224-1 4° bis | https://www.service-public.gouv.fr/particuliers/vosdroits/F14836 | 12/10/2026 |

### I. Documents, assurance, immatriculation, contrôle technique

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 136 | Documents exigibles | Titre de conduite (numérique ou papier), carte grise (remorque si PTAC > 500 kg), PV de contrôle technique pour certains véhicules, triangle, gilet | CR R233-1 | Légifrance via legi.mjs | depuis 2026-01-01 |
| 137 | Attestation d'assurance | Plus à présenter depuis le 01/04/2024 (fichier des véhicules assurés) | SP | https://www.service-public.gouv.fr/particuliers/vosdroits/F2794 | 02/02/2026 |
| 138 | Vignette d'assurance (carré vert) | Supprimée : NON VÉRIFIÉ (la fiche SP ne la mentionne pas ; R211-21-5 introuvable en base) | - | - | - |
| 139 | Ne pas présenter immédiatement | 1re classe (11 EUR, max 38 EUR) | CR R233-1 III | Légifrance via legi.mjs | 2026-01-01 |
| 140 | Délai de 5 jours | Ne pas justifier sous 5 jours : 4e classe (max 750 EUR) | CR R233-1 V | idem | idem |
| 141 | Assurance responsabilité civile | Obligatoire, même à l'arrêt si le véhicule peut circuler ; sans assurance : 3 750 EUR + peines complémentaires | CR L324-2 ; C. assur. L211-1 | Légifrance via legi.mjs | 2026-08-19 |
| 142 | Défaut d'assurance : peines complémentaires | Suspension <= 3 ans, annulation, confiscation, TIG, jours-amende ; peines cumulées sans confusion | CR L324-2 | idem | idem |
| 143 | Constat amiable | Déclaration à l'assureur sous 5 jours ouvrés (minimum légal) | C. assur. L113-2 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2149 | SR guide victimes (date non lue) |
| 144 | Contrôle technique : 1er | Dans les 6 mois précédant 4 ans après la 1re mise en circulation | CR R323-22 | Légifrance via legi.mjs | depuis 2017-02-23 |
| 145 | Contrôle technique : périodicité | Tous les 2 ans ensuite ; vente au-delà de 4 ans : CT < 6 mois | CR R323-22 | https://www.service-public.gouv.fr/particuliers/vosdroits/F2878 | SP 01/01/2026 |
| 146 | Contre-visite | Dans les 2 mois ; défaillance majeure valable 2 mois, critique valable le jour du contrôle | arrêté (SP) | idem | idem |
| 147 | Pas de CT valide | 4e classe (135 EUR, max 750 EUR) ; immobilisation, carte grise retenue, laissez-passer 7 jours | CR R323-1 | Légifrance via legi.mjs ; SP | 2025-12-09 |
| 148 | Collection | CT tous les 5 ans | CR R323-22 | Légifrance via legi.mjs | 2017-02-23 |
| 149 | Cession du véhicule | Déclaration de cession dans les 15 jours ; code de cession valable 15 jours | CR R322-4 | Légifrance via legi.mjs ; ANTS | depuis 2025-06-15 |
| 150 | Changement d'adresse sur la carte grise | 1 mois ; retard : 4e classe (135 EUR) | CR R322-? (NON VÉRIFIÉ) ; SP | https://www.service-public.gouv.fr/particuliers/vosdroits/F12118 | SP (date non lue) |
| 151 | Première immatriculation | Justifier assurance, permis, domicile ; remorque > 500 kg immatriculée | CR R322-1 | Légifrance via legi.mjs | depuis 2022-01-15 |
| 152 | Catégories M1/M2/M3 | M1 : <= 8 places hors conducteur ; M2 > 8 places, <= 5 t ; M3 > 5 t | CR R311-1 | Légifrance via legi.mjs | 2026-07-25 |

## Contradictions et points à trancher

- **Stupéfiants/refus** : JF (11/07/2025) donne 3 ans / 9 000 EUR pour l'usage mais 2 ans / 4 500 EUR pour le refus ; le CR consolidé (2026-08-19) donne 3 ans / 9 000 EUR pour les deux. Retenir le CR.
- **Refus alcool** : SP annonce 3 ans / 9 000 EUR (aligné sur CR L234-8). Avant RIPOST : 2 ans / 4 500 EUR. Éviter les questions datées sans mention d'année.
- **Siège enfant** : 135 EUR (SP F628, 02/11/2026) vs 750 EUR (brochure SR 2026). Le plafond 4e classe est 750 EUR ; ne pas poser de question sur le montant exact.
- **Âge du permis B** : R221-5 dit 17 ans révolus. La conduite seule avant 18 ans n'est pas confirmée : NON VÉRIFIÉ. Mieux vaut formuler « examen possible dès 17 ans » (SP F2826) sans conclure sur la conduite seule.
- **Loi RIPOST (2026-798)** : détails (500 EUR usage de stupéfiants, rétention psychoactifs) tirés de sources secondaires et de SP ; décrets d'application en attente.
- **Interdiction de louer/conduire un véhicule puissant en probatoire** : censurée le 14/08/2026 ; la fiche SP F2390 (15/01/2026) l'annonçait encore. Ne pas en faire une question.

## Idées de questions types ETG et pièges

1. **Taux d'alcool** : « Jeune conducteur, quel taux est autorisé ? » Piège : 0,2 g/l (pas 0 g/l) ; 0,5 pour les autres ; dès 0,8 g/l c'est un délit pour tous ; entre 0,2 (jeune) ou 0,5 (autres) et 0,8 : contravention de 4e classe avec 6 points.
2. **Pluie** : « Vitesse sur autoroute sous la pluie ? » 110 km/h (le jeune conducteur reste à 110 : sa limite de base est déjà 110). Piège : 110 sur route à chaussées séparées = 100 sous la pluie ; 80 sur routes ordinaires, pas de baisse en agglomération.
3. **Jeune conducteur** : « Vitesse max sur autoroute ? » 110 km/h (limite normale 130) ; sous la pluie la limite de base des autres conducteurs rejoint 110 (NON VÉRIFIÉ : valeur pluie exacte du jeune conducteur sur routes à 2 chaussées, R413-5 ne la précise pas).
4. **Points initiaux** : 6 points puis +2/an (3 ans) ou +3/an (AAC 2 ans). Piège : les durées 3 ans / 2 ans ; stage obligatoire si retrait >= 3 points.
5. **Récupération** : 6 mois pour 1 point ; 2 ans en général ; 3 ans si délit ou 4e/5e classe ; stage jusqu'à 4 points/an. Piège : le délai court à partir de la date du paiement de la dernière amende.
6. **Délit de grand excès** : « À partir de quel dépassement est-ce un délit ? » 50 km/h, dès la 1re fois depuis 29/12/2025. Piège : l'ancienne réponse « 5e classe » est périmée.
7. **Documents à bord** : « Faut-il présenter l'attestation d'assurance ? » Non depuis le 01/04/2024. Obligatoires : permis, carte grise. Piège : « vignette » (NON VÉRIFIÉ) et « 5 jours pour présenter ».
8. **Téléphone** : « Oreillettes autorisées ? » Non ; 135 EUR, 3 points. Piège : GPS/aide à la conduite non visés ; téléphone en main = sanction même arrêté en circulation (feu rouge).
9. **Ceinture** : points seulement pour le conducteur. Piège : passager adulte non attaché = amende, pas de points ; conducteur = 3 points.
10. **Enfants** : < 10 ans retenue adaptée ; devant seulement dans les 3 cas de R412-3. Piège : 10 ans et plus = ceinture.
11. **PTAC / catégories** : B = PTAC <= 3,5 t ; remorque <= 750 kg libre ; somme <= 3,5 t sans mention ; 3,5-4,25 t = B96 ; > 4,25 t = BE.
12. **Poids lourds** : > 3,5 t = 90 sur autoroute ; > 12 t articulé = 60 sur route ordinaire. Piège : ensemble voiture + caravane dont le PTRA dépasse 3,5 t suit R413-8.
13. **Rétention vs suspension** : 72 h / 120 h ; suspension 6 mois max (1 an alcool/stup/accident) ; le préfet décide, pas le juge. Piège : « retrait » ≠ « suspension » ≠ « annulation » (juge, interdiction de repasser) ≠ « invalidation » (solde nul).
14. **Contrôle technique** : 4 ans puis 2 ans ; contre-visite 2 mois ; vente au-delà de 4 ans : CT de moins de 6 mois.
15. **Assurance** : « Faut-il assurer un véhicule garé non utilisé ? » Oui s'il peut circuler ; 3 750 EUR.
16. **Distances** : 2 secondes ; 50 m pour PTAC > 3,5 t hors agglomération.
17. **Cession** : déclaration en 15 jours ; changement d'adresse sous 1 mois.
18. **Accident** : constat amiable à envoyer sous 5 jours ouvrés ; délit de fuite = 3 ans, 75 000 EUR.
19. **Radar** : marge 5 km/h ou 5 %. Piège : la vitesse retenue est inférieure à la vitesse mesurée ; voiture-radar : marge de 10.
20. **Ordre de gravité** : contravention (amende) / délit (tribunal correctionnel, prison) ; 6 points = retrait de la moitié du capital d'un permis normal.

Pièges de formulation à éviter dans les questions : chiffres soumis à actualités (stupéfiants, refus, amendes RIPOST), « 0 g/l » (n'existe pas), « 90 km/h » sur route ordinaire (80 km/h par défaut, 90 seulement sur sections signalées ou décidé localement).

## Scénarios de mise en situation candidats

1. **Autoroute sous la pluie, jeune permis** : un conducteur titulaire du permis depuis 14 mois roule à 120 km/h sur autoroute sous la pluie. Quelle limite ? Quelles conséquences (points, stage obligatoire dès 3 points retirés) ? Variation : même vitesse, permis de 5 ans.
2. **Contrôle routier** : un conducteur a laissé sa carte grise à la maison. Que peut-il faire sous 5 jours ? Quelle amende ? Variation : assurance non présentée.
3. **Soirée entre amis** : un conducteur au permis probatoire de 8 mois soufflé à 0,3 g/l. Infraction ? Points (6) ? Variation : conducteur ordinaire à 0,3 g/l.
4. **Retour de week-end avec caravane** : voiture 1,6 t + remorque 1,6 t PTAC. Quelle catégorie de permis ? Quelle vitesse sur autoroute ? Variation : somme des PTAC 3,9 t (B96).
5. **Trajet avec enfants** : 3 enfants (3, 7, 12 ans) dans une voiture à 5 places. Qui doit être retenu comment ? Qui paie l'amende ? Peut-on mettre le plus jeune devant ?
6. **Radar** : flashé à 87 km/h sur route limitée à 80 (marge 5 km/h). Vitesse retenue ? Sanction ? Variation : 135 km/h sur une route limitée à 80 km/h (excès de 55 : délit, 6 points).
7. **Panne et vente** : un vendeur cède sa voiture de 6 ans ; quel contrôle technique ? Quel délai de déclaration de cession ?
8. **Téléphone** : conducteur arrêté au feu rouge qui tient son téléphone. Infraction ? Points, amende, risque de suspension préfectorale.
9. **Accident matériel** : deux voitures, constat amiable signé par un seul. Quand déclarer au sinistre ? Rôle de l'assurance ; une des deux voitures n'est pas assurée (3 750 EUR, FVA).
10. **Retrait de points** : conducteur à 12 points commet un excès de 35 km/h (3 points) puis 2 ans plus tard une infraction à 1 point. Quand retrouve-t-il ses 12 points ? Variation : le premier est un délit (3 ans).
11. **Rétention** : conducteur à 0,9 g/l : qui retient le permis ? Combien de temps ? Que décide le préfet ? Variation : excès de 42 km/h intercepté.
12. **Éthylotest et refus** : un conducteur refuse le dépistage d'alcool. Quelle infraction (délit, 3 ans / 9 000 EUR), points, risques.

## Sources principales consultées

- https://www.service-public.gouv.fr/particuliers/vosdroits/F19460 (vitesse, 29/12/2025)
- https://www.service-public.gouv.fr/particuliers/vosdroits/F2390 (probatoire, 15/01/2026)
- https://www.service-public.gouv.fr/particuliers/vosdroits/F1685 (récupération, 17/09/2025)
- https://www.service-public.gouv.fr/particuliers/vosdroits/F2881 (alcool, 27/08/2026)
- https://www.service-public.gouv.fr/particuliers/vosdroits/F2794 (documents, 02/02/2026)
- https://www.service-public.gouv.fr/particuliers/vosdroits/F1040 (rétention, 24/08/2026) ; F14836 (suspension, 12/10/2026)
- https://www.service-public.gouv.fr/particuliers/vosdroits/F628 (ceinture, 02/11/2026) ; F2878 (CT, 01/01/2026) ; F2827 (permis B, 09/03/2026) ; F2826 (AAC, 16/03/2026)
- https://www.service-public.gouv.fr/particuliers/actualites/A19086 (téléphone, 08/10/2026)
- https://www.justice.fr/fiche/permis-conduire-bareme-points-retires-infraction (27/02/2026) ; /amende-forfaitaire-cas-contravention-code-route (11/01/2025) ; /drogue-volant (11/07/2025)
- https://www.onisr.securite-routiere.gouv.fr/etat-de-linsecurite-routiere/bilans-annuels-infractions-et-permis-points/bilan-2025-des-infractions-au-code-de-la-route (03/12/2026)
- Code de la route (base Légifrance consolidée 2026-11-26), articles : L211-3, R211-5, L221-2, R221-4, R221-5, L223-1, R223-1, L223-5, L223-6, R223-3, R223-4, L224-1, L224-2, L224-8, L231-1, L233-1, L233-1-1, L234-1, L234-2, L234-8, R234-1, L235-1, L235-2, L235-3, L236-1, L324-2, L325-1-1, R311-1, R322-1, R322-4, R323-1, R323-22, R233-1, R412-1, R412-2, R412-3, R412-6, R412-6-1, R412-8, R412-12, R412-30, R413-2, R413-3, R413-5, R413-6, R413-7, R413-8, R413-17, L413-1, R431-1, L130-9.
