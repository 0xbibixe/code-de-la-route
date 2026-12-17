# 04 - Les autres usagers de la route (recherche ETG)

Date de la recherche : 2026-12-17. Méthode : WebSearch/WebFetch uniquement.

Légende de fiabilité (colonne Fait) :
- **[O]** = source officielle (service-public, ecologie.gouv, interieur.gouv, Assemblée nationale).
- **[S]** = source secondaire sérieuse (auto-école en ligne, assureur, justice.fr) : à recouper sur Légifrance avant intégration.
- **NON VÉRIFIÉ** = non confirmé par une page lue ; ne pas publier tel quel.

Limite : Légifrance et securite-routiere.gouv.fr ont renvoyé 403/404 au fetch. Les numéros d'articles viennent donc de pages tierces ou de recoupements ; ceux marqués « art. à confirmer » doivent être revérifiés.

Sources (clés utilisées dans les tableaux) :
- S1 https://www.service-public.gouv.fr/particuliers/actualites/A19037 (publié 12/08/2026)
- S2 https://www.ecologie.gouv.fr/politiques-publiques/trottinettes-electriques-edpm-reglementation-vigueur (publié 01/07/2020, MAJ 06/02/2026)
- S3 https://www.legipermis.com/infractions/non-respect-passage-pieton.html (vérifié 11/03/2026)
- S4 https://www.service-public.gouv.fr/particuliers/vosdroits/F308 (vérifié 11/08/2026 ; le contenu récupéré traitait vélo enfant + EDPM + trottinette)
- S5 https://www.service-public.gouv.fr/particuliers/vosdroits/F34169 (vérifié 10/06/2026)
- S6 https://www.justice.fr/fiche/ceinture-securite-siege-auto-regles-circuler-voiture (MAJ 03/10/2025)
- S7 https://www.lepermislibre.fr/code-route/velos-trottinettes-regles-partage-route-conducteurs-ignorent (MAJ 04/06/2026)
- S8 https://www.envoituresimone.com/code-de-la-route/cours/autres-usagers/usagers-vulnerables/2roues (date non indiquée)
- S9 https://www.digischool.fr/articles/auto/regles-de-priorite/vehicules-prioritaires-code-de-la-route/ (été 2026)
- S10 https://www.digischool.fr/articles/auto/marquages-au-sol/sas-velo-code-de-la-route/ (date non indiquée)
- S11 https://www.envoituresimone.com/code-de-la-route/cours/circulation/priorite/transport-commun (date non indiquée)
- S12 https://www.envoituresimone.com/code-de-la-route/cours/autres-usagers/usagers-vulnerables/pietons (date non indiquée)
- S13 https://www.interieur.gouv.fr/actualites/communiques-de-presse/pour-meilleure-visibilite-des-cyclistes-et-des-trottinettistes (décret du JO 29/11/2024 ; page lue via extrait de recherche seulement, fetch 403)
- S14 Légifrance R412-12 https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006842131 (version en vigueur au 04/06/2025, lu via extrait de recherche) + Assemblée nationale https://questions.assemblee-nationale.fr/dyn/16/questions/QANR5L16QE195.pdf
- S15 https://www.service-public.gouv.fr/particuliers/vosdroits/F2890 (vérifié 10/06/2025, via extrait)
- S16 https://www.groupama.fr/assurance-agricole/conseils/reglementation-conduite-convoi/ (date non indiquée) ; MSA https://gironde.msa.fr/lfp/documents/98760/339903243/Guide+Circulation+engins+agricoles.pdf
- S17 https://interieur.gouv.fr/content/download/7450/70516/file/pieton-route-droits-devoirs.PDF (via extrait de recherche ; date non indiquée)
- S18 https://www.digischool.fr/articles/auto/regles-de-priorite/refus-de-priorite-aux-pietons/ ; https://www.actiroute.com/reglementation/bareme-infractions/refus-de-priorite-vehicule-prioritaire/
- S19 https://www.police.be/5299/node/4040 (Belgique : à NE PAS utiliser pour la France, cité pour comparaison)

