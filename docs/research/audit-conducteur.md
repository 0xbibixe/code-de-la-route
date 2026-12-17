# Audit d'exactitude du cours conducteur (2026-12-17)

Méthode : chaque question confrontée au Code de la route consolidé (scripts/legi.mjs, base 2026-11-26), à service-public F2886 (« Vérifié le 27 août 2026 ») et aux PDF Sécurité routière téléchargés et lus. Dates des PDF : remplacées par la date de création embarquée dans le fichier (guide 2026 : 2026-06-30 ; dépliant alcool : 2023-08-07 ; dépliant vue : 2026-01-28 ; guide 2024 : 2024-09-10) au lieu de jours « 01 » inventés. Dates des articles : toutes conformes à la date d'entrée en vigueur de legi.mjs. Aucune question supprimée (media.ref et docs/scenes inchangés).

Notes : le guide 2026 imprime encore « 2 ans / 4 500 € » ; le Code consolidé dit 3 ans / 9 000 € (L234-1, L235-1, L237-1, L234-8 depuis 2026-08-19) : le cours suit le Code.

| id | verdict | problème | correction | preuve |
|---|---|---|---|---|
| conducteur.0.1 | OK | - | - | R234-1 I : 1° 0,20 g/L (0,10 mg/L) probatoire/apprentissage/transport en commun ; 2° 0,50 g/L (0,25 mg/L) autres ; IV 6 points ; III suspension 3 ans |
| conducteur.0.2 | OK | - | - | R234-1 I : 1° 0,20 g/L (0,10 mg/L) probatoire/apprentissage/transport en commun ; 2° 0,50 g/L (0,25 mg/L) autres ; IV 6 points ; III suspension 3 ans |
| conducteur.0.3 | OK | - | - | R234-1 I : 1° 0,20 g/L (0,10 mg/L) probatoire/apprentissage/transport en commun ; 2° 0,50 g/L (0,25 mg/L) autres ; IV 6 points ; III suspension 3 ans |
| conducteur.0.4 | OK | - | - | R234-1 I : 1° 0,20 g/L (0,10 mg/L) probatoire/apprentissage/transport en commun ; 2° 0,50 g/L (0,25 mg/L) autres ; IV 6 points ; III suspension 3 ans |
| conducteur.0.5 | OK | - | - | L234-1 I : 0,80 g/L ou 0,40 mg/L = 3 ans et 9 000 € (en vigueur 2026-08-19) |
| conducteur.0.6 | OK | - | - | L234-1 I : 0,80 g/L ou 0,40 mg/L = 3 ans et 9 000 € (en vigueur 2026-08-19) |
| conducteur.0.7 | CORRIGÉ | Source citée (dépliant alcool 2023) ne contient pas les quantités des verres standard | Source remplacée par le guide du bon conducteur 2026, qui les liste (whisky-soda 3 cl à 40°, vin 10 cl à 12°, bière 25 cl à 5°, anisé 2,5 cl à 45° = 10 g) | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.0.8 | OK | - | - | R234-1 I : 1° 0,20 g/L (0,10 mg/L) probatoire/apprentissage/transport en commun ; 2° 0,50 g/L (0,25 mg/L) autres ; IV 6 points ; III suspension 3 ans |
| conducteur.0.9 | OK | - | - | R234-1 I : 1° 0,20 g/L (0,10 mg/L) probatoire/apprentissage/transport en commun ; 2° 0,50 g/L (0,25 mg/L) autres ; IV 6 points ; III suspension 3 ans |
| conducteur.1.1 | OK | - | - | Dépliant alcool 2023 : 10 g/verre, 0,10-0,15 g/L/h, 0,25 g/L/verre |
| conducteur.1.2 | OK | - | - | Dépliant alcool 2023 : 10 g/verre, 0,10-0,15 g/L/h, 0,25 g/L/verre |
| conducteur.1.3 | OK | - | - | Dépliant alcool 2023 : 10 g/verre, 0,10-0,15 g/L/h, 0,25 g/L/verre |
| conducteur.1.4 | OK | - | - | R234-1 I : 1° 0,20 g/L (0,10 mg/L) probatoire/apprentissage/transport en commun ; 2° 0,50 g/L (0,25 mg/L) autres ; IV 6 points ; III suspension 3 ans |
| conducteur.1.5 | OK | - | - | R234-1 I : 1° 0,20 g/L (0,10 mg/L) probatoire/apprentissage/transport en commun ; 2° 0,50 g/L (0,25 mg/L) autres ; IV 6 points ; III suspension 3 ans |
| conducteur.1.6 | OK | - | - | L234-8 I : refus = 3 ans, 9 000 € ; III moitié des points |
| conducteur.1.7 | OK | - | - | L234-1 I : 0,80 g/L ou 0,40 mg/L = 3 ans et 9 000 € (en vigueur 2026-08-19) |
| conducteur.1.8 | OK | - | - | L234-2 I : suspension 5 ans non limitable, annulation 5 ans, stage à ses frais |
| conducteur.1.9 | OK | - | - | Dépliant alcool 2023 : 10 g/verre, 0,10-0,15 g/L/h, 0,25 g/L/verre |
| conducteur.2.1 | OK | - | - | L235-1 I : analyse sanguine ou salivaire, 3 ans/9 000 €, 5 ans/15 000 € avec alcool ; II 5 ans ; IV moitié / trois quarts des points |
| conducteur.2.2 | OK | - | - | L235-1 I : analyse sanguine ou salivaire, 3 ans/9 000 €, 5 ans/15 000 € avec alcool ; II 5 ans ; IV moitié / trois quarts des points |
| conducteur.2.3 | OK | - | - | L235-2 al.1-4 : dépistage obligatoire (accident mortel/corporel), possible (infraction, accident matériel), même sans infraction |
| conducteur.2.4 | CORRIGÉ | Explication affirmait « cannabis seul x2 », absent de la source | Explication limitée à ce que dit le guide : « Cannabis + alcool = 29 fois plus de risques d'accident mortel » (2024 : 14) | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.2.5 | OK | - | - | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.2.6 | OK | - | - | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.2.7 | OK | - | - | L235-1 I : analyse sanguine ou salivaire, 3 ans/9 000 €, 5 ans/15 000 € avec alcool ; II 5 ans ; IV moitié / trois quarts des points |
| conducteur.2.8 | OK | - | - | L235-1 I : analyse sanguine ou salivaire, 3 ans/9 000 €, 5 ans/15 000 € avec alcool ; II 5 ans ; IV moitié / trois quarts des points |
| conducteur.2.9 | CORRIGÉ | Un test salivaire seul est un dépistage ; L235-1 exige une analyse (« il résulte d'une analyse sanguine ou salivaire ») | Énoncé précisé : positif et confirmé par analyse en laboratoire | L235-1 I : analyse sanguine ou salivaire, 3 ans/9 000 €, 5 ans/15 000 € avec alcool ; II 5 ans ; IV moitié / trois quarts des points |
| conducteur.2.10 | OK | - | - | L235-1 I : analyse sanguine ou salivaire, 3 ans/9 000 €, 5 ans/15 000 € avec alcool ; II 5 ans ; IV moitié / trois quarts des points |
| conducteur.3.1 | OK | - | - | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.3.2 | OK | - | - | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.3.3 | OK | - | - | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.3.4 | OK | - | - | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.3.5 | OK | - | - | - |
| conducteur.3.6 | OK | - | - | - |
| conducteur.3.7 | OK | - | - | - |
| conducteur.3.8 | OK | - | - | - |
| conducteur.3.9 | OK | - | - | R412-6 I (prudence accrue envers usagers vulnérables), II (mouvements/champ de vision) |
| conducteur.3.10 | OK | - | - | R412-6 I (prudence accrue envers usagers vulnérables), II (mouvements/champ de vision) |
| conducteur.4.1 | OK | - | - | R412-6 I (prudence accrue envers usagers vulnérables), II (mouvements/champ de vision) |
| conducteur.4.2 | OK | - | - | R412-6 I (prudence accrue envers usagers vulnérables), II (mouvements/champ de vision) |
| conducteur.4.3 | OK | - | - | R412-6 I (prudence accrue envers usagers vulnérables), II (mouvements/champ de vision) |
| conducteur.4.4 | OK | - | - | Guide 2024 : « Ne le programmez en aucun cas en conduisant » |
| conducteur.4.5 | OK | - | - | R412-6 I (prudence accrue envers usagers vulnérables), II (mouvements/champ de vision) |
| conducteur.4.6 | CORRIGÉ | Guide : « par 3 en téléphonant et par 23 si vous laissez un message » ; "lire ou écrire" non écrit | Énoncé : « laisser un message (écrire un SMS) » | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.4.7 | OK | - | - | R412-6 I (prudence accrue envers usagers vulnérables), II (mouvements/champ de vision) |
| conducteur.4.8 | OK | - | - | L224-1 I 6° : accident mortel/corporel + soupçon infraction téléphone |
| conducteur.4.9 | OK | - | - | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.5.1 | OK | - | - | R412-12 I (2 secondes), II (50 m hors agglo, >3,5 t ou >7 m) |
| conducteur.5.2 | OK | - | - | R412-12 I (2 secondes), II (50 m hors agglo, >3,5 t ou >7 m) |
| conducteur.5.3 | OK | - | - | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.5.4 | OK | - | - | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.5.5 | OK | - | - | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.5.6 | OK | - | - | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.5.7 | OK | - | - | R313-3 I : 30 m ; R313-2 I : 100 m |
| conducteur.5.8 | OK | - | - | R416-6 II 1°, 2° (croiser, suivre, agglo éclairée) ; R416-5 |
| conducteur.5.9 | OK | - | - | R416-7 II : feux arrière de brouillard uniquement brouillard ou neige |
| conducteur.5.10 | OK | - | - | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.5.11 | OK | - | - | R413-17 III 5°, 6°, 9° : visibilité insuffisante, virages, intersections sans visibilité |
| conducteur.6.1 | OK | - | - | R412-1 I-IV : ceinture, exemptions 1° à 6°, 4e classe, 3 points conducteur |
| conducteur.6.2 | OK | - | - | R412-1 I-IV : ceinture, exemptions 1° à 6°, 4e classe, 3 points conducteur |
| conducteur.6.3 | OK | - | - | R412-1 I-IV : ceinture, exemptions 1° à 6°, 4e classe, 3 points conducteur |
| conducteur.6.4 | OK | - | - | R412-1 I-IV : ceinture, exemptions 1° à 6°, 4e classe, 3 points conducteur |
| conducteur.6.5 | OK | - | - | R412-2 I (<18 ans, <3 ans sans ceinture), II (<10 ans), IV 4e classe |
| conducteur.6.6 | OK | - | - | R412-2 I (<18 ans, <3 ans sans ceinture), II (<10 ans), IV 4e classe |
| conducteur.6.7 | OK | - | - | R412-3 I 1°-3° : trois exceptions siège avant |
| conducteur.6.8 | OK | - | - | R412-2 I (<18 ans, <3 ans sans ceinture), II (<10 ans), IV 4e classe |
| conducteur.6.9 | OK | - | - | R416-1 : agglomération, avertisseur seulement en cas de danger immédiat |
| conducteur.6.10 | OK | - | - | R414-4 IV : 1 m en agglo, 1,5 m hors agglo (2-3 roues, piéton, cavalier, animal) |
| conducteur.6.11 | OK | - | - | R416-2 : de nuit, appels de phares, sonore si absolue nécessité |
| conducteur.6.12 | OK | - | - | - |
| conducteur.7.1 | OK | - | - | R234-1 I : 1° 0,20 g/L (0,10 mg/L) probatoire/apprentissage/transport en commun ; 2° 0,50 g/L (0,25 mg/L) autres ; IV 6 points ; III suspension 3 ans |
| conducteur.7.2 | OK | - | - | L237-1 I 1° : ivresse manifeste, 3 ans et 9 000 € |
| conducteur.7.3 | OK | - | - | R234-1 I : 1° 0,20 g/L (0,10 mg/L) probatoire/apprentissage/transport en commun ; 2° 0,50 g/L (0,25 mg/L) autres ; IV 6 points ; III suspension 3 ans |
| conducteur.7.4 | OK | - | - | R412-12 I (2 secondes), II (50 m hors agglo, >3,5 t ou >7 m) |
| conducteur.7.5 | OK | - | - | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |
| conducteur.7.6 | OK | - | - | L224-2 II : 6 mois, portés à 1 an (alcool, stupéfiants, refus, accident) |
| conducteur.7.7 | OK | - | - | L234-8 I : refus = 3 ans, 9 000 € ; III moitié des points |
| conducteur.7.8 | OK | - | - | R412-12 I (2 secondes), II (50 m hors agglo, >3,5 t ou >7 m) |
| conducteur.7.9 | OK | - | - | R414-4 IV : 1 m en agglo, 1,5 m hors agglo (2-3 roues, piéton, cavalier, animal) |
| conducteur.7.10 | CORRIGÉ | Même ambiguïté dépistage/analyse (L235-2 al. 5 : analyses en cas de dépistage positif) | Énoncé précisé : confirmé par l'analyse | L235-1 I : analyse sanguine ou salivaire, 3 ans/9 000 €, 5 ans/15 000 € avec alcool ; II 5 ans ; IV moitié / trois quarts des points |
| conducteur.7.11 | OK | - | - | R412-1 I-IV : ceinture, exemptions 1° à 6°, 4e classe, 3 points conducteur |
| conducteur.7.12 | OK | - | - | Guide du bon conducteur 2026 (PDF lu) : valeurs concordantes |

Total : 77 OK, 5 corrigées, 0 supprimées.
