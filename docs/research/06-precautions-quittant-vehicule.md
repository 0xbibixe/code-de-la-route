# Thème 6 : Précautions nécessaires à prendre en quittant le véhicule

Recherche du 2026-12-17. Méthode : pages officielles consultées en direct (WebFetch) + recherches web. Les faits non confirmés par une page consultée sont marqués **NON VÉRIFIÉ** (connaissance générale du Code de la route / de l'enseignement ETG, à confirmer avant publication dans l'app).

Mise à jour : les faits marqués « base Légifrance consolidée 2026-11-26 » ont été confirmés par le texte exact via `node scripts/legi.mjs`.

## Légende des sources

| Code | URL | Date de la source |
|---|---|---|
| [A] | https://www.service-public.gouv.fr/particuliers/vosdroits/F628 (ceinture, siège enfant, airbag) | Vérifié le 02/11/2026 |
| [B] | https://www.service-public.gouv.fr/particuliers/vosdroits/F19459 (équipements obligatoires voiture) | Vérifié le 02/11/2026 |
| [D] | https://www.digischool.fr/articles/auto/securite-routiere/emportierage-code-de-la-route/ (source secondaire, cite Légifrance R417-7) | Publié 07/09/2026, maj 07/10/2026 |
| [L1] | https://www.legifrance.gouv.fr/codes/id/LEGIARTI000030851525/2016-09-29/ (Code de la route, stationnement, à rouvrir pour l'article exact) | NON VÉRIFIÉ (non lu) |
| [P] | https://www.digischool.fr/articles/auto/reglementation/article-r417-10/ et .../article-r417-11/ (secondaires) | NON VÉRIFIÉ (dates non lues) |
| [SR] | https://www.securite-routiere.gouv.fr (page à identifier, non trouvée par la recherche) | NON VÉRIFIÉ |

## Faits

