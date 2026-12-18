# Nouvelles scènes « exemples » (16)

Scènes SVG animées originales (viewBox 360x240, 5 à 7 s, image finale lisible en mouvement réduit), préfixe `exemples-`.
Elles ne sont référencées par aucun cours : à câbler avec `media: { kind: "scene", ref: "<ref>", alt: "<desc>" }`
(le champ `desc` exporté dans `meta` de chaque fichier peut servir d'`alt`). Aides locales : `src/scenes/exemples/index.tsx`.
Tests : `src/scenes/exemples.test.tsx`.

| Ref | Situation | Question 1 (thème : fait testé) | Question 2 (thème : fait testé) |
|---|---|---|---|
| `exemples-stop-gros-plan` | Voiture arrêtée à la ligne d'un grand STOP, cédant à la voiture de la route principale | Priorités : au STOP, arrêt complet derrière la ligne même si la route paraît libre | Signalisation : la ligne continue au sol et le panneau octogonal imposent l'arrêt, pas seulement le cédez-le-passage |
| `exemples-parc-relais` | Voiture qui se gare dans un parc P+R près d'une ligne de tram ; un tram part | Signalisation : le panneau P+R indique un parking relais avec transport en commun | Environnement : laisser sa voiture au parc relais réduit pollution et circulation en centre-ville |
| `exemples-portiere-regard-epaule` | Conducteur garé qui regarde derrière lui, laisse passer le cycliste puis ouvre la portière | Autres usagers : avant d'ouvrir, regarder dans le rétroviseur et par-dessus l'épaule | Précautions en quittant le véhicule : on ouvre la portière seulement si aucun usager ne survient (cycliste en zone d'ouverture) |
| `exemples-passage-pieton-nuit` | De nuit, voiture en feux de croisement qui s'arrête pour un piéton clair sur le passage | Autres usagers : de nuit, les piétons sont vus tard ; ralentir et s'arrêter pour le piéton engagé | Dispositions légales : feux de croisement obligatoires la nuit en agglomération éclairée ou non |
| `exemples-pluie-distance` | Deux bandes : 2 s par temps sec, 4 s sous la pluie | La route : sur chaussée mouillée, la distance de sécurité est à doubler | Mécanique : allongement de la distance de freinage sous la pluie (adhérence réduite) |
| `exemples-tunnel-entree` | Voiture suivant un camion, feux allumés, dépassement interdit à l'entrée du tunnel | Signalisation : le panneau C111 annonce un tunnel, feux de croisement obligatoires | La route : dans un tunnel, ne pas dépasser (interdiction de dépasser) et garder ses distances |
| `exemples-autoroute-acceleration` | Voiture sur la bretelle qui accélère puis s'insère derrière un fourgon | La route : sur la voie d'accélération, adapter sa vitesse à celle de la file de droite (110 km/h) | Priorités : le véhicule qui s'insère cède le passage à ceux déjà sur l'autoroute |
| `exemples-autoroute-panne-150m` | Panne sur la BAU : détresse, triangle à 150 m, occupants derrière la glissière | Accidents et secours : sur autoroute, le triangle se place à 150 m (30 m ailleurs) si cela ne présente aucun danger | Précautions : en cas de panne sur autoroute, gilet puis tous les occupants derrière la glissière |
| `exemples-ambulance-chemin` | Deux files de voitures se serrent de chaque côté pour laisser passer une ambulance | Priorités : un véhicule prioritaire (gyrophare, avertisseur) impose de lui laisser le passage | Autres usagers : se ranger sans s'arrêter en double file ni griller de feu rouge sans nécessité |
| `exemples-ecole-arret-bus` | Car scolaire à l'arrêt, enfants sur le trottoir, voiture qui ralentit à 30 km/h derrière | Autres usagers : près d'enfants (écoles, arrêts de car) réduire fortement sa vitesse | Signalisation : le panneau A13a annonce un endroit fréquenté par des enfants, être prêt à s'arrêter |
| `exemples-feu-sas-cyclistes` | Feu rouge : cyclistes dans le sas vert devant la voiture, ils partent les premiers | Signalisation : au feu rouge, la voiture s'arrête avant la ligne, jamais dans le sas vélo | Autres usagers : le sas vélo permet aux cyclistes de démarrer devant les véhicules motorisés |
| `exemples-depassement-cycliste-ecart` | Deux bandes : écart latéral de 1 m (agglo) et de 1,5 m (hors agglo) avec règle animée | Autres usagers : écart latéral minimal de 1 m en agglomération pour dépasser un cycliste | Autres usagers : écart de 1,5 m hors agglomération, y compris en franchissant la ligne si besoin |
| `exemples-stationnement-voie-bus` | Voiture garée sur la voie de bus à moins de 5 m d'un passage piéton ; bus bloqué | Réglementation : le stationnement est interdit sur une voie réservée aux bus | Réglementation : l'arrêt et le stationnement sont interdits à moins de 5 m en amont d'un passage piéton |
| `exemples-brouillard-feux` | Brouillard : visibilité 50 m, feux antibrouillard, vitesse réduite, feux arrière du véhicule devant | Mécanique/équipements : les antibrouillard ne s'allument que si la visibilité est inférieure à 50 m | Dispositions légales : par visibilité inférieure à 50 m, la vitesse maximale est de 50 km/h |
| `exemples-verglas-freinage-doux` | Plaque de verglas traversée en ligne droite, pédale à peine enfoncée, ABS prêt | La route : sur verglas, éviter tout freinage brusque et tout coup de volant | Mécanique : l'ABS évite le blocage des roues mais n'augmente pas l'adhérence sur le verglas |
| `exemples-tracteur-ligne-discontinue` | Voiture derrière un tracteur : patiente à cause du véhicule en face, double ensuite sur ligne discontinue | La route : dépasser seulement si la ligne est discontinue, la visibilité suffisante et la voie libre | Priorités : lors d'un dépassement, la priorité est au véhicule arrivant en face ; ne pas se rabattre trop tôt |

## Chevauchements avec des scènes existantes

Les situations suivantes existent déjà sous un angle proche ; les nouvelles versions apportent une composition différente :
`portiere-cycliste` (3 scènes existantes : celle-ci ajoute le regard par-dessus l'épaule), `la-route-bretelle` (insertion : celle-ci montre la montée en vitesse),
`autres-usagers-vehicule-prioritaire` (couloir central entre deux files), `autres-usagers-sas-velo` (bande cyclable + sas), `conducteur-cycliste-depassement`
(deux bandes 1 m / 1,5 m), `*-passage-pieton-5m` (ici associé à la voie de bus).

## Vérifications faites

Typage, tests Vitest, captures à 390 px (image finale en mouvement réduit et image intermédiaire), `vite build` sans chunk de test.
Couleurs : les états sont doublés par une forme, un icône ou un texte (croix/coche, hachures, panneaux), jamais par la teinte seule.