## 1. Piétons

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 1 | Obligation du conducteur de céder le passage au piéton qui s'engage régulièrement ou manifeste clairement l'intention de traverser | « au besoin en s'arrêtant » ; vaut aussi en aire piétonne et zone de rencontre [S] | R415-11 | S3 | 11/03/2026 |
| 2 | Amende refus de priorité au piéton | 135 EUR forfaitaire (90 minorée / 375 majorée), contravention 4e classe, max 750 EUR [S] | R415-11 | S3 | 11/03/2026 |
| 3 | Retrait de points refus de priorité au piéton | 6 points (contre 4 avant le décret 2018-795 du 17/09/2018) [S] | R415-11 | S3 | 11/03/2026 |
| 4 | Suspension de permis possible pour refus de priorité au piéton | jusqu'à 3 ans, éventuellement limitée hors activité professionnelle [S] | R415-11 (peine compl.) | S3 | 11/03/2026 |
| 5 | Le piéton doit utiliser un passage protégé s'il en existe un à proximité | à moins de 50 m [S] | R412-37 (confirmé : « à moins de 50 mètres » ; texte Code de la route R412-37, base Légifrance consolidée 2026-11-26) | S12 | NON DATÉ |
| 6 | Amende du piéton qui traverse hors passage protégé à moins de 50 m | 1re classe (R412-43 confirmé, base Légifrance consolidée 2026-11-26) ; montant 4 EUR [S] |  R412-43 | https://www.cidj.com/vie-quotidienne/transports/les-droits-et-les-devoirs-du-pieton | NON DATÉ |
| 7 | Hors agglomération sans trottoir ni accotement praticable, le piéton marche... | sur le côté gauche de la chaussée, face à la circulation [S] | R412-36 (confirmé, base Légifrance consolidée 2026-11-26 : hors agglo bord gauche, sauf circonstances ; fauteuil roulant et cycle/moto poussés : bord droit) | S12 | NON DATÉ |
| 8 | Le piéton doit utiliser trottoirs, aires piétonnes ou accotements quand ils existent | obligation [S] | R412-34 I (confirmé, base Légifrance consolidée 2026-11-26 ; exclut aires piétonnes, zones de rencontre, voies vertes) ; R412-35 (autres parties de la route si pas de trottoir) | S12 | NON DATÉ |
| 9 | Zone de rencontre : vitesse max et priorité | 20 km/h ; piétons prioritaires sur toute la zone [S] | R110-2 (confirmé : 20 km/h, piétons sur chaussée et prioritaires ; base Légifrance consolidée 2026-11-26) | S7 | 04/06/2026 |
| 10 | Dépassement d'un piéton : écart latéral minimal | 1 m en agglomération, 1,50 m hors agglomération (confirmé R414-4 IV : véhicule à traction animale, engin à deux ou trois roues, piéton, cavalier, animal ; base Légifrance consolidée 2026-11-26) [O] | R414-4 IV | S17 / S12 | NON DATÉ |
| 11 | Mortalité piétons en France | environ 500 tués et 4 000 blessés par an [S, chiffre ancien] | - | S17 | NON DATÉ |
| 12 | Part des plus de 75 ans parmi les piétons tués | 36 % des tués pour moins de 25 % de la population [S, chiffre ancien] | - | S17 | NON DATÉ |
| 13 | Enfants de moins de 8 ans à vélo sur trottoir | autorisé, 6 km/h max, sans gêner les piétons ; assimilé à un piéton [O] | R412-34 I bis (confirmé : allure du pas, sans gêne ; base Légifrance consolidée 2026-11-26) | S4 | 11/08/2026 |
| 14 | Enfant de moins de 8 ans à petit vélo : règles piéton | feux piétons, passages protégés à moins de 50 m, casque [O] | - | S4 | 11/08/2026 |
| 15 | Personne en fauteuil roulant à allure du pas, poussant fauteuil ou poussette | assimilée à un piéton [S] | R412-34 II (confirmé : voiture d'enfant, cycle/EDPM/cyclomoteur menés à la main, fauteuil roulant mû par la personne ou à l'allure du pas ; base Légifrance consolidée 2026-11-26) | S17 | NON DATÉ |
| 16 | Indemnisation du piéton victime (loi Badinter) | indemnisation intégrale des dommages corporels par l'assureur du conducteur ; exceptions : faute volontaire, autoroute/voie express, ivresse [S] | loi du 5 juillet 1985 | S17 | NON DATÉ |
| 17 | Faute inexcusable : enfants de moins de 16 ans et plus de 70 ans | jamais considérés comme ayant commis une faute inexcusable [S] | loi 1985, art. 3 (à confirmer) | S17 | NON DATÉ |
| 18 | Canne blanche, mal-voyants | règle de ralentir/s'arrêter, priorité absolue au porteur de canne blanche : NON VÉRIFIÉ (non retrouvé dans les pages lues) | R415-11 par extension | - | - |
| 19 | Aire piétonne : vitesse véhicules autorisés | allure du pas, piétons prioritaires : NON VÉRIFIÉ chiffre exact | R110-2 | - | - |
| 20 | Hors agglomération, piéton groupe (+ cortège) | NON VÉRIFIÉ | R412-42 | - | - |