| # | Fait | Valeur exacte | Réf. | Source URL | Date source |
|---|---|---|---|---|---|
| 1 | Ouverture de portière : interdiction quand cela crée un danger | « Il est interdit à tout occupant d'un véhicule à l'arrêt ou en stationnement d'ouvrir une portière lorsque cette manoeuvre constitue un danger pour lui-même ou les autres usagers. » | R417-7 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R417-7) | en vigueur depuis 2001-03-25 ; base 2026-11-26 |
| 2 | Sanction ouverture portière dangereuse | Contravention de 1re classe (montants 11 € forfaitaire, 33 € majoré, 38 € max : sources secondaires [D], l'article ne cite que la classe) | R417-7 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R417-7) ; montants [D] | base 2026-11-26 |
| 3 | Points retirés pour ouverture dangereuse | Aucun retrait de points (l'article n'en prévoit pas) | R417-7 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R417-7) | base 2026-11-26 |
| 4 | Entrée en vigueur du texte R417-7 | 25 mars 2001 (la date du 1er juin 2001 donnée par [D] est inexacte) | R417-7 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R417-7) | base 2026-11-26 |
| 5 | Ouverture « à la hollandaise » (technique) | Ouvrir la portière avec la main opposée (conducteur : main droite ; passager avant : main gauche) : le buste pivote, regard dans l'angle mort | Pratique recommandée | NON VÉRIFIÉ officiel ; décrite par https://www.letribunaldunet.fr/lifestyle/ouverture-de-portiere-a-la-hollandaise-velo.html | non daté |
| 6 | Statut de l'ouverture hollandaise en France | Recommandée, aucune obligation confirmée dans le Code de la route ni à l'examen (aucune confirmation trouvée) | — | NON VÉRIFIÉ | — |
| 7 | Part des « emportiérages » dans les collisions voiture-cycliste en ville | « Près de 10 % » (chiffre attribué au ministère de la Transition écologique par un article secondaire) | — | NON VÉRIFIÉ ; https://www.letribunaldunet.fr/lifestyle/ouverture-de-portiere-a-la-hollandaise-velo.html | non daté |
| 8 | Avant d'ouvrir : contrôle | Regarder rétroviseur intérieur + extérieur + par-dessus l'épaule (angle mort) : cyclistes, deux-roues, piétons | Enseignement | NON VÉRIFIÉ [SR] | — |
| 9 | Sortie du véhicule à privilégier | Côté trottoir (côté droit en circulation à droite), jamais côté circulation si évitable | Enseignement | NON VÉRIFIÉ [SR] | — |
| 10 | Enfants à bord | Faire sortir les enfants côté trottoir, les surveiller et les tenir par la main hors du véhicule | Enseignement | NON VÉRIFIÉ [SR] | — |
| 11 | Sécurité enfants des portes arrière | Activer la sécurité enfants empêche l'ouverture des portes arrière de l'intérieur | Équipement | NON VÉRIFIÉ [SR] | — |
| 12 | Définition de l'arrêt | « immobilisation momentanée d'un véhicule sur une route durant le temps nécessaire pour permettre la montée ou la descente de personnes, le chargement ou le déchargement du véhicule, le conducteur restant aux commandes de celui-ci ou à proximité pour pouvoir, le cas échéant, le déplacer » | R110-2 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R110-2) | en vigueur depuis 2022-04-24 |
| 13 | Définition du stationnement | « immobilisation d'un véhicule sur la route hors les circonstances caractérisant l'arrêt » | R110-2 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R110-2) | en vigueur depuis 2022-04-24 |
| 14 | Arrêt ou stationnement dangereux | Contravention de 4e classe ; exemples : à proximité des intersections, virages, sommets de côte, passages à niveau lorsque la visibilité est insuffisante ; fourrière possible ; suspension de permis jusqu'à 3 ans possible | R417-9 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R417-9) | en vigueur depuis 2003-04-01 |
| 15 | Forfaitaire du stationnement dangereux | 4e classe (135 € forfaitaire, valeur usuelle ; l'article ne cite que la classe) | R417-9 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R417-9) | base 2026-11-26 |
| 16 | Retrait de points stationnement dangereux | « Toute contravention au présent article donne lieu de plein droit à la réduction de trois points du permis de conduire. » (contradiction levée) | R417-9 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R417-9) | base 2026-11-26 |
| 17 | Stationnement gênant | Contravention de 2e classe ; ex. devant entrées carrossables, en double file (sauf 2 roues), devant bornes de recharge, sur bande d'arrêt d'urgence sauf nécessité absolue, emplacements bus/taxi/livraison, ponts et tunnels (35 € forfaitaire : valeur usuelle) | R417-10 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R417-10) | en vigueur depuis 2022-01-15 |
| 18 | Stationnement très gênant | Contravention de 4e classe : ex. place PMR, passage piéton, trottoir (véhicule motorisé hors 2 roues), piste/bande cyclable, 5 m en amont d'un passage piéton, bouche d'incendie, voies réservées, bandes d'éveil ; fourrière possible | R417-11 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R417-11) | en vigueur depuis 2023-07-07 |
| 19 | Stationnement abusif | Plus de 7 jours ininterrompus au même point : contravention de 2e classe, immobilisation/fourrière possibles | R417-12 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R417-12) | en vigueur depuis 2001-03-25 |
| 20 | Stationnement sur trottoir | Voiture : très gênant (4e classe) ; motos/cyclomoteurs : gênant (2e classe) | R417-11 I-8°a ; R417-10 II-1° | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R417-10 et R417-11) | base 2026-11-26 |
| 21 | Stationnement unilatéral alterné semi-mensuel | Côté impair du 1er au 15, côté pair du 16 à la fin du mois (règle d'enseignement, article non retrouvé dans la base) | — | NON VÉRIFIÉ : `legi.mjs --grep` sans résultat probant | — |
| 22 | Arrêt/stationnement hors agglomération | Hors chaussée autant que possible ; sinon à droite (double sens), droite ou gauche (sens unique) ; 2e classe | R417-4 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R417-4) | en vigueur depuis 2015-07-04 |
| 23 | Frein à main | Toujours serré en quittant le véhicule (indispensable en pente, boîte automatique : position P + frein) | Enseignement | NON VÉRIFIÉ [SR] | — |
| 24 | Vitesse engagée (boîte manuelle) | Stationnement : 1re en montée, marche arrière en descente (et sur le plat, vitesse engagée aussi) | Enseignement | NON VÉRIFIÉ [SR] | — |
| 25 | Moteur | Couper le moteur, retirer la clé, ne jamais quitter le véhicule moteur tournant (vol, mouvement, pollution) | Enseignement | NON VÉRIFIÉ [SR] | — |
| 26 | Clés | Ne jamais laisser les clés sur le contact ni à portée d'un enfant ou à l'intérieur | Enseignement | NON VÉRIFIÉ [SR] | — |
| 27 | Verrouillage | Fermer à clé, vitres et toit ouvrant fermés, objets de valeur non visibles | Enseignement | NON VÉRIFIÉ [SR] | — |
| 28 | Antivol de direction | Braquer le volant pour engager le verrou, il bloque la direction à clé retirée | Équipement | NON VÉRIFIÉ [SR] | — |
| 29 | Stationnement en pente, montée avec trottoir | Roues avant braquées vers la chaussée (le véhicule viendrait buter sur le trottoir en reculant) | Enseignement | NON VÉRIFIÉ [SR] | — |
| 30 | Stationnement en pente, descente avec trottoir | Roues avant braquées vers le trottoir | Enseignement | NON VÉRIFIÉ [SR] | — |
| 31 | Stationnement en pente sans trottoir | Roues braquées vers le bas-côté (hors chaussée) | Enseignement | NON VÉRIFIÉ [SR] | — |
| 32 | Feux de détresse | À allumer en cas d'arrêt dangereux (panne, accident) | R313-? / enseignement | NON VÉRIFIÉ ; https://www.service-public.gouv.fr/particuliers/vosdroits/F19459 | 02/11/2026 |
| 33 | Gilet de haute visibilité : quand le porter | Doit être revêtu « lorsqu'il est amené à quitter un véhicule immobilisé sur la chaussée ou ses abords à la suite d'un arrêt d'urgence » | R416-19 II | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R416-19) ; [B] | en vigueur depuis 2015-05-10 |
| 34 | Gilet : où le ranger | « En circulation, le conducteur doit disposer de ce gilet à portée de main » (marquage CE : [B]) | R416-19 II | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R416-19) ; [B] | base 2026-11-26 |
| 35 | Triangle de présignalisation | Obligatoire d'avoir le triangle en circulation ; usage avec feux de détresse si le véhicule immobilisé constitue un danger ; 30 m minimum (distance : [B], non dans l'article) | R416-19 I | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R416-19) ; [B] pour 30 m | base 2026-11-26 |
| 36 | Dérogation triangle | Pas obligé de le placer si cela met la vie du conducteur en danger | R416-? | [B] (page A16302 consultée) | 02/11/2026 |
| 37 | Amende gilet / triangle | Non-usage/non-port (1er alinéa I et II) : 4e classe (135 €) ; ne pas disposer du gilet à portée de main (2e alinéa II) : 1re classe (jusqu'à 38 €) | R416-19 V | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R416-19) ; [B] | base 2026-11-26 |
| 38 | Pas de doublement d'amende si gilet et triangle manquent | Une seule contravention (réponse ministérielle rapportée) | — | NON VÉRIFIÉ ; https://www.quechoisir.org/actualite-gilet-et-triangle-pas-de-double-amende-n6751/ | non daté |
| 39 | Panne ou arrêt sur autoroute | Allumer les détresse, s'arrêter sur la BAU, mettre le gilet, sortir côté droit, se placer derrière la glissière, appeler le 112 ou la borne | Enseignement | NON VÉRIFIÉ [SR] | — |
| 40 | Arrêt sur chaussée/accotement/BAU | Interdit sauf nécessité absolue ; il faut alors s'immobiliser hors voies, sinon au plus près du bord droit, avec présignalisation ; 2e classe | R421-7 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R421-7) | en vigueur depuis 2023-07-07 |
| 41 | Enfant laissé seul dans la voiture | À proscrire : risque de chaleur, de manipulation du frein/clé, d'enlèvement | Enseignement | NON VÉRIFIÉ [SR] | — |
| 42 | Chaleur dans l'habitacle | Température pouvant dépasser 50 °C en quelques dizaines de minutes l'été, même fenêtres entrouvertes (ordre de grandeur) | — | NON VÉRIFIÉ | — |
| 43 | Animal laissé dans la voiture | Risque mortel (coup de chaleur) ; abandon / actes de cruauté passibles du Code pénal | C. pén. 521-1 | NON VÉRIFIÉ ; https://www.legifrance.gouv.fr | — |
| 44 | Mise en danger d'un enfant | Laisser un enfant seul peut relever de la mise en danger de la personne (Code pénal) | C. pén. 223-1 | NON VÉRIFIÉ | — |
| 45 | En cas d'enfant/animal enfermé par forte chaleur | Appeler le 17 / 112 ; ne pas hésiter à alerter plutôt qu'à attendre | — | NON VÉRIFIÉ | — |
| 46 | Avertisseur sonore | Obligatoire, homologué ; 3e classe (68 € forfaitaire, [B]) ; usage limité en agglomération (hors danger immédiat) : NON VÉRIFIÉ | R313-33 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R313-33) ; [B] | base 2026-11-26 |
| 47 | Passage piéton | Arrêt/stationnement empiétant sur un passage piéton : interdit (2e classe, R417-5) ; qualifié aussi très gênant (4e classe, R417-11 I-5°) ; stationnement dans les 5 m en amont : très gênant | R417-5 ; R417-11 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R417-5 et R417-11) | base 2026-11-26 |
| 48 | Distance de dépassement d'un cycliste | « à moins d'un mètre en agglomération et d'un mètre et demi hors agglomération » (cycliste, piéton, cavalier, 2-3 roues) ; 4e classe, 3 points | R414-4 IV | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R414-4) | en vigueur depuis 2003-06-22 |
| 49 | Dispositif d'alerte d'ouverture de portière (DOW) | Équipement en voie d'obligation sur véhicules neufs (réglementation européenne), date non confirmée | — | NON VÉRIFIÉ ; https://www.transitionvelo.com/velo-et-societe/des-systemes-dalerte-a-louverture-des-portieres-bientot-obligatoires-pour-proteger-les-cyclistes/ | non daté |
| 50 | Place PMR | Stationnement sans carte mobilité inclusion/GIC : très gênant, 4e classe | R417-11 I-3° | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R417-11) | base 2026-11-26 |
| 51 | Entrée carrossable, bouche d'incendie, arrêt de bus | Entrée carrossable et emplacement bus/taxi : gênant (2e classe) ; bouche d'incendie : très gênant (4e classe) | R417-10 ; R417-11 | Code de la route, base Légifrance consolidée 2026-11-26 (node scripts/legi.mjs R417-10 et R417-11) | base 2026-11-26 |
| 52 | Feux de position en stationnement de nuit | Hors agglomération : feux de position ou de détresse ; en agglo bien éclairée, non obligatoires | R313-? | NON VÉRIFIÉ | — |
| 53 | Boîte automatique | Frein à main + position P ; ne pas laisser en N | Enseignement | NON VÉRIFIÉ [SR] | — |
| 54 | Véhicule électrique / hybride | Vérifier que le véhicule est bien « éteint » (voyant READY) avant de sortir | Enseignement | NON VÉRIFIÉ [SR] | — |

