# Audit d'exactitude : mecanique-equipements (88 questions)

Date de l'audit : 2026-12-17. Code de la route consolide au 2026-11-26 (`scripts/legi.mjs`). Pages service-public (F19459, F2878, F2828, A14389) relues le jour meme. PDF Securite routiere (depliant pneus, guide du bon conducteur) et rapport CNSR ADAS extraits et relus.

Resultat : 80 OK, 5 CORRIGEES, 3 SUPPRIMEES. Le cours compte maintenant 85 questions. Les ids de la lecon 2 sont renumerotes (2.4 a 2.9 deviennent 2.1 a 2.6).

## Questions modifiees ou supprimees

| id | verdict | probleme | correction | preuve |
|---|---|---|---|---|
| 1.1 | CORRIGE | Source ecologie.gouv (Preparer_son_vehicule.pdf) datee 2024-06-05, qui est la date serveur (Last-Modified, identique a l'autre PDF ecologie). L'assertion « ABS sans reduire les distances d'arret » n'est dans aucune source datee. | Choix reecrits sur ce que dit le CNSR (ABS : roues non bloquees, controle de trajectoire en freinant). « Raccourcit toujours » reste faux. Source = CNSR 2023-12-15. | Rapport CNSR, tableau ADAS, ligne ABS ; seance pleniere du 15 decembre 2023. |
| 1.2 | CORRIGE | Meme fausse date 2024-06-05. | Explication alignee sur le CNSR (ESP regle le couple de freinage pour corriger le comportement au regard de la commande du conducteur). | CNSR, ligne ESP. |
| 1.3 | CORRIGE | Meme fausse date. Description de l'AFU (« amplifie la pression ») absente de la source datee. | AFU reformulee : « aide a obtenir le taux de freinage le plus eleve possible ». Source = CNSR. | CNSR, ligne BAS/AFU. |
| 2.1 | SUPPRIME | Source = page constructeur Volkswagen sans aucune date (seul « © 2026 »). `source.date` mise a 2026-12-17 par defaut = fausse date. Aucune source officielle datee trouvee pour le code couleur des voyants (recherches securite-routiere, service-public, ecologie). | Question supprimee. | WebFetch de la page VW : « aucune date de publication ». |
| 2.2 | SUPPRIME | Idem 2.1 (meme source, meme fausse date). | Supprimee. | Idem. |
| 2.3 | SUPPRIME | Idem 2.1. Le media scene `mecanique-equipements-voyant-rouge-voie-rapide` est retire de `docs/scenes/mecanique-equipements.json`. | Supprimee. | Idem. |
| 7.5 | CORRIGE | Source ecologie (fausse date 2024-06-05, document de type Euromaster de 2018 environ). L'explication « sans mention pneus neige admis, il faut des chaines » est obsolete. B44 non verifiable avec une source datee. | Source = reponse ministerielle AN QE 3489 (JO 21/03/2023) : le B26 impose le port de chaines. | `questions.assemblee-nationale.fr/q16/16-3489QE.htm`. |
| 7.6 | CORRIGE | Meme source datee faussement. Option fausse « les pneus neige dispensent toujours de chaines » : la regle actuelle admet les pneus 3PMSF sauf panonceau exigeant des chaines. Le « 50 km/h » conseille n'est dans aucune source datee. | Question reecrite (4 choix, bonnes reponses 0, 2, 3) : port et non detention, 3PMSF reputes conformes sauf panonceau, amende de 2e classe (150 € max). | Reponse ministerielle AN QE 3489. |
| 7.7 | CORRIGE | Fausse date. « Ne doit pas etre active sur chaussee mouillee ou glacee » : formulation absolue absente de la source datee. | Enonce limite a la chaussee mouillee, explication CNSR (« peut etre inapproprie sous la pluie ou en trafic dense »). Scene `regulateur-pluie` alignee. | CNSR, section regulateur (usage sous la pluie). |

## Questions verifiees sans changement (OK)

| ids | verdict | verification |
|---|---|---|
| 0.1 a 0.10 | OK | R314-1 : sculptures apparentes, aucune toile, flancs sans dechirure, 4e classe (legi.mjs, en vigueur depuis 2020-08-26). Brochure SR pneus (mai 2005) : 1,6 mm, temoins d'usure, froid = moins de 3 km ou arret de plus de 2 h, +0,3 bar a chaud, ne jamais degonfler, verification mensuelle, eclatement, ordre du gonflage (8.1). Date 2005-05-02 conforme a la brochure (« MAI 2005 »). |
| 1.4 a 1.9 | OK | Guide du bon conducteur (DSR, septembre 2024) : 2 secondes ; reaction/freinage 14/14, 22/35, 30/67, 36/93 m. L'edition 2026 du guide donne les memes valeurs. Le jour « 10 » de la date n'est pas verifiable (mois exact). |
| 2.4 a 2.9 (anciens ids) | OK | R323-22 (1er controle dans les 6 mois avant 4 ans, puis 2 ans, mutation > 4 ans) ; R323-1 (4e classe, immobilisation, fourriere) ; service-public F2878 verifie le 01/01/2026 : critique = jour du controle, majeure = 2 mois, contre-visite 2 mois. |
| 3.1 a 3.10 | OK | R313-2 (100 m), R313-3 (30 m, 3e classe), R313-4 (150 m), R313-8 (feux avant facultatifs), R313-9 (arriere rouge, obligatoire depuis le 01/10/1990), R313-10 (au-dela de 2,10 m), R313-17, F19459 (ampoules recommandees). |
| 4.1 a 4.10 | OK | R416-1, R416-2, R416-5, R416-6, R416-7, R416-8, R416-9 relus ; guide DSR (feux de brouillard arriere interdits sous la pluie). |
| 5.1 a 5.10 | OK | R316-3 (70 %), R316-6, R412-6, R412-6-1 (4e classe, 3 points, 3 ans de suspension), R318-3 (4e classe), F19459 (roue de secours et ethylotest non obligatoires ; avertisseur de radar : 1 500 €, 6 points, saisie). |
| 6.1 a 6.10 | OK | R312-19, R312-20 (2,55 m), R312-21 (3 m), R312-22 (aplomb avant), R313-21 (0,40 m), guide DSR (signalisation des 1 m), F2828 (750 kg ; 3 500 kg ; mention 96 jusqu'a 4 250 kg ; 7 h). |
| 7.1 a 7.4 | OK | A14389 (publie le 20/10/2026) : du 1er novembre au 31 mars, 34 departements, 3PMSF, chaines ou chaussettes sur 2 roues motrices, pneus a clous exemptes, 4 saisons sans definition reglementaire. |
| 7.8 a 7.10 | OK | CNSR 2023-12-15 : limiteur vs regulateur, ACC sans detection des objets immobiles, TPMS, eCall. |
| 8.1 a 8.10 | OK | Memes sources que ci-dessus (R313-8, R416-7, R416-8, R416-6, R312-20 et 21, R313-3, R313-2, R412-6-1, A14389). |

## Points a surveiller

- Le code couleur des voyants (rouge, orange, vert) n'a plus de question. Les sources trouvees sont des sites prives ou constructeurs non dates. A reintroduire si une page officielle datee est trouvee.
- La brochure pneus de la SR date de 2005 et reste coherente avec R314-1 et l'arrete de 1985 (1,6 mm). La date de jour (02) provient du nom de fichier.
- Les references `media.ref` des questions supprimees : seule la scene `mecanique-equipements-voyant-rouge-voie-rapide` (ex-2.3) est retiree de `docs/scenes/mecanique-equipements.json`.
