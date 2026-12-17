# Thème 8 : Équipements de sécurité des véhicules

Recherche du 2026-12-17. Les faits « base Légifrance consolidée 2026-11-26 » sont confirmés par le texte exact (`node scripts/legi.mjs <article>`). Les autres sont soit confirmés par une page service-public lue ([A], [B]), soit marqués **NON VÉRIFIÉ**.

## Légende des sources

| Code | URL | Date |
|---|---|---|
| [A] | https://www.service-public.gouv.fr/particuliers/vosdroits/F628 (ceinture, siège enfant, airbag) | Vérifié le 02/11/2026 |
| [B] | https://www.service-public.gouv.fr/particuliers/vosdroits/F19459 (équipements obligatoires) | Vérifié le 02/11/2026 |
| [LEGI] | Code de la route, base Légifrance consolidée 2026-11-26 (`node scripts/legi.mjs <art.>`) | 2026-11-26 |
| [EC] | https://eur-lex.europa.eu/eli/reg/2015/758/oj/eng (eCall) | consolidé 09/05/2024 |
| [E1] | https://www.allianz.fr/assurance-particulier/vehicules/assurance-auto/conseils-pratiques/reglementation-siege-auto.html (secondaire, R129 15 mois) | non daté |
| [S] | https://www.securite-routiere.gouv.fr/sites/default/files/2024-11/depliant_siege_auto.pdf (PDF illisible par l'outil) | 2024-11 |
| [F] | https://www.groupama.fr/assurance-auto/conseils/prevention-routiere/ethylotest/ (secondaire) | non daté |
| [GSR] | https://eur-lex.europa.eu/eli/reg/2019/2144/oj | NON VÉRIFIÉ (non lu) |

## Faits