## 2. Cyclistes

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 21 | Écart latéral minimal lors du dépassement d'un cycliste | 1 m en agglomération, 1,50 m hors agglomération [S] | R414-4 | S7 | 04/06/2026 |
| 22 | Mesure de l'écart | de la partie la plus à gauche du cycle à la partie la plus à droite du véhicule dépassant [S] | R414-4 | S7 | 04/06/2026 |
| 23 | Sanction du non-respect de l'écart | 4e classe (135 EUR), 3 points, suspension possible 3 ans (confirmé R414-4 V-VII, base Légifrance consolidée 2026-11-26) | R414-4 | S7 | 04/06/2026 |
| 24 | Ligne continue : dépassement d'un cycle | chevauchement autorisé, franchissement complet (4 roues) non autorisé [S] | R412-19 al. 2 (confirmé : chevauchement autorisé pour dépasser EDPM, cyclomobile léger ou cycle dans les conditions de R414-4 ; franchissement = 3 points, chevauchement = 1 point ; base Légifrance consolidée 2026-11-26) | S8 | NON DATÉ |
| 25 | Le sas vélo : conducteurs motorisés au feu rouge | s'arrêter à la ligne d'arrêt reculée ; ne pas s'engager dans le sas [S] | R415-15 2° (confirmé : deux lignes d'arrêt, ligne avancée peut être autorisée aux cyclomoteurs ; base Légifrance consolidée 2026-11-26) | S10 | NON DATÉ |
| 26 | Entrer dans le sas au feu vert | 2e classe, 35 EUR forfaitaire / 75 EUR majorée [S] | R415-2 al. 2 (confirmé : s'engager entre les deux lignes d'arrêt si risque d'y être immobilisé ; 2e classe ; base Légifrance consolidée 2026-11-26). NB : l'énoncé « entrer au feu vert » est une lecture de S10 : le texte vise le risque d'immobilisation | S10 | NON DATÉ |
| 27 | Dépasser la ligne d'arrêt au feu rouge | 135 EUR, 4 points, suspension possible jusqu'à 3 ans [S] | R412-30 | S10 | NON DATÉ |
| 28 | Qui peut se placer dans la zone avancée | cycles, EDPM, cyclomobiles légers ; cyclomoteurs seulement si signalisation locale [S] | R415-15 | S10 | NON DATÉ |
| 29 | Le sas ne donne pas de priorité au cycliste | après feu vert, règles normales de circulation [S] | - | S10 | NON DATÉ |
| 30 | Casque vélo | obligatoire pour les moins de 12 ans (conducteur ET passager) [O] | R431-1-3 (confirmé : moins de 12 ans, conducteur et passager, casque attaché ; l'adulte responsable encourt 4e classe ; base Légifrance consolidée 2026-11-26) | S4 / S5 | 11/08/2026 ; 10/06/2026 |
| 31 | Amende absence de casque (enfant) | max 750 EUR, forfaitaire 135 EUR [O] | R431-1-3 III | S5 | 10/06/2026 |
| 32 | Casque pour 12 ans et plus à vélo | non obligatoire mais fortement recommandé [O] | - | S4 | 11/08/2026 |
| 33 | Éclairage vélo (nuit/visibilité insuffisante) | feu avant jaune ou blanc non éblouissant + feu arrière rouge non clignotant [O] | R313-1 à R313-32-1 | S5 | 10/06/2026 |
| 34 | Catadioptres vélo | blanc avant, rouge arrière, orange sur roues (sauf pneus réfléchissants), orange sur pédales [O] | R313-4 s. | S5 | 10/06/2026 |
| 35 | Freins vélo | 2 freins en bon état (avant et arrière) [O] | art. à confirmer | S5 | 10/06/2026 |
| 36 | Avertisseur sonore vélo | sonnette audible à 50 m minimum [O] | R313-33 à R313-35 | S5 | 10/06/2026 |
| 37 | Gilet haute visibilité vélo | obligatoire hors agglomération la nuit ou de jour si visibilité insuffisante ; conducteur et passager ; marquage CE [O] | R431-1 s. | S5 | 10/06/2026 |
| 38 | Amende gilet | max 150 EUR, forfaitaire 35 EUR [O] | - | S5 | 10/06/2026 |
| 39 | Amende éclairage / freins / sonnette vélo | max 38 EUR, forfaitaire 11 EUR [O] | - | S5 | 10/06/2026 |
| 40 | Vélo adulte : où circuler | sur la chaussée ou piste/bande cyclable si elle existe ; trottoir seulement à la main [O] | - | S4 | 11/08/2026 |
| 41 | Panneau carré C113 (piste cyclable) | usage conseillé seulement (l'obligation vient du panneau rond B22a) [O] ; point B22a : NON VÉRIFIÉ dans la page | - | S4 | 11/08/2026 |
| 42 | Ne pas immobiliser/stationner sur piste cyclable | 135 EUR [S] | R417-10 (arrêt/stationnement gênant ; le cas précis « piste cyclable » n'a pas été retrouvé dans l'extrait lu : art. à confirmer) | S7 | 04/06/2026 |
| 43 | Franchir une ligne continue délimitant une bande cyclable | 135 EUR, 1 point [S] | à confirmer | S7 | 04/06/2026 |
| 44 | Refus de priorité à un cycliste | 135 EUR, 4 points [S] | R415-x (à confirmer) | S7 | 04/06/2026 |
| 45 | Double-sens cyclable | vélos autorisés à circuler dans les deux sens dans une rue à sens unique pour les autres véhicules (zones 30, zones de rencontre ; ailleurs sur signalisation) [S] | R412-28-1 (confirmé : chaussées à double sens pour cyclistes, EDPM, cyclomobiles légers quand vitesse max autorisée <= 30 km/h, sauf décision contraire ; base Légifrance consolidée 2026-11-26) | S7 / S8 | 04/06/2026 |
| 46 | Cyclistes à 2 de front : changement 2024 | suppression de l'obligation de se rabattre en aires piétonnes, zones de rencontre, voies vertes (priorité aux piétons maintenue) [O] | décret 2024-1074 | S13 | JO 29/11/2024 |
| 47 | Feu arrière vélo/EDPM : décret 2024-1074 | feu fixe, non clignotant [O] | R313-5 | S13 | JO 29/11/2024 |
| 48 | Éclairages supplémentaires autorisés (vélo/EDPM) | feux de position avant supplémentaires, clignotants orange facultatifs [O] | décret 2024-1074 | S13 | JO 29/11/2024 |
| 49 | Cyclistes : chiffres | environ 150 tués/an et 1 500 blessés hospitalisés [S, ancien] | - | S8 | NON DATÉ |
| 50 | Ouverture de portière (« dooring ») | interdit d'ouvrir une portière si danger ; 1re classe (confirmé R417-7, base Légifrance consolidée 2026-11-26) | R417-7 | - | - |
| 51 | Cédez-le-passage cycliste au feu (M12) | NON VÉRIFIÉ | R415-15-1 | - | - |

## 3. EDPM / trottinettes électriques

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 52 | Âge minimal | 14 ans (12 ans avant le 01/09/2023) [O] ; texte confirmé R412-43-3 I, en vigueur depuis 2024-11-29 (base Légifrance consolidée 2026-11-26) | R412-43-3 I | S2 | MAJ 06/02/2026 |
| 53 | Vitesse max (construction) | 25 km/h (confirmé R311-1 6.15 : vitesse max par construction > 6 et <= 25 km/h, une seule personne ; base Légifrance consolidée 2026-11-26) [O] | R311-1 6.15 | S2 | MAJ 06/02/2026 |
| 54 | Passagers | interdits : « ne peuvent transporter qu'un conducteur », 4e classe (confirmé R412-43-3 III-IV ; base Légifrance consolidée 2026-11-26) [O] | R412-43-3 III | S2 | MAJ 06/02/2026 |
| 55 | Équipements obligatoires depuis 01/07/2020 | feux avant et arrière, catadioptres, freins, avertisseur sonore [O] | décret 2019-1082 | S2 | MAJ 06/02/2026 |
| 56 | Trottoir | interdit sauf autorisation de l'autorité de police (allure du pas, 2e classe si gêne) ; à la main = assimilé piéton (confirmé R412-43-1 III 2° et R412-34 II 2° ; R412-43-2 concerne en réalité le remorquage/charge, et non le trottoir) [O] | R412-43-1 III 2° | S2 | MAJ 06/02/2026 |
| 57 | En agglomération | pistes/bandes cyclables obligatoires ; sinon routes <= 50 km/h, jamais de front ; aires piétonnes, accotements revêtus [O] (confirmé R412-43-1 I, base Légifrance consolidée 2026-11-26) | R412-43-1 I | S2 | MAJ 06/02/2026 |
| 58 | Hors agglomération | interdit sauf voies vertes et pistes cyclables (confirmé R412-43-1 II) [O] | R412-43-1 II | S2 | MAJ 06/02/2026 |
| 59 | Assurance responsabilité civile | obligatoire (opérateurs en free-floating assurent leurs utilisateurs) [O] | - | S2 | MAJ 06/02/2026 |
| 60 | Interdits en circulation | alcool/stupéfiants, écouteurs, téléphone en main [O] | - | S2 | MAJ 06/02/2026 |
| 61 | Amendes depuis 01/09/2023 | 135 EUR (4e classe) : infractions à R412-43-1 I-II et passager (R412-43-3 IV) ; 1 500 EUR (5e classe) : engin > 25 km/h par construction [O] | - | S2 | MAJ 06/02/2026 |
| 62 | Casque EDPM : règle nationale | pas d'obligation nationale (arrêtés locaux uniquement) [S] | - | S1 | 12/08/2026 |
| 63 | Casque obligatoire en 2026 (local) | depuis le 07/08/2026 : Paris, 92, 93, 94 « à toute heure », 135 EUR ; aussi 77, 06, 89 ; 84 (casque seul) [O] | arrêté préf. police 2026-00969 | S1 | 12/08/2026 |
| 64 | Équipement rétro-réfléchissant (zone Paris + PC, 2026) | gilet ou équipement rétro-réfléchissant à toute heure ; 35 EUR [O]. Règle nationale (R412-43-3 II, confirmé) : nuit ou visibilité insuffisante, 2e classe | arrêté 2026-00969 ; R412-43-3 II | S1 | 12/08/2026 |
| 65 | Dépassement d'un EDPM : écart latéral | mêmes distances que pour un cycliste (1 m / 1,50 m) [S] | R414-4 | S7 | 04/06/2026 |
| 66 | Zone avancée de feu : EDPM | autorisés dans le sas comme les cycles [S] | R415-15 | S10 | NON DATÉ |

## 4. Motos, cyclomoteurs, quads (angles morts, visibilité, distances)

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 67 | Permis AM (ex-BSR) cyclomoteur | à partir de 14 ans ; 50 cm3, 45 km/h [S] | art. à confirmer | S15 | 10/06/2025 |
| 68 | Distance latérale en croisement/dépassement d'un deux-roues | 1 m agglo / 1,50 m hors agglo pour tout « engin à deux ou à trois roues » (confirmé R414-4 IV, base Légifrance consolidée 2026-11-26) | R414-4 IV | S8 | NON DATÉ |
| 69 | Deux-roues peu visibles | moins visibles dans les rétroviseurs, « zone d'incertitude » [S] | - | S8 | NON DATÉ |
| 70 | Circulation inter-files : vitesse | 50 km/h max entre files ; interdit sur circulation dense et ralentie ; fin de l'expérimentation 2021 mentionnée mais statut actuel NON VÉRIFIÉ [S] | R414-? | S8 | NON DATÉ |
| 71 | Panneau interdiction de dépasser | n'interdit pas de dépasser un deux-roues sans side-car ni remorque [S] | R412-? | S8 | NON DATÉ |
| 72 | Morts deux-roues | ~900 tués/an, 25 % des tués (120 cyclo, 600 moto) [S, ancien] | - | S8 | NON DATÉ |
| 73 | Gants homologués CE pour deux-roues motorisés | obligatoires pour conducteur et passager (moto, tricycle, quadricycle, cyclomoteur) ; 3e classe, 1 point (confirmé R431-1-2, base Légifrance consolidée 2026-11-26) | R431-1-2 | https://www.allianz.fr/assurance-particulier/vehicules/assurance-2-roues/conseils-pratiques/permis-am.html | NON DATÉ |
| 74 | Deux-roues à contresens | autorisé en zone 30 et zone de rencontre à sens unique (si cycles) ; pour deux-roues motorisés : NON VÉRIFIÉ [S] | - | S8 | NON DATÉ |

## 5. Poids lourds, autocars, bus, tramways

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 75 | Distance de sécurité entre PL hors agglo | 50 m minimum quand véhicules ou ensembles > 3,5 t PTAC ou > 7 m se suivent à même vitesse hors agglo (confirmé R412-12 II, en vigueur depuis 2025-06-03, base Légifrance consolidée 2026-11-26) ; 4e classe, 3 points | R412-12 II | S14 | version au 04/06/2025 |
| 76 | Distance générale | 2 secondes minimum entre tout véhicule et celui qui précède (confirmé R412-12 I) [O] | R412-12 I | S14 | 04/06/2025 |
| 77 | Tunnel : distance supérieure possible | distances plus grandes imposables par l'autorité de police pour ouvrages à risques (R412-12 IV confirmé) ; panneau B17 en tunnel [S] | R412-12 IV | S14 | 04/06/2025 |
| 78 | Angles morts PL | à côté de la cabine, juste derrière, juste devant ; ne pas se mettre à droite d'un PL qui tourne [S] | - | https://www.digischool.fr/articles/auto/reglementation/angles-morts/ | NON DATÉ |
| 79 | Distance d'arrêt PL vs voiture | environ 2 fois plus longue (source canadienne) : NON VÉRIFIÉ pour la France | - | https://tc.canada.ca/fr/transport-routier/publications/partager-route-toute-securite | NON DATÉ |
| 80 | Giratoire : ne pas se faufiler dans l'angle mort d'un véhicule lourd | recommandation DREAL [S] | - | https://www.normandie.developpement-durable.gouv.fr/IMG/pdf/depliant_partage_de_la_route_cle5bfb54.pdf | NON DATÉ |
| 81 | Bus quittant son arrêt (agglo) | prioritaire dès clignotant ; ralentir et au besoin s'arrêter ; hors agglo règles générales [S] | R412-11 (confirmé : en agglomération, ralentir si nécessaire et au besoin s'arrêter pour laisser les véhicules de transport en commun quitter les arrêts signalés ; 2e classe ; base Légifrance consolidée 2026-11-26). Le « clignotant » n'est pas dans le texte | S11 | NON DATÉ |
| 82 | Dépasser un bus à l'arrêt | permis sauf interdiction (ligne continue) [S] | - | S11 | NON DATÉ |
| 83 | Voie de bus / tram | circuler dedans : 4e classe, 135 EUR [S] | R412-7 II (confirmé : voie réservée à certaines catégories, 4e classe ; base Légifrance consolidée 2026-11-26) | S11 | NON DATÉ |
| 84 | Tourner à droite en coupant voie de bus ou piste : céder le passage | obligation [S] | - | S11 | NON DATÉ |
| 85 | Tramway : sans feux ni panneaux | céder le passage au tramway [S] | R415-? | S11 | NON DATÉ |
| 86 | Bus scolaire à l'arrêt (France) | NON VÉRIFIÉ (seule source belge trouvée, S19) | - | S19 | - |

## 6. Véhicules prioritaires et facilités de passage

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 87 | Refus de céder le passage à un véhicule d'intérêt général prioritaire | 135 EUR (90 / 375), 4e classe, 4 points, suspension jusqu'à 3 ans [S] | R415-12 | S9 | 2026 |
| 88 | Usage des avertisseurs spéciaux | seulement en urgence, gyrophare et/ou sirène en fonctionnement [S] | R432-1, R432-2 (non relus) ; R415-12 confirmé : « en toutes circonstances » céder le passage aux VIG prioritaires annonçant leur approche par avertisseurs spéciaux, 4e classe, 4 points | https://media.roole.fr/quotidien/reglementation/vehicules-prioritaires-dans-quels-cas-les-laisser-passer | NON DATÉ |
| 89 | Véhicules à facilités de passage | non prioritaires au sens de R415-12 [S] | R432-? | https://www.groupama.fr/assurance-auto/conseils/vehicules-prioritaires/ | NON DATÉ |
| 90 | Changement 2026 : définition VIG prioritaire | décret 2026-652 du 22/07/2026, JO 24/07/2026, en vigueur 25/07/2026 ; réécrit point 6.5 de R311-1 ; ajoute : parquet (permanence pénale), préfet/directeur des opérations de secours, sûreté SNCF/RATP (équipe cynotechnique) [S, non recoupé au JO] | R311-1 6.5 (confirmé, en vigueur depuis 2026-07-25 : a) police, gendarmerie, douanes, pompiers, déminage, SMUR ; b) justice : détenus, permanence parquet ; c) préfet DOS ; d) sûreté SNCF/RATP équipe cynotechnique ; base Légifrance consolidée 2026-11-26) | S9 | 07/2026 |

