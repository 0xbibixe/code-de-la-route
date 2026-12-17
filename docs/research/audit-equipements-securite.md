# Audit d'exactitude : equipements-securite (57 questions)

Date de l'audit : 2026-12-17. Sources relues : `node scripts/legi.mjs` (Code de la route consolide au 2026-11-26) pour R412-1, R412-2, R412-3, R416-18, R416-19, R313-33, R313-35, R316-6, R412-6, R317-23, R431-1, R431-1-2, R234-1, R413-15 ; service-public F628 et F19459 (verifies le 2 novembre 2026) ; PDF du depliant « Le siege auto » (texte extrait).

Resultat : 51 OK, 6 CORRIGEES (metadonnees uniquement), 0 SUPPRIMEE. Aucune erreur de fond (regle fausse) trouvee. Aucune reference media/scene modifiee.

## Corrections

| id | verdict | probleme | correction | preuve |
|---|---|---|---|---|
| 1.6 | CORRIGE | source.date 2024-10-01 approximative (le depliant ne porte que « Octobre 2024 ») | date = 2024-11-12 (date du fichier PDF, 12/11/2024) ; ref precise l'edition | texte PDF : « DSR Octobre 2024 », « R44 ... ne peuvent plus etre commercialises depuis le 1er septembre 2024, mais peuvent continuer a etre utilises » |
| 1.7 | CORRIGE | meme fausse date | idem | PDF : « R129 ... selon la taille », « Isofix equipe tous les vehicules neufs depuis 2011 », « lettre E entouree d'un cercle » |
| 4.1 | CORRIGE | explication cite R316-6 (retroviseurs) mais ref/url ne mentionnent que R313-33 | ref : R313-33 (avertisseur) et R316-6 (retroviseurs) ; url inchangee (un seul url possible) | R313-33 : avertisseur homologue ; R316-6 : « systemes de vision indirecte » |
| 4.8 | CORRIGE | fait « avec triangle » dans R416-19 I, source ref seulement R416-18 | ref : R416-18 et R416-19 I | R416-19 I ; R416-18 |
| 2.8 | CORRIGE | regle siege avant (R412-3) non citee en ref | ref : R412-2 et R412-3 | R412-3 I |
| 6.9 | CORRIGE | retenue obligatoire (R412-2 II) non citee en ref | ref : R412-3 I 2 et R412-2 II | R412-3 I 2 ; R412-2 II |

Limite residuelle : 4.1, 4.8, 2.8, 6.9 s'appuient sur deux articles alors que le schema n'accepte qu'une url ; la ref nomme les deux.

## Questions OK (faits, seuils et bonnes reponses verifies)

| id | verdict | verification |
|---|---|---|
| 0.1, 0.2, 0.6 | OK | R412-1 I (« des lors que le siege ... en est equipe », avant et arriere) |
| 0.3, 0.7 | OK | R412-1 III-IV : 4e classe (135 euros forfaitaire, 750 max), 3 points |
| 0.4, 6.3 | OK | R412-1 II : taxi en service, certificat medical avec duree de validite ; ni trajet court ni place arriere ne dispensent |
| 0.5 | OK | F628 : « Chaque siege equipe d'une ceinture ... une seule personne » |
| 0.8 | OK | passager non attache : 4e classe (III) ; 3 points seulement pour le conducteur (IV) |
| 1.1, 1.2, 1.3, 1.4, 1.8, 6.2, 6.8 | OK | R412-2 I (3 ans, 18 ans), II (10 ans), III (derogations : morphologie, certificat, taxi/transport en commun) ; F628 (10 ans ou plus : ceinture) |
| 1.5 | OK | F628 : R129 par taille, R44 par poids |
| 2.1, 2.2, 2.3, 2.4 | OK | R412-3 I 1 a 3 : dos a la route + airbag desactive ; pas de siege arriere ; sieges arriere occupes par enfants de moins de 10 ans |
| 2.5, 6.5 | OK | F628 : airbag combine a la ceinture amortit le choc |
| 2.6, 2.7 | OK | R317-23 (en vigueur depuis 2026-10-24) : reemploi interdit, 3e classe, immobilisation possible |
| 3.1, 3.5, 3.7, 3.8, 6.1, 6.4 | OK | R416-19 I, II, III, V (gilet a portee de main, 4e classe defaut de port, 1re classe defaut de gilet, deux-roues sans triangle) |
| 3.2, 3.4, 6.6 | OK | F19459 : 30 metres ou plus ; pas obligatoire si la vie est en danger |
| 3.3 | OK | R416-19 I : virages, sommets de cotes, chargement tombe |
| 3.6 | OK | R416-19 V ; 1re classe max 38 euros ; pas de retrait de point |
| 4.2, 5.5, 5.8, 6.7 | OK | F19459 : 2 plaques, signal de detresse, roue de secours recommandee, ethylotest non obligatoire ; triangle obligatoire (R416-19 I) |
| 4.3 | OK | R313-35 : 4e classe, saisie possible |
| 4.4 | OK | F19459 : au moins 70 % |
| 4.5 | OK | R412-6 II (passagers, objets, objets non transparents) |
| 4.6, 4.7 | OK | R416-18 (dernier vehicule de la file) |
| 5.1, 5.2, 5.4 | OK | R431-1 : casque homologue attache, 4e classe, immobilisation, 3 points |
| 5.3 | OK | R431-1-2 : 3e classe, 1 point |
| 5.6 | OK | R413-15 (5e classe, 6 points) ; F19459 : jusqu'a 1 500 euros |
| 5.7 | OK | R234-1 I 2 : 0,50 g/l, 4e classe, 6 points (0,20 pour probatoires/transport en commun, exclus par « hors cas particuliers ») |