## Idées de questions types ETG et pièges

1. « Pour ouvrir la portière sans danger, quelle main utiliser ? » Piège : la main côté portière (mauvais réflexe) ; bonne réponse : main opposée, regard dans l'angle mort.
2. « Je me gare en descente avec un trottoir à droite. Roues : vers le trottoir / vers la chaussée ? » Piège : inversion montée/descente.
3. « Quelle vitesse engagée en montée ? » (1re) / « en descente ? » (marche arrière). Piège : proposer le point mort.
4. « Je quitte la voiture quelques secondes pour acheter du pain. Que dois-je faire ? » Piège : clé laissée sur le contact, moteur tournant.
5. « Un enfant dans la voiture en été, vitres entrouvertes : est-ce sans danger quelques minutes ? » Non.
6. « À quelle distance place-t-on le triangle ? » 30 m. Piège : 50 m, 100 m ; et « le gilet se porte… avant de sortir » vs « après ».
7. « Je sors d'un véhicule en panne sur la BAU : côté ? » côté droit, derrière la glissière. Piège : côté chaussée.
8. « Quelle amende pour ouverture dangereuse ? » Piège : confondre avec 135 €. Réponse : 11 € (1re classe), 0 point.
9. « Les enfants sortent par… » côté trottoir.
10. « Le frein à main est-il nécessaire sur le plat ? » Oui, c'est une précaution de principe.
11. Piège de formulation : « stationner » vs « s'arrêter » (le conducteur reste présent à l'arrêt).
12. « Peut-on laisser un animal seul dans la voiture ? » avec chiffres de chaleur.