## 7. Enfants, transport, covoiturage

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 91 | Enfant de moins de 10 ans en voiture | dispositif de retenue homologué adapté à sa morphologie [O] | R412-2 II (confirmé : moins de dix ans, système de retenue adapté à morphologie et poids ; 4e classe ; base Légifrance consolidée 2026-11-26) | S6 | 03/10/2025 |
| 92 | À partir de 10 ans | ceinture ; siège prévu jusqu'à 1,50 m [O/S] | R412-1 s. | S6 | 03/10/2025 |
| 93 | Enfant de moins de 10 ans à l'avant : exceptions | siège dos à la route airbag désactivé ; pas de place arrière ; banquette arrière sans ceinture ; sièges arrière inutilisables ; places arrière occupées par d'autres < 10 ans [O] | R412-2 | S6 | 03/10/2025 |
| 94 | Amende défaut de retenue enfant | max 750 EUR, forfaitaire 135 EUR ; pas de points mentionnés [O] | R412-1 à R412-5 | S6 | 03/10/2025 |
| 95 | Arrêté de référence | arrêté du 26/01/1995 [O] | - | S6 | 03/10/2025 |
| 96 | Vigilance abords d'écoles, comportement imprévisible des enfants | prudence accrue, ralentir [S] | - | S17 | NON DATÉ |
| 97 | Covoiturage : règles ETG | NON VÉRIFIÉ (non traité) | - | - | - |

