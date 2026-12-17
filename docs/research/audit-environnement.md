# Audit d'exactitude : cours `environnement` (48 questions)

Audit du 2026-12-17. Textes du Code de la route lus via `node scripts/legi.mjs` (consolidé au 2026-11-26) ; pages lues par WebFetch.
Bilan : 37 OK, 11 CORRIGÉES, 0 supprimée (aucun media ni scène docs/scenes touché).

## Points transverses
- Dates ADEME/Sécurité routière à 2026-12-17 « faute de date affichée » : FAUSSES. Les pages agirpourlatransition.ademe.fr (403) et securite-routiere.gouv.fr/.../eco (corps vide) n'ont pas de date lisible. Remplacées par des PDF datés (voir tableau).
- Le validateur refuse les sources > 5 ans sans article de loi : les PDF Sécurité routière 2005 et 2020 ont donc été écartés au profit de l'ADEME 2026 et du Guide du bon conducteur 2026.
- Date « 2026-04-17 » (ADEME) = date de création de la transcription de la même infographie (« avril 2026 » sur le PDF) ; « 2026-09-01 » (Guide) = « Septembre 2026 » imprimé sur le document, jour approximatif.
- Arrêté du 7 avril 2016 : texte confirmé sur AIDA INERIS (https://aida.ineris.fr/node/32623, signé 07/04/2016, JO 09/04/2016, en vigueur) : annexe « abaisser de 20 km/h les vitesses maximales autorisées [...] sans toutefois descendre en dessous de 70 km/h ». Légifrance renvoie 403 ; URL conservée. Questions 2.3 et 2.4 : OK.
- ZFE : la suppression a été censurée par le Conseil constitutionnel le 21/05/2026 (cavalier législatif) ; une PPL d'abrogation est enregistrée (23/06/2026), statut non vérifié. Les questions ZFE restent exactes mais sont volatiles : à relire.

## Tableau

| id | verdict | problème | correction | preuve |
|---|---|---|---|---|
| 0.1 | OK | - | - | R318-2 I (legi.mjs) |
| 0.2 | OK | - | - | F33371 « vérifié le 04 décembre 2026 » : sans limitation de durée, valable tant que lisible |
| 0.3 | OK | - | - | R318-2 I (M, N, L) ; F33371 |
| 0.4 | OK | - | - | F33371 : « 6 vignettes », « une seule vignette Crit'Air par véhicule » |
| 0.5 | OK | - | - | ecologie.gouv.fr, mis à jour le 2 février 2026 : site officiel, intermédiaires plus chers |
| 0.6 | OK | - | - | R318-2 I (catégorie, motorisation, normes/date de 1re immatriculation) |
| 0.7 | OK | - | - | R318-2 III : 4e classe |
| 0.8 | OK | - | - | F33371 |
| 1.1 | OK | - | - | F33371 (verte E, violette 1, jaune 2, orange 3, bordeaux 4, grise 5) |
| 1.2 | OK | - | - | F33371 |
| 1.3 | OK | - | - | F33371 : gaz et hybride rechargeable en classe 1 ; Euro 5+ essence à partir de 2011 |
| 1.4 | OK | volatile (statut ZFE) | - | ecologie.gouv.fr ; Conseil constitutionnel 21/05/2026 |
| 1.5 | OK | - | - | F33371 : jusqu'à 450 €, en général 68 €, immobilisation, fourrière |
| 1.6 | OK | - | - | F33371 : essence/diesel avant 1997 non classés |
| 1.7 | CORRIGÉ | Article faux : la sanction ZFE est à R411-19-1 (zone à circulation restreinte), pas R411-19 (pics de pollution) | Explication et ref : R411-19-1 ; classes inchangées (3e M1/N1/L, 4e M2/M3/N2/N3), 68 € | R411-19-1 (legi.mjs) ; F33371 |
| 1.8 | OK | - | - | F33371 : électrique = vignette verte |
| 2.1 | OK | - | - | R411-19 |
| 2.2 | OK | - | - | R411-19 (réduction vitesse, suspension/restriction, interdiction selon immatriculation/identification) |
| 2.3 | OK | - | - | Arrêté 7/4/2016 annexe (AIDA) ; 110 - 20 = 90 |
| 2.4 | OK | - | - | idem |
| 2.5 | OK | - | - | R411-19 : 3e classe M1/N1/L, 4e M2/M3/N2/N3, immobilisation |
| 2.6 | OK | - | - | R411-19 : communiqué au plus tard 19 h la veille, sauf réduction de vitesse signalée |
| 2.7 | OK | - | - | R411-19 |
| 2.8 | CORRIGÉ | Choix « Accepter d'être sanctionné si je dépasse la limite » compté juste : formulation absurde (on n'« accepte » pas) | « Je risque une sanction si je dépasse la vitesse indiquée » | R411-19 ; sanction de l'excès de vitesse |
| 3.1 | OK | - | - | R416-1 |
| 3.2 | OK | - | - | R416-1 |
| 3.3 | OK | - | - | R416-1 : danger immédiat, 2e classe |
| 3.4 | OK | - | - | R318-3 |
| 3.5 | OK | - | - | R318-3 et R318-1 (4e), R318-2 III (4e), R416-1 (2e) |
| 3.6 | OK | - | - | L318-1 |
| 3.7 | OK | - | - | L318-3 : 7 500 €, forfaitaire 200 € |
| 3.8 | OK | - | - | R318-3 |
| 4.1 | CORRIGÉ | Source ADEME/SR datée 2026-12-17 (fausse date, page illisible/403) ; « frein moteur » non vérifiable dans une source datée | Source ADEME avril 2026 ; énoncé et bon choix : anticiper, ralentir sans à-coups (jusqu'à 20 % de surconsommation sinon) | PDF ADEME 011751 « Anticiper pour une conduite sans à-coups » |
| 4.2 | CORRIGÉ | Idem (date fausse) | Source ADEME 2026 ; choix « frein moteur » remplacé par « ralentir progressivement, sans à-coups » | ADEME : anticiper, ne pas rouler en sur-régime |
| 4.3 | CORRIGÉ | Idem (date fausse) | Source ADEME 2026 ; explication : jusqu'à 20 % de surconsommation en sur-régime | ADEME 011751 |
| 4.4 | CORRIGÉ | Date fausse ; « à froid, après moins de 3 km » : seuil incomplet/contradictoire selon les sources (ADEME : arrêt > 2 h ; SR 2005 : < 3 km à vitesse réduite ou arrêt > 2 h) | Question reformulée sur la fréquence : une fois par mois ; avant chaque long trajet. Source Guide du bon conducteur 2026-09 | Guide du bon conducteur (DSR septembre 2026) |
| 4.5 | CORRIGÉ | Date fausse ; « usure plus rapide » absente des sources datées récentes | Choix usure retiré ; correct : consommation et CO2 plus élevés ; source ADEME 2026 (+1,2 % à 0,3 bar, +2,4 % à 0,5 bar) | ADEME 011751 |
| 4.6 | CORRIGÉ | Date fausse | Source ADEME 2026 : « même à vide, + 10 % à 20 % de consommation » | ADEME 011751 |
| 4.7 | CORRIGÉ | Date fausse | Source Guide du bon conducteur 2026 (pression avant long trajet, supprimer coffre de toit) | Guide DSR septembre 2026 |
| 4.8 | CORRIGÉ | Date fausse | Source ADEME 2026 : clim + 1 à 7 % selon climat et véhicule | ADEME 011751 |
| 5.1 | OK | - | - | ecologie.gouv.fr huiles usagées, mis à jour le 28/11/2025 |
| 5.2 | OK | - | - | idem (déchets dangereux, rejet interdit, collecte gratuite, interdiction de mélange) |
| 5.3 | OK | - | - | R416-1 |
| 5.4 | OK | - | - | R416-1, R411-19, R318-3, L318-3 |
| 5.5 | OK | - | - | F33371 |
| 5.6 | OK | - | - | L318-1 |
| 5.7 | OK | - | - | ecologie.gouv.fr huiles usagées |
| 5.8 | OK | - | - | R416-1 |

Aussi modifié : points clés de la leçon 4 (« Anticiper et ralentir sans à-coups » ; « Pression des pneus contrôlée chaque mois et avant un long trajet »).
