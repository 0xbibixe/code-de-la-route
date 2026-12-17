# Audit d'exactitude : accidents-secours

Date : 2026-12-17. Périmètre : 73 questions. Sources relues : Code de la route consolidé au 2026-11-26 (`node scripts/legi.mjs`), PDF « Références techniques nationales PSC, édition juillet 2026 » (50 pages scannées, lues page par page ; sommaire p.3-4), service-public F19459 (vérifié 02/11/2026), F34551 (vérifié 05/06/2026), F2683 (vérifié 22/04/2025).

## Résultat
- OK : 65 ; CORRIGÉ : 8 ; SUPPRIMÉ : 0. Aucun fait de fond faux (numéros d'urgence, PLS, RCP 30/2, 100-120/min, 5-6 cm, DAE, claques 1-5, garrot, brûlure 10/20 min, 135 €/38 €, 5 ans/75 000 €, 3 ans/75 000 €) ; défauts de sourçage et une ambiguïté de gravité (brûlure de la main).
- 30 m (triangle) : valeur exacte mais fondée sur l'arrêté du 30/09/2008 (via service-public), pas sur R416-19 ; refs corrigées. Texte de l'arrêté non relu directement (Légifrance renvoie 403) : attesté par service-public, DGCCRF et réponses ministérielles.
- Dates PSC : le PDF date chaque fiche au mois (MM-AAAA). Les dates 2026-07-01 et 2023-12-01 des questions correspondent bien aux fiches citées (Protection et Défibrillation = 12-2023 ; Alerte, Citoyen, Hémorragies, Garrot, Obstruction, Arrêt cardiaque, Compressions, Perte de connaissance, PLS, Malaises, Plaies, Brûlures, Traumatismes = 07-2026 ; édition du recueil : juillet 2026). Le jour « 01 » est une convention imposée par le schéma AAAA-MM-JJ : la source ne donne pas de jour. Aucune question supprimée.
- Non réalisé : 223-6 du Code pénal absent de legi.mjs (Code de la route seulement) ; peines vérifiées via service-public F34551.
- Aucune question avec media supprimée ; seul docs/scenes/accidents-secours.json modifié (brulure-main, virage-panne).

| id | verdict | problème | correction | preuve |
|---|---|---|---|---|
| accidents-secours.0.1 | OK | aucun | - | p.11 Alerte (alerte après évaluation et mise en sécurité) ; ordre protéger-alerter-secourir = principe général |
| accidents-secours.0.2 | OK | aucun | - | p.10 Protection |
| accidents-secours.0.3 | OK | aucun | - | p.10 |
| accidents-secours.0.4 | OK | aucun | - | p.10 dégagement d'urgence |
| accidents-secours.0.5 | OK | aucun | - | p.10 |
| accidents-secours.0.6 | OK | aucun | - | p.6 (L721-1 cité) |
| accidents-secours.0.7 | OK | aucun | - | p.6 (loi 2020-840) |
| accidents-secours.0.8 | OK | aucun | - | p.10 |
| accidents-secours.1.1 | OK | aucun | - | p.11 |
| accidents-secours.1.2 | OK | aucun | - | p.11 |
| accidents-secours.1.3 | OK | aucun | - | p.11 (sourdes, sourdaveugles, malentendantes, aphasiques) |
| accidents-secours.1.4 | OK | aucun | - | p.11-12 |
| accidents-secours.1.5 | OK | aucun | - | p.11 (raccrocher sur instruction) |
| accidents-secours.1.6 | OK | aucun | - | p.12 |
| accidents-secours.1.7 | OK | aucun | - | p.12 |
| accidents-secours.1.8 | OK | aucun | - | p.11 note 1 (borne orange) |
| accidents-secours.1.9 | OK | aucun | - | p.11 (15, 18, 112, 114 ; 118 absent) |
| accidents-secours.1.10 | OK | aucun | - | p.11 |
| accidents-secours.2.1 | CORRIGÉ | Fondement juridique faux : la source ref « R416-19 » ne contient pas « 30 m » (R416-19 I dit seulement « triangle de présignalisation », IV renvoie à un arrêté). Valeur 30 m correcte. | ref → service-public F19459 + arrêté du 30/09/2008 ; explication précisée | legi R416-19 (aucune distance) ; service-public F19459 (« à 30 mètres ou plus ») ; DGCCRF/AN : décret 2008-754 et arrêté du 30/09/2008 |
| accidents-secours.2.2 | OK | aucun | - | legi R416-19 I |
| accidents-secours.2.3 | CORRIGÉ | Fait exact (service-public) mais ref « R416-19 » ne contient pas l'exception « vie en danger ». | ref et explication : arrêté du 30/09/2008 art. 2 via service-public (texte de l'arrêté lui-même non relu : Légifrance 403) | service-public F19459 ; réponses ministérielles AN QANR5L13QE28745 |
| accidents-secours.2.4 | OK | aucun | - | legi R416-19 II |
| accidents-secours.2.5 | OK | aucun | - | legi R416-19 I et II |
| accidents-secours.2.6 | OK | aucun | - | legi R416-19 V al.1 (4e cl.) ; service-public F19459 (135 €/750 €) |
| accidents-secours.2.7 | OK | aucun | - | legi R416-19 V al.2 (1re cl.) ; F19459 (38 €) |
| accidents-secours.2.8 | OK | aucun | - | legi R416-19 II et III |
| accidents-secours.2.9 | CORRIGÉ | Même défaut de ref pour la distance de 30 m. | ref → idem 2.1 | idem |
| accidents-secours.2.10 | OK | aucun | - | legi R412-8 |
| accidents-secours.3.1 | OK | aucun | - | service-public F34551 (vérifié 05/06/2026) : 5 ans / 75 000 € |
| accidents-secours.3.2 | OK | aucun | - | F34551 |
| accidents-secours.3.3 | OK | aucun | - | F34551 |
| accidents-secours.3.4 | OK | aucun | - | F34551 |
| accidents-secours.3.5 | OK | aucun | - | legi L231-1 (434-10 CP : 3 ans, 75 000 €) |
| accidents-secours.3.6 | OK | aucun | - | legi L231-1 (434-45 CP : 5 ans, non limitée) ; L231-3 (moitié des points) |
| accidents-secours.3.7 | CORRIGÉ | ref manquante (« undefined »). Fait exact mais le délai « 5 jours ouvrés » est général ; pour le papier c'est celui du contrat. | ref ajoutée ; explication nuancée | service-public F2683 |
| accidents-secours.3.8 | CORRIGÉ | ref manquante. | ref ajoutée | F2683 |
| accidents-secours.3.9 | CORRIGÉ | ref manquante. | ref ajoutée | F2683 |
| accidents-secours.3.10 | CORRIGÉ | ref manquante. | ref ajoutée | F2683 |
| accidents-secours.3.11 | OK | aucun | - | legi L231-1 (« sachant qu'il vient de causer un accident ») |
| accidents-secours.4.1 | OK | aucun | - | p.27 et 36 (10 s au plus) |
| accidents-secours.4.2 | OK | aucun | - | p.27 |
| accidents-secours.4.3 | OK | aucun | - | p.37 (traumatisme : rester sur le dos) |
| accidents-secours.4.4 | OK | aucun | - | p.38 (indication PLS) |
| accidents-secours.4.5 | OK | aucun | - | p.26 (respiration agonique) |
| accidents-secours.4.6 | OK | aucun | - | p.27 |
| accidents-secours.4.7 | OK | aucun | - | p.27 (30/2 adulte, 15/2 enfant) |
| accidents-secours.4.8 | OK | aucun | - | p.30 (100-120/min, 5 cm sans dépasser 6) |
| accidents-secours.4.9 | OK | aucun | - | p.27 note 5 |
| accidents-secours.4.10 | OK | aucun | - | p.33 (fiche 12-2023) |
| accidents-secours.4.11 | OK | aucun | - | p.33 |
| accidents-secours.4.12 | OK | aucun | - | p.27 |
| accidents-secours.5.1 | OK | aucun | - | p.15 |
| accidents-secours.5.2 | OK | aucun | - | p.18 |
| accidents-secours.5.3 | OK | aucun | - | p.18 (5 à 7 cm, jamais sur articulation) |
| accidents-secours.5.4 | OK | aucun | - | p.43 |
| accidents-secours.5.5 | OK | aucun | - | p.21-22 |
| accidents-secours.5.6 | OK | aucun | - | p.21 |
| accidents-secours.5.7 | OK | aucun | - | p.21 et 24 |
| accidents-secours.5.8 | CORRIGÉ | Scénario « main » : le PSC classe une brûlure de la main (localisation) comme grave ; l'explication parlait de brûlure simple et omettait l'alerte. Durée (≥10 min, idéalement 20) correcte. | explication complétée (main = grave, alerter) ; résumé de la scène brulure-main aligné (docs/scenes) | PSC p.45-46 (définition brûlure grave : mains ; note 1 : 10 min/20 min) |
| accidents-secours.5.9 | OK | aucun | - | p.46 |
| accidents-secours.5.10 | OK | aucun | - | p.47 |
| accidents-secours.5.11 | OK | aucun | - | p.47 |
| accidents-secours.5.12 | OK | aucun | - | p.43-44 |
| accidents-secours.6.1 | OK | aucun | - | p.27 |
| accidents-secours.6.2 | OK | aucun | - | p.30 et 28 |
| accidents-secours.6.3 | OK | aucun | - | legi R416-19 III |
| accidents-secours.6.4 | OK | aucun | - | F34551 ; L231-1 |
| accidents-secours.6.5 | OK | aucun | - | p.43 |
| accidents-secours.6.6 | OK | aucun | - | p.46 (ingestion : ne jamais faire vomir ni boire) |
| accidents-secours.6.7 | OK | aucun | - | p.26 |
| accidents-secours.6.8 | OK | aucun | - | p.16 (10 min, tête penchée en avant) |
| accidents-secours.6.9 | OK | aucun | - | p.43, 46, 47 |
| accidents-secours.6.10 | OK | aucun | - | p.41 |