## Scénarios de mise en situation candidats

- S1 : Voiture garée le long d'un trottoir, piste cyclable côté conducteur, un cycliste approche : choisir la sortie et le geste d'ouverture (hollandaise).
- S2 : Rue en pente descendante, trottoir à droite : orientation des roues, vitesse engagée, frein à main (image des roues).
- S3 : Panne sur autoroute : enchaîner détresse, BAU, gilet, sortie côté droit, derrière glissière, appel.
- S4 : Parking de supermarché en été, bébé à l'arrière, « juste cinq minutes » : décision correcte.
- S5 : Livraison rapide, moteur tournant, clés sur le contact : que risque-t-on (vol, assurance) ?
- S6 : Voiture en panne en virage hors agglomération : triangle à 30 m, mais visibilité réduite, doit-on l'installer plus loin ?
- S7 : Arrivée devant l'école, enfants sur la banquette : sortie côté trottoir, sécurité enfants activée.
- S8 : Stationnement sur passage piéton « juste une minute » : qualification (très gênant, 135 €).

## Points à confirmer avant mise en production

- Montants forfaitaires (11 €, 35 €, 135 €) : les articles ne donnent que la classe ; confirmer sur le barème officiel.
- Stationnement alterné semi-mensuel : article non retrouvé.
- Cohérence R417-5 (2e classe) vs R417-11 I-5° (4e classe) pour le passage piéton : confirmer l'usage retenu.
- Vérifier si l'« ouverture hollandaise » figure dans le référentiel de l'examen pratique (non trouvé).