| # | Fait | Valeur exacte | Réf. | Source URL | Date source |
|---|---|---|---|---|---|
| 1 | Port de la ceinture | « tout conducteur ou passager d'un véhicule à moteur doit porter une ceinture de sécurité homologuée dès lors que le siège qu'il occupe en est équipé » | R412-1 I | [LEGI] R412-1 ; [A] | en vigueur depuis 2018-09-18 |
| 2 | Exemptions ceinture | Morphologie manifestement inadaptée ; certificat médical d'exemption (durée de validité mentionnée) ; intervention d'urgence (véhicule prioritaire, ambulance) ; taxi en service ; en agglomération : services publics contraints de s'arrêter fréquemment, livraisons de porte à porte | R412-1 II | [LEGI] R412-1 | idem |
| 3 | Sanction ceinture non attachée | 4e classe (135 € forfaitaire, max 750 € : [A]) ; conducteur : retrait de 3 points | R412-1 III-IV | [LEGI] R412-1 ; [A] | idem |
| 4 | Une personne par ceinture | Une seule personne par siège / par ceinture | — | [A] | 02/11/2026 |
| 5 | Passagers de moins de 18 ans | Le conducteur doit s'assurer que tout passager de moins de 18 ans est maintenu par un système de retenue homologué ou une ceinture (véhicules ≤ 9 places) | R412-2 I | [LEGI] R412-2 | en vigueur depuis 2006-12-01 |
| 6 | Siège sans ceinture | Interdit d'y transporter un enfant de moins de 3 ans | R412-2 I | [LEGI] R412-2 | idem |
| 7 | Enfant de moins de 10 ans | Doit être retenu par un système homologué de retenue pour enfant adapté à sa morphologie et à son poids | R412-2 II | [LEGI] R412-2 | idem |
| 8 | Dispenses du siège enfant | Morphologie adaptée à la ceinture ; certificat médical ; enfant transporté en taxi ou transport en commun | R412-2 III | [LEGI] R412-2 | idem |
| 9 | Sanction siège enfant non utilisé | 4e classe (135 €, max 750 €) | R412-2 IV | [LEGI] R412-2 ; [A] | idem |
| 10 | Enfant < 10 ans à l'avant : interdit, sauf | (1) face à l'arrière dans un dispositif spécial avec airbag frontal désactivé ; (2) véhicule sans siège arrière ou siège arrière sans ceinture ; (3) sièges arrière momentanément inutilisables ou occupés par des enfants de moins de 10 ans | R412-3 I | [LEGI] R412-3 | en vigueur depuis 2006-12-01 |
| 11 | Sanction transport avant | 4e classe | R412-3 II | [LEGI] R412-3 | idem |
| 12 | Enfant de 10 ans ou plus | Ceinture à l'avant ou à l'arrière dès que le siège en est équipé, un seul enfant par siège ceinturé | R412-1 | [A] | 02/11/2026 |
| 13 | Norme R44 | Classement par poids ; seuls R44-03 et R44-04 restent autorisés | Règl. ONU 44 | [A] | 02/11/2026 |
| 14 | Norme R129 « i-Size » | Classement par taille de l'enfant ; remplace progressivement la R44 | Règl. ONU 129 | [A] | 02/11/2026 |
| 15 | Isofix | Obligatoire dans les véhicules neufs depuis 2011 (équipe les sièges i-Size) | — | [A] | 02/11/2026 |
| 16 | Dos à la route minimum (R129) | Jusqu'à 15 mois révolus (≈ 76 cm) pour les sièges R129 mis sur le marché depuis septembre 2024 (hauteur 83 cm évoquée par un autre site : à confirmer) | Règl. ONU 129 amendé | NON VÉRIFIÉ officiel ; [E1] | non daté |
| 17 | R44 : vente et usage | Les sièges R44 ne peuvent plus être commercialisés mais leur usage reste autorisé | — | NON VÉRIFIÉ officiel ; [E1] | non daté |
| 18 | Sièges R129 jusqu'à | Siège enfant obligatoire jusqu'à 10 ans ; le siège est prévu jusqu'à 1,50 m (morphologie adaptée à la ceinture) | R412-2 / [A] | [A] | 02/11/2026 |
| 19 | Rehausseur | Dispositif de retenue à partir d'environ 15 kg (groupes R44 2/3) ou 100 cm (R129) : valeurs à confirmer | R44 / R129 | NON VÉRIFIÉ ; [S] | 2024-11 |
| 20 | Groupes R44 | Groupe 0/0+ : jusqu'à 13 kg ; 1 : 9-18 kg ; 2 : 15-25 kg ; 3 : 22-36 kg | R44 | NON VÉRIFIÉ ; [S] | 2024-11 |
| 21 | Airbag | Amortit le choc en association avec la ceinture ; ne remplace jamais la ceinture | — | [A] | 02/11/2026 |
| 22 | Airbag de réemploi interdit | « L'installation dans les véhicules d'un ou de plusieurs coussins gonflables issus d'une opération de réemploi ou de réutilisation ... est interdite » ; infraction : 3e classe, immobilisation possible | R317-23 | [LEGI] R317-23 ; [A] ; [B] | en vigueur depuis 2026-10-24 |
| 23 | Airbag désactivé | Obligatoire de désactiver l'airbag passager avant lorsque l'enfant est installé dos à la route à l'avant | R412-3 I-1° | [LEGI] R412-3 ; [B] | 02/11/2026 |
| 24 | Voyant d'airbag | Voyant rouge au tableau de bord indique défaut du système ou airbag passager désactivé (indicateur dédié selon véhicule) | — | NON VÉRIFIÉ ; https://www.securite-routiere.gouv.fr | — |
| 25 | Réglage de la ceinture | Sangle bassin bas sur le bassin, bretelle sur l'épaule et le thorax, bien tendue, jamais sous le bras | Enseignement | NON VÉRIFIÉ ; https://www.securite-routiere.gouv.fr | — |
| 26 | Femme enceinte | Ceinture obligatoire ; sangle bassin sous le ventre, bretelle entre les seins | Enseignement | NON VÉRIFIÉ ; https://www.securite-routiere.gouv.fr | — |
| 27 | Pas de vêtement épais / objet sous la ceinture | Ceinture au plus près du corps ; pas de ceinture partagée | Enseignement | NON VÉRIFIÉ | — |
| 28 | Prétensionneur et limiteur d'effort | Rétractent la ceinture en choc puis limitent la pression sur le thorax | Technique | NON VÉRIFIÉ | — |
| 29 | Appuie-tête | Réglé au niveau de l'arrière du crâne (haut de l'appuie-tête au niveau du sommet de la tête/des yeux), le plus près possible de la tête ; prévient le coup du lapin | Technique / enseignement | NON VÉRIFIÉ ; https://www.securite-routiere.gouv.fr | — |
| 30 | Rôle des dispositifs de retenue | Ceinture + airbag + appuie-tête fonctionnent ensemble | — | [A] (ceinture/airbag) | 02/11/2026 |
| 31 | Structure du véhicule | Véhicule aménagé pour réduire les risques d'accidents corporels en collision pour occupants et autres usagers (zones de déformation programmées, cellule de survie rigide) | R317-23 | [LEGI] R317-23 pour l'obligation ; reste NON VÉRIFIÉ | 2026-11-26 |
| 32 | Gilet de haute visibilité : obligation | « En circulation, le conducteur doit disposer de ce gilet à portée de main » ; à revêtir lorsqu'on quitte le véhicule immobilisé sur la chaussée ou ses abords après un arrêt d'urgence | R416-19 II | [LEGI] R416-19 ; [B] | en vigueur depuis 2015-05-10 |
| 33 | Sanction gilet | Défaut de port : 4e classe (135 € forfaitaire) ; défaut de disposer à portée de main : 1re classe (jusqu'à 38 €) | R416-19 V | [LEGI] R416-19 ; [B] | idem |
| 34 | Marquage du gilet | Marquage CE | Arrêté 29/09/2008 | [B] | 02/11/2026 |
| 35 | Triangle de présignalisation : obligation | « En circulation, le conducteur doit disposer de ce triangle » ; à utiliser avec les feux de détresse si le véhicule immobilisé sur la chaussée est dangereux | R416-19 I | [LEGI] R416-19 ; [B] | idem |
| 36 | Distance du triangle | 30 m minimum (valeur de l'arrêté, rappelée par [B]) | Arrêté 30/09/2008 | [B] | 02/11/2026 |
| 37 | Exceptions | Le conducteur n'est pas tenu de placer le triangle si cela met sa vie en danger ; pas d'obligation de triangle pour 2-3 roues motorisés | R416-19 III | [LEGI] R416-19 ; [B] | idem |
| 38 | Sanction triangle non utilisé | 4e classe (135 €) ; non-présentation : jusqu'à 38 € (1re classe) | R416-19 V | [LEGI] ; [B] | idem |
| 39 | Éthylotest : statut | Non obligatoire en voiture ; obligation levée le 22 mai 2020 (décret n° 2020-605 du 18 mai 2020) ; aucune sanction depuis 2013 (décret n° 2013-180) | — | [B] (« non obligatoire ») ; [F] pour les dates | 02/11/2026 ; [F] non daté |
| 40 | Éthylotest : usage | Fortement conseillé ; vérifier la date de péremption et la norme NF | — | NON VÉRIFIÉ ; [F] | — |
| 41 | Taux légal d'alcool | 0,5 g/l de sang ; 0,2 g/l permis probatoire | R234-1 / L234-1 | [B] pour les valeurs ; [LEGI] R234-1 disponible | 02/11/2026 |
| 42 | Trousse de secours | Non obligatoire dans le Code de la route (recherche `--grep "trousse"` sans résultat) ; recommandée | — | [LEGI] (absence) ; NON VÉRIFIÉ officiel | 2026-11-26 |
| 43 | Extincteur | Non obligatoire pour une voiture particulière (recherche `--grep "extincteur"` sans résultat) ; recommandé | — | [LEGI] (absence) ; NON VÉRIFIÉ officiel | 2026-11-26 |
| 44 | Avertisseur sonore | Obligatoire, homologué ; 3e classe (68 € forfaitaire, max 450 €) | R313-33 | [LEGI] R313-33 ; [B] | en vigueur depuis 2019-10-25 |
| 45 | Usage de l'avertisseur | Pour avertir du danger ; ne pas klaxonner inutilement en agglomération | R416-? | NON VÉRIFIÉ | — |
| 46 | Avertisseurs spéciaux réservés | Détention/usage d'avertisseurs de véhicules d'intérêt général : 4e classe, saisie possible | R313-35 | [LEGI] R313-35 | en vigueur depuis 2003-06-22 |
| 47 | Feux de détresse | Signal de détresse obligatoire à l'équipement ; à utiliser en panne, accident, ralentissement brutal | R313-? | [B] ; article exact NON VÉRIFIÉ | 02/11/2026 |
| 48 | Rétroviseurs | « systèmes de vision indirecte » sans angle mort notable susceptible de masquer un véhicule qui dépasse ; 3e classe | R316-6 | [LEGI] R316-6 | en vigueur depuis 2019-10-25 |
| 49 | eCall | Appel d'urgence automatique 112 en cas d'accident grave, obligatoire sur nouveaux types de voitures (M1) et utilitaires légers (N1) depuis le 31 mars 2018 | Règl. UE 2015/758 | [EC] | consolidé 09/05/2024 |
| 50 | eCall : vie privée | Le système n'est pas tracé en permanence, ne transmet qu'en cas d'accident ; géolocalisation et données minimales (MSD) envoyées au 112 | Règl. UE 2015/758 | NON VÉRIFIÉ (non lu en détail) ; [EC] | — |
| 51 | Hayon | Hayon et coffre fermés en circulation ; chargement ne doit pas dépasser/gêner ; panneau d'indication si dépassement | R312-? | NON VÉRIFIÉ | — |
| 52 | Plaques d'immatriculation | 2 plaques homologuées (avant et arrière) | — | [B] | 02/11/2026 |
| 53 | Avertisseur de radar | Interdit : jusqu'à 1 500 €, 6 points, saisie, suspension jusqu'à 3 ans | — | [B] | 02/11/2026 |
| 54 | Airbag de remplacement | Doit être neuf | R317-23 | [LEGI] R317-23 ; [B] | idem |
| 55 | Équipements neufs imposés par GSR2 | 6 juil. 2022 (nouveaux types) / 7 juil. 2024 (tous neufs) : AEB, ISA, alerte somnolence, EDR, interface alcolock, etc. | Règl. UE 2019/2144 | NON VÉRIFIÉ [GSR] | — |
| 56 | Ceinture : chiffres de gravité | Port de la ceinture divise les risques d'être tué d'environ 2 à 3 selon l'étude (ordre de grandeur) | — | NON VÉRIFIÉ ; https://www.securite-routiere.gouv.fr | — |

## Changements 2023-2026 (état de la recherche)

- R129 / i-Size : dos à la route jusqu'à 15 mois pour les sièges mis sur le marché depuis septembre 2024 (source secondaire [E1] ; PDF officiel [S] non lisible). À confirmer sur la page Sécurité routière.
- eCall : en place depuis 2018 pour les nouveaux types ; pas de changement trouvé.
- Éthylotest : pas de changement depuis mai 2020 ; la page [B] (nov. 2026) confirme « non obligatoire ».
- Pneus hiver / loi montagne : période 1/11/2026 au 31/03/2027, M+S seul insuffisant depuis le 1er nov. 2024 (voir fichier 07).
- Airbag R317-23 : texte en vigueur depuis le 24/10/2026 (mise à jour récente, même obligation d'airbag non réemployé).
- GSR2 : AEB, ISA, etc. sur tous les véhicules neufs en juillet 2024 (NON VÉRIFIÉ).

## Idées de questions types ETG et pièges

1. « La ceinture est obligatoire : à l'avant seulement / à l'avant et à l'arrière / en ville seulement ? » Réponse : partout où le siège en est équipé.
2. « Combien de points perd le conducteur non ceinturé ? » 3 ; piège : le passager non ceinturé ne fait pas perdre de points au conducteur pour lui-même (le conducteur est sanctionné pour le passager mineur au titre de R412-2).
3. « Âge limite du siège enfant » : moins de 10 ans ; piège : « 12 ans », « 1,50 m ».
4. « Enfant de 8 ans à l'avant : possible ? » Seulement dans les cas de R412-3.
5. « Siège dos à la route à l'avant : que faire de l'airbag ? » Le désactiver.
6. « Gilet de haute visibilité : où le ranger ? » À portée de main, pas dans le coffre ; piège : le coffre.
7. « Triangle : à quelle distance ? » 30 m ; piège : 100 m (autoroute), 50 m.
8. « Éthylotest : obligatoire ? » Non ; piège : « 11 € d'amende » (ancienne règle).
9. « Extincteur / trousse de secours obligatoires ? » Non en France pour une voiture particulière.
10. « Que fait eCall ? » Appelle le 112 automatiquement ; piège : « suit en permanence la voiture ».
11. « Un airbag d'occasion peut-il être installé ? » Non (R317-23).
12. « Les feux de détresse servent à… » avertir d'un danger ; piège : stationnement gênant.
13. « L'appuie-tête sert à… » protéger les cervicales en cas de choc arrière.
14. « Une ceinture pour deux ? » Interdit.

## Scénarios de mise en situation candidats

- S1 : Trois enfants (2 ans, 7 ans, 11 ans) à installer dans une berline : choix des systèmes et places.
- S2 : Voiture sans siège arrière (utilitaire 2 places) avec un enfant de 6 ans : cas d'exception R412-3 2°.
- S3 : Siège auto bébé dos à la route placé à l'avant : désactivation de l'airbag, vérification du témoin.
- S4 : Contrôle routier : gilet dans le coffre, triangle présent : sanction.
- S5 : Passagère enceinte : bon positionnement de la ceinture.
- S6 : Accident grave avec véhicule récent : eCall se déclenche ; ce que le conducteur doit faire.
- S7 : Pare-brise endommagé et achat d'airbag d'occasion : ce qui est interdit.
- S8 : Après une soirée, test d'éthylotest du commerce : fiabilité, norme NF, attente avant de reprendre le volant.
- S9 : Réglage d'appuie-tête et de ceinture avant un long trajet.
- S10 : Coffre chargé jusqu'au toit : hayon, visibilité, rétroviseur intérieur.

## Points à confirmer avant mise en production

- Réglementation R129 (15 mois, 83/76 cm) : lire la page officielle Sécurité routière (PDF [S] à convertir).
- Groupes R44 et seuils du rehausseur (poids/taille).
- GSR2 : dates exactes et liste des équipements.
- Article exact des feux de détresse (R313-x) et de l'usage de l'avertisseur (R416-x).