## 8. Véhicules lents, agricoles, convois, animaux, cavaliers

| # | Fait | Valeur exacte | Art. | Source URL | Date source |
|---|---|---|---|---|---|
| 98 | Vitesse max engins agricoles | 25 ou 40 km/h selon homologation ; ensemble : vitesse du plus lent [S] | R311-1 / R413-12-1 | S16 | NON DATÉ |
| 99 | Gyrophare engin agricole | visible à 50 m ; feux de croisement allumés jour et nuit [S] | - | S16 | NON DATÉ |
| 100 | Convoi agricole groupe B | véhicule d'accompagnement, 2 panneaux « CONVOI AGRICOLE », 25 km/h [S] | arrêté 04/05/2006 | S16 | NON DATÉ |
| 101 | Transport exceptionnel | au-delà de 4,50 m de large ou 25 m de long [S] | R433-1 à R433-6 | S16 | NON DATÉ |
| 102 | Âge conducteur agricole | 16 ans ; 18 ans si automoteur ou ensemble > 2,50 m de large [S] | R221-20 | S16 | NON DATÉ |
| 103 | Dépassement et visibilité | dépassement interdit si visibilité insuffisante vers l'avant [S] | R414-4/R414-? | S16 | NON DATÉ |
| 104 | Animaux : règles | tout animal doit avoir un conducteur ; garder près du bord droit de la chaussée [S] | R412-44 (confirmé, 2e classe), R412-45 (confirmé, bord droit, 2e classe) ; base Légifrance consolidée 2026-11-26 | https://www.doctrine.fr/l/texts/codes/LEGITEXT000006074228/articles/LEGIARTI000006842167 | NON DATÉ |
| 105 | Cavaliers | soumis aux R412-34 et R412-48 (contenu : NON VÉRIFIÉ) [S] | R412-48 (confirmé : lanterne allumée la nuit hors agglo pour conducteurs d'animaux, sauf cavaliers ; 4e classe) ; R412-34 (concerne piétons, pas cavaliers : renvoi FFE douteux) | https://www.ffe.com/media/15711/download | NON DATÉ |
| 106 | Dépassement d'un cavalier/animal : écart | mêmes écarts 1 m / 1,50 m [S] | R414-4 | S12 | NON DATÉ |

## Idées de questions types ETG et pièges

1. Un piéton est sur le trottoir près d'un passage et regarde la chaussée : dois-je m'arrêter ? Piège : « intention manifeste » (R415-11) et non « déjà engagé » ; ne pas confondre avec l'obligation de s'arrêter uniquement si le piéton est engagé.
2. Combien de points perd-on pour refus de priorité à un piéton ? Piège : 6 points (pas 4) ; 135 EUR.
3. Écart de dépassement d'un cycliste : distracteurs 0,5 m / 1 m / 1,5 m / 2 m. Piège : 1 m agglo, 1,50 m hors agglo (R414-4).
4. Peut-on franchir une ligne continue pour dépasser un cycliste ? Piège : chevauchement oui, franchissement complet non.
5. Âge minimal EDPM : 12 ou 14 ans ? Piège : 14 ans depuis 01/09/2023.
6. Vitesse max EDPM, passager, trottoir : tous interdits/25 km/h ; casque non obligatoire au national (mais obligatoire à Paris et petite couronne depuis 08/2026).
7. Enfant de 9 ans, 1,40 m : à l'avant ? Piège : moins de 10 ans = retenue homologuée à l'arrière (exceptions R412-2).
8. Bus à l'arrêt avec clignotant : dois-je céder ? Piège : agglomération oui, hors agglo règles générales ; article à confirmer.
9. Sas vélo : un cycliste a-t-il priorité dans le sas ? Piège : non, simple zone d'attente ; l'automobiliste s'arrête à la ligne reculée.
10. Poids lourds : distance entre PL hors agglo : 50 m ; en plus de 2 secondes.
11. Angle mort PL : où ne pas se placer ?
12. Quel vélo équipé la nuit : feu avant blanc/jaune fixe ou clignotant ? Piège : feu arrière fixe non clignotant (décret 2024-1074).
13. Enfant de 11 ans à vélo sans casque : infraction (moins de 12 ans). Enfant de 12 ans : non obligatoire.
14. Zone de rencontre : 20 km/h, priorité piétons ; zone 30 : 30 km/h.
15. Véhicule prioritaire avec gyrophare seul vs sirène : n'obligent pas à brûler un feu (laisser passer sans infraction).
16. Tracteur lent : dépassement, signalisation (gyrophare).
17. Distinguer vélo des moins de 8 ans (piéton, 6 km/h) du vélo adulte.
18. Cyclistes à 2 de front : toujours autorisé hors agglo ? (attention aux changements 2024 : zones apaisées).

## Scénarios de mise en situation candidats

1. Passage piéton en agglomération : enfant sur le trottoir, balle qui roule ; conducteur à 40 km/h. Choix : freiner, klaxonner, continuer.
2. Sortie d'école : bus scolaire arrêté, enfants qui traversent derrière.
3. Dépassement d'un cycliste hors agglomération, ligne continue, véhicule en sens inverse au loin : 1,50 m impossible.
4. Tourner à droite en ville : cycliste dans l'angle mort sur piste cyclable ; priorité au cycliste.
5. Feu rouge avec sas vélo : cyclistes dans le sas, moto en retard ; où s'arrêter ?
6. Voiture arrêtée devant vous qui ouvre sa portière sur une bande cyclable (dooring).
7. Trottinette électrique sur trottoir et sur route de 80 km/h : infraction ?
8. Camion qui tourne à droite, vous êtes à sa droite sur un deux-roues.
9. Véhicule prioritaire (ambulance) derrière vous au feu rouge : que faire ?
10. Tracteur avec outil large sur route étroite, virage sans visibilité.
11. Cavalier ou troupeau sur route de campagne : ralentir, pas de klaxon.
12. Bus qui redémarre de son arrêt avec clignotant, vous roulez derrière.
13. Tramway au carrefour sans feu ; piéton PMR avec canne blanche au passage.
14. Enfant de 8 ans seul sur le siège passager parce que les places arrière sont occupées par 3 autres enfants de moins de 10 ans.

## Synthèse des points à revérifier sur Légifrance avant intégration

- Articles restant à confirmer : R417-10 (piste cyclable), R413 (zone 30), permis AM (R221-x), R431-1 vs casque.
- Décret 2026-652 (prioritaires) : relire le JO du 24/07/2026.
- Casque EDPM : arrêtés préfectoraux 2026, à ne pas présenter comme règle nationale.
- Faits chiffrés de mortalité (S8, S17) anciens : actualiser avec ONISR.
- Absents ou non vérifiés : covoiturage, canne blanche, bus scolaire (FR), statut actuel inter-files motos, amende gants moto, distance d'arrêt PL (France).

## Vérification Légifrance (scripts/legi.mjs, base consolidée 2026-11-26)

Articles relus sur le texte : R414-4, R415-11, R415-12, R415-15, R415-2, R412-2, R412-7, R412-11, R412-12, R412-19, R412-28-1, R412-30 (début), R412-34 à R412-37, R412-42, R412-43, R412-43-1 à R412-43-3, R412-44, R412-45, R412-48, R417-7, R431-1, R431-1-2, R431-1-3, R311-1 (6.5, 6.15, 4.1.3, 5.4), R110-2.

Faits supplémentaires confirmés (source : Code de la route <art.>, base Légifrance consolidée 2026-11-26) :

| # | Fait | Valeur exacte | Art. |
|---|---|---|---|
| 107 | Casque moto/cyclomoteur/quadricycle/tricycle à moteur | casque homologué attaché, conducteur et passager ; 4e classe, 3 points ; immobilisation possible | R431-1 |
| 108 | Gants deux-roues motorisés | obligatoires ; 3e classe, 1 point | R431-1-2 |
| 109 | Casque cycle : moins de 12 ans | conducteur et passager ; adulte (18 ans+) responsable : 4e classe | R431-1-3 |
| 110 | Ouverture de portière | interdite si danger ; 1re classe | R417-7 |
| 111 | Cycle autorisé en aire piétonne | dans les deux sens, allure du pas, sans gêne ; 2e classe si manquement à R431-9 | R431-9 |
| 112 | Obligation d'emprunter piste/bande cyclable | instituée par l'autorité de police (panneau), pas de plein droit pour cycles | R431-9 |
| 113 | Cyclomoteurs sur pistes cyclables | possible seulement par décision de l'autorité de police | R431-9 al. 2 |
| 114 | Marche piétons : cortèges/colonnes | colonne de max 20 m, éléments espacés de 50 m ; feux blanc/jaune avant, rouge arrière visibles à 150 m | R412-42 |
| 115 | Piéton : sanction | 1re classe | R412-43 |
| 116 | Cyclomobile léger | vitesse max par construction 25 km/h, <= 350 W, <= 30 kg | R311-1 4.1.3 |
| 117 | Machine agricole automotrice | 25 km/h par construction (40 km/h si largeur <= 2,55 m et seuils) | R311-1 5.4 |
| 118 | Cycle à pédalage assisté | 0,25 kW, assistance coupée à 25 km/h | R311-1 6.11 |
| 119 | EDPM sans trottoir en dérogation locale | route <= 80 km/h possible par décision motivée, avec casque, gilet, éclairage complémentaire | R412-43-1 III-IV |
| 120 | EDPM : remorquage | interdit de pousser/tracter une charge ou de se faire remorquer ; 2e classe | R412-43-2 |
| 121 | Arrêt au feu rouge | arrêt absolu, ligne d'arrêt si matérialisée | R412-30 |

Erreurs corrigées par rapport au premier jet : bus = R412-11 (pas R415-15) ; EDPM sur trottoir = R412-43-1 III ; R414-4 IV vise tout engin à 2 ou 3 roues (donc motos incluses) ; casque cycle = R431-1-3 (pas R431-1 s.) ; dooring = R417-7 ; renvoi cavaliers R412-34 invalidé.
