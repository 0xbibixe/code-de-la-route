# Thème 7 : faits exclus de `mecanique-equipements` (non vérifiables sur source officielle ou constructeur lue le 2026-12-17)

## Exclus faute de source lue
| Fait (fichier 07) | Raison |
|---|---|
| Voyants précis : huile rouge (arrêt immédiat), ABS orange, airbag, batterie, injection, préchauffage, pression pneus, température, ESP clignotant/fixe, porte ouverte (# 73, 75, 85-97 hors code couleur) | Seule la page constructeur VW (code couleur) a été lue ; elle liste les voyants sans les décrire. Les tutoriels Renault ont expiré (timeout). Seul le code de couleur est utilisé. |
| Dates d'obligation ABS, ESP, TPMS, AEB, ISA, DDAW, EDR, alcolock, eCall (# 4, 6, 10, 33, 117-120, 122) | EUR-Lex illisible par fetch. Le CNSR mentionne seulement « à partir de 2024 » sans détail par système : aucune date encodée. |
| Distance de freinage proportionnelle au carré de la vitesse, « vitesse x2 = distance x4 » (# 11) | Aucune page officielle lue ; seul le tableau de la Sécurité routière (valeurs chiffrées) est utilisé. |
| Aquaplaning : réaction (# 40) | Sources divergentes (lever le pied vs garder l'accélérateur / débrayer). Non encodé. |
| ESP à déconnecter sur neige ou verglas (page ecologie.gouv) | Conseil contesté et obsolète pour les ESP récents ; non encodé. |
| Seuils conseillés 3 mm (été) / 4 mm (hiver), âge des pneus, DOT, marquage 205/55 R16, étiquette européenne, surconsommation 2,4 % (# 27, 32, 35-38) | Sources secondaires ou ADEME non lue (403). |
| Sanction du défaut d'équipement hivernal (# 48) | La page Service-Public A14389 ne mentionne aucune amende ; sources secondaires divergentes. |
| Panneau B58 + panonceau, liste des 34 départements (# 42, 49) | B58 non confirmé par la page lue ; liste de communes locale (arrêtés préfectoraux). |
| Usage du feu arrière de brouillard « visibilité < 50 m » (# 58) | Le Code de la route (R416-7) dit « brouillard ou chute de neige » sans seuil de 50 m : seule la règle légale est encodée. |
| Feux de jour (DRL) obligatoires depuis 2011, réglage des projecteurs, ampoules de rechange recommandées via Sécurité routière (# 61, 62) | Non lus sur source officielle (ampoules de rechange couvertes par Service-Public : recommandées). |
| Liquide de frein, huile, refroidissement, batterie, courroie de distribution, FAP, AdBlue, Crit'Air, révision, amortisseurs, direction, parallélisme (# 15-21, 50-54, 72-84) | Aucune source officielle ou constructeur lue. |
| Frein de stationnement, frein moteur, fading (# 19-21) | Idem. |
| Hauteur maximale 4 m, boule d'attelage 4-7 %, remorque sans frein, vitesses avec remorque, rapport poids/choc 1 kg = 50 kg, barres de toit (# 100, 102 hauteur, 104, 108-110) | Non lus (R413-x remorque non vérifié, notices constructeur non lues). Seules les règles de permis B (F2828) et les articles R312-19 à R312-22, R313-21 sont encodés. |
| Nombre exact de rétroviseurs (# 66) | R316-6 ne donne que le principe (vision indirecte sans angle mort notable). |
| Mention BE pour les ensembles > 4 250 kg | La page F2828 lue ne traite pas du BE. |

## Divergences
- Dates de page : les PDF ministériels (Last-Modified 2024-06-05) ne portent pas de date éditoriale ; la date du serveur est utilisée. Le dépliant « Des pneus toujours bien gonflés » date de 2005 (règles stables : R314-1, 1,6 mm, pression à froid) ; sa `ref` cite l'article R314 pour passer la règle de péremption.
- Page VW (code couleur) : date de dernière modification serveur 2026-12-17.
