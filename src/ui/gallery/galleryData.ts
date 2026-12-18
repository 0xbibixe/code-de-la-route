// Curated gallery content. Questions are copied from src/content/courses; src/ui/gallery/galleryData.test.ts
// fails when a copy drifts from its course file, so regenerate (not hand-edit) when a course changes.
import type { Question } from '../../content/schema';

export interface DemoQuestion {
  readonly label: string;
  readonly slug: string;
  readonly question: Question;
}

export interface SceneItem {
  readonly ref: string;
  readonly title: string;
  readonly slug: string;
  readonly questionId: string;
  readonly prompt: string;
  readonly alt: string;
}

export interface ClipItem {
  readonly ref: string;
  /** Statement of the question that uses the clip (null: clip not wired to a question yet). */
  readonly caption: string;
  readonly alt: string;
  readonly questionId: string | null;
}

export const DEMO_QUESTIONS: readonly DemoQuestion[] = [
  {
    "label": "QCM",
    "slug": "priorites-intersections",
    "question": {
      "id": "priorites-intersections.2.2",
      "type": "mcq",
      "prompt": "Vous entrez dans un giratoire par le sud. Une voiture verte est déjà sur l'anneau et arrive de votre gauche. Qui passe en premier ?",
      "choices": [
        "Le plus rapide des deux",
        "La voiture verte, car elle circule déjà sur l'anneau",
        "Le premier qui klaxonne",
        "Vous, car vous êtes à droite de la voiture verte"
      ],
      "answerIndex": 1,
      "explanation": "C'est celui qui entre qui cède : la voiture verte circule sur l'anneau et reste prioritaire (R415-10). La priorité à droite ne s'applique pas à l'entrée d'un giratoire.",
      "source": {
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006842250",
        "date": "2001-03-25",
        "ref": "Code de la route R415-10",
        "verified": "2026-12-17"
      },
      "media": {
        "kind": "scene",
        "ref": "priorites-giratoire-entree",
        "alt": "Vue de dessus d'un giratoire à une voie : votre voiture bleue approche de l'entrée sud ; une voiture verte circule sur l'anneau et arrive de votre gauche."
      }
    }
  },
  {
    "label": "Réponses multiples",
    "slug": "priorites-intersections",
    "question": {
      "id": "priorites-intersections.1.6",
      "type": "multi",
      "prompt": "Vous roulez sur une route portant ce panneau. Quelles affirmations sont exactes ?",
      "choices": [
        "Cette priorité vaut aux intersections jusqu'au panneau de fin de route prioritaire",
        "Vous êtes sur une route à caractère prioritaire",
        "Le panneau limite la vitesse à 50 km/h",
        "Vous devez céder le passage à droite à chaque intersection"
      ],
      "answerIndexes": [
        0,
        1
      ],
      "explanation": "Le panneau AB6 (losange jaune) indique le caractère prioritaire de la route : on est prioritaire aux intersections jusqu'au panneau AB7 de fin de priorité. Il ne limite pas la vitesse.",
      "source": {
        "url": "https://www.haute-saone.gouv.fr/contenu/telechargement/33792/239965/file/Arrêté%20du%2024%20novembre%201967%20relatif%20à%20la%20signalisation%20des%20routes%20et%20des%20autoroutes%20-%20Légifrance.pdf",
        "date": "2021-05-31",
        "ref": "Arrêté du 24 novembre 1967 relatif à la signalisation des routes et des autoroutes, art. 3-1 (version en vigueur au 31 mai 2021) ; Code de la route R415-5",
        "verified": "2026-12-17"
      },
      "media": {
        "kind": "sign",
        "ref": "AB6",
        "alt": "Panneau AB6 : losange jaune, route à caractère prioritaire."
      }
    }
  },
  {
    "label": "Vrai ou faux",
    "slug": "priorites-intersections",
    "question": {
      "id": "priorites-intersections.1.2",
      "type": "truefalse",
      "prompt": "Au panneau cédez-le-passage, vous devez toujours vous arrêter complètement, même si aucun véhicule n'arrive.",
      "answer": false,
      "explanation": "Faux. Au cédez-le-passage, on cède le passage aux véhicules des autres routes et on ne s'engage qu'après s'être assuré qu'on peut le faire sans danger (R415-7). L'arrêt n'est pas imposé en soi : on ne s'arrête que si c'est nécessaire pour céder le passage. L'arrêt systématique est propre au STOP.",
      "source": {
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006842246",
        "date": "2001-03-25",
        "ref": "Code de la route R415-7",
        "verified": "2026-12-17"
      },
      "media": {
        "kind": "sign",
        "ref": "AB3a",
        "alt": "Panneau AB3a : triangle à bordure rouge, pointe vers le bas, signalant un cédez-le-passage."
      }
    }
  },
  {
    "label": "À trous",
    "slug": "signalisation",
    "question": {
      "id": "signalisation.7.6",
      "type": "blank",
      "prompt": "Le panonceau M9b signale, à un passage à niveau, que les fils de contact de la voie ferrée sont à moins de ___ mètres de hauteur.",
      "options": [
        "5",
        "6",
        "4",
        "8"
      ],
      "answerIndex": 1,
      "explanation": "M9b : au passage à niveau, hauteur des fils de contact de la voie ferrée inférieure à 6 mètres ; le panonceau porte un éclair rouge.",
      "source": {
        "url": "https://www.haute-saone.gouv.fr/contenu/telechargement/33792/239965/file/Arr%C3%AAt%C3%A9%20du%2024%20novembre%201967%20relatif%20%C3%A0%20la%20signalisation%20des%20routes%20et%20des%20autoroutes%20-%20L%C3%A9gifrance.pdf",
        "date": "2021-05-31",
        "ref": "Arrêté du 24 novembre 1967, article 3",
        "verified": "2026-12-17"
      },
      "media": {
        "kind": "sign",
        "ref": "M9b",
        "alt": "Panonceau rectangulaire blanc avec un éclair rouge."
      }
    }
  },
  {
    "label": "Dans l’ordre",
    "slug": "priorites-intersections",
    "question": {
      "id": "priorites-intersections.0.8",
      "type": "order",
      "prompt": "Les trois véhicules arrivent en même temps au carrefour en croix, tous vont tout droit, la branche ouest est vide, aucun panneau. Classez-les dans l'ordre de passage : voiture verte (nord), voiture rouge (est), voiture bleue (sud).",
      "items": [
        "Voiture verte, venant du nord",
        "Voiture rouge, venant de l'est",
        "Voiture bleue, venant du sud"
      ],
      "explanation": "La voiture bleue cède à la rouge (à sa droite), la rouge cède à la verte (à sa droite), et la verte n'a personne à sa droite puisque la branche ouest est vide : ordre vert, rouge, bleu (R415-5).",
      "source": {
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006842244",
        "date": "2001-03-25",
        "ref": "Code de la route R415-5",
        "verified": "2026-12-17"
      },
      "media": {
        "kind": "scene",
        "ref": "priorites-croix-a-droite",
        "alt": "Vue de dessus d'un carrefour en croix sans signalisation, branche ouest vide : une voiture verte arrive du nord, une rouge de l'est et la bleue du sud."
      }
    }
  },
  {
    "label": "Association",
    "slug": "conducteur",
    "question": {
      "id": "conducteur.2.5",
      "type": "match",
      "prompt": "Associe chaque pictogramme de médicament à sa signification.",
      "pairs": [
        {
          "left": "Pictogramme jaune (niveau 1)",
          "right": "Soyez prudent"
        },
        {
          "left": "Pictogramme orange (niveau 2)",
          "right": "Soyez très prudent"
        },
        {
          "left": "Pictogramme rouge (niveau 3)",
          "right": "Danger ! Ne pas conduire"
        }
      ],
      "explanation": "Les médicaments portent un pictogramme à trois niveaux : jaune « Soyez prudent », orange « Soyez très prudent », rouge « Danger ! Ne pas conduire » pendant la durée du traitement.",
      "source": {
        "url": "https://www.securite-routiere.gouv.fr/sites/default/files/2026-07/nv_guide_bon_conducteur-exe_bd.pdf",
        "date": "2026-06-30",
        "ref": "Sécurité routière, Le guide du bon conducteur en voiture (2026)",
        "verified": "2026-12-17"
      }
    }
  }
];

export const SCENE_ITEMS: readonly SceneItem[] = [
  {
    "ref": "priorites-giratoire-entree",
    "title": "Giratoire",
    "slug": "priorites-intersections",
    "questionId": "priorites-intersections.2.2",
    "prompt": "Vous entrez dans un giratoire par le sud. Une voiture verte est déjà sur l'anneau et arrive de votre gauche. Qui passe en premier ?",
    "alt": "Vue de dessus d'un giratoire à une voie : votre voiture bleue approche de l'entrée sud ; une voiture verte circule sur l'anneau et arrive de votre gauche."
  },
  {
    "ref": "priorites-croix-a-droite",
    "title": "Priorité à droite",
    "slug": "priorites-intersections",
    "questionId": "priorites-intersections.0.3",
    "prompt": "Aucun panneau, aucun feu. Vous arrivez par le sud et vous allez tout droit. Un véhicule rouge arrive par l'est, un vert par le nord. Que faites-vous ?",
    "alt": "Vue de dessus d'un carrefour en croix sans signalisation : votre voiture bleue arrive par le sud, une voiture rouge par l'est (à votre droite) et une voiture verte par le nord ; tous vont tout droit."
  },
  {
    "ref": "autres-usagers-camion-angle-mort",
    "title": "Camion et angle mort",
    "slug": "autres-usagers",
    "questionId": "autres-usagers.5.6",
    "prompt": "Une signalisation matérialisant la position des angles morts est apposée sur les côtés et à l’arrière d’un camion. Que signifie-t-elle pour un cycliste ou un piéton ?",
    "alt": "Vue de dessus : un camion s’arrête à un carrefour en clignotant à droite ; un cycliste arrive sur sa droite et s’arrête dans la zone latérale signalée."
  },
  {
    "ref": "signalisation-vehicule-prioritaire",
    "title": "Ambulance prioritaire",
    "slug": "signalisation",
    "questionId": "signalisation.10.5",
    "prompt": "Une ambulance arrive derrière vous avec gyrophare et sirène. Vous :",
    "alt": "Une ambulance avec gyrophare et sirène arrive derrière une voiture bleue qui se range à droite et ralentit ; l’ambulance la dépasse."
  },
  {
    "ref": "signalisation-feu-r24-pn",
    "title": "Passage à niveau et train",
    "slug": "signalisation",
    "questionId": "signalisation.8.9",
    "prompt": "Deux feux rouges clignotent à un passage à niveau (R24), sans train visible. Quelles affirmations sont exactes ?",
    "alt": "Deux feux rouges clignotent à un passage à niveau, les demi-barrières descendent. Aucun train visible. Une voiture bleue s’arrête avant le passage ; un train passe ensuite."
  },
  {
    "ref": "autres-usagers-pieton-intention",
    "title": "Piéton au passage",
    "slug": "autres-usagers",
    "questionId": "autres-usagers.0.1",
    "prompt": "Vous approchez d’un passage pour piétons à 30 km/h. Un piéton, debout au bord du trottoir, s’avance et regarde vers vous comme pour traverser. Vous devez :",
    "alt": "Vue de dessus, en agglomération : une voiture roule à 30 km/h vers un passage pour piétons ; un piéton au bord du trottoir fait un pas vers la chaussée."
  },
  {
    "ref": "priorites-depassement-velo-agglo",
    "title": "Dépassement d’un cycliste",
    "slug": "priorites-intersections",
    "questionId": "priorites-intersections.5.2",
    "prompt": "Vous dépassez un cycliste en agglomération, sur une route droite à double sens, avec une excellente visibilité.",
    "alt": "Vue de dessus : votre voiture bleue dépasse un cycliste sur une route droite en agglomération, ligne discontinue, avec une cote de 1,2 m d'écart latéral."
  },
  {
    "ref": "priorites-feu-jaune",
    "title": "Feu jaune",
    "slug": "priorites-intersections",
    "questionId": "priorites-intersections.3.2",
    "prompt": "Le feu passe au jaune fixe. Quelles affirmations sont exactes ?",
    "alt": "Vue de dessus : votre voiture bleue roule à 50 km/h à 25 m d'un feu qui vient de passer au jaune fixe ; la chaussée est sèche et aucun véhicule ne vous suit."
  },
  {
    "ref": "reglementation-generale-panne-triangle-30m",
    "title": "Panne et triangle",
    "slug": "reglementation-generale",
    "questionId": "reglementation-generale.0.4",
    "prompt": "Votre voiture est immobilisée sur la chaussée. À quelle distance placez-vous le triangle ?",
    "alt": "Vue de dessus : une berline est immobilisée sur sa voie avec ses feux de détresse ; le conducteur en gilet pose un triangle rouge à 30 m derrière elle pendant qu'une voiture bleue arrive par l'arrière."
  },
  {
    "ref": "la-route-brouillard-chaussees-separees",
    "title": "Brouillard",
    "slug": "la-route",
    "questionId": "la-route.8.3",
    "prompt": "Je roule par brouillard dense, avec 40 m de visibilité, sur une route à chaussées séparées.",
    "alt": "Vue de dessus : route à deux chaussées séparées, brouillard dense, la voiture bleue roule feux allumés à 50 km/h."
  },
  {
    "ref": "accidents-secours-carambolage-constat",
    "title": "Accident et secours",
    "slug": "accidents-secours",
    "questionId": "accidents-secours.3.9",
    "prompt": "Trois voitures se suivent et se percutent en chaîne ; la vôtre est au milieu. Comment établir les constats ?",
    "alt": "Vue de dessus : trois voitures, rouge, verte et bleue, à l'arrêt l'une derrière l'autre sur une route droite après une collision en chaîne ; la verte (la vôtre) est entre les deux autres et les conducteurs sont sortis."
  },
  {
    "ref": "signalisation-agent-vert",
    "title": "Agent de circulation",
    "slug": "signalisation",
    "questionId": "signalisation.10.1",
    "prompt": "Le feu est vert pour vous, mais un agent au centre du carrefour vous ordonne de vous arrêter. Vous :",
    "alt": "Une voiture bleue approche d’un feu vert. Un agent de police au centre du carrefour lui ordonne l’arrêt ; la voiture s’arrête."
  }
];

export const CLIP_ITEMS: readonly ClipItem[] = [
  {
    "ref": "autres-usagers-depasser-cycliste-ville",
    "caption": "Vous dépassez un cycliste en agglomération. Quel écart latéral minimal devez-vous laisser ?",
    "alt": "Vue conducteur : en ville, vous rattrapez un cycliste qui roule près du bord droit ; l’écart latéral nécessaire est indiqué.",
    "questionId": "autres-usagers.3.1"
  },
  {
    "ref": "autres-usagers-distance-pl",
    "caption": "Hors agglomération, deux camions de 19 t se suivent à la même vitesse. Quelle distance de sécurité minimale le second doit-il respecter ?",
    "alt": "Vue conducteur : sur route nationale, deux camions se suivent ; l’écart de 50 m entre eux est indiqué.",
    "questionId": "autres-usagers.5.1"
  },
  {
    "ref": "autres-usagers-tourner-droite-piste",
    "caption": "Vous tournez à droite. La chaussée sur laquelle vous allez vous engager est traversée par une piste cyclable et un cycliste s’y présente. Vous devez :",
    "alt": "Vue conducteur : vous tournez à droite à un carrefour urbain, un cycliste arrive sur la piste cyclable qui traverse la rue que vous allez prendre.",
    "questionId": "autres-usagers.3.6"
  },
  {
    "ref": "conducteur-arret-130",
    "caption": "Sur chaussée sèche, quelle est la distance d'arrêt d'une voiture roulant à 130 km/h (temps de réaction de 1 seconde) ?",
    "alt": "Vue du conducteur sur autoroute à 130 km/h : un véhicule freine brusquement devant ; des repères au sol marquent 36 m de réaction puis 93 m de freinage jusqu'à l'arrêt à 129 m.",
    "questionId": "conducteur.5.4"
  },
  {
    "ref": "conducteur-arret-50",
    "caption": "Sur chaussée sèche, à 50 km/h, la distance d'arrêt est d'environ 28 mètres (14 m de réaction et 14 m de freinage).",
    "alt": "Vue du conducteur sur une rue en ville à 50 km/h : un piéton s'engage devant la voiture ; des repères au sol marquent 14 m de réaction puis 14 m de freinage jusqu'à l'arrêt à 28 m.",
    "questionId": "conducteur.5.3"
  },
  {
    "ref": "conducteur-pluie-nuit-distance",
    "caption": "Vous roulez de nuit sous la pluie, à 90 km/h, derrière une voiture. Que devez-vous faire ?",
    "alt": "Vue du conducteur, de nuit sous la pluie, sur route à 90 km/h : une voiture rouge roule devant ; un repère fixe sur le bord de route sert à compter 2 secondes entre le passage de la voiture rouge et celui du conducteur.",
    "questionId": "conducteur.7.4"
  },
  {
    "ref": "dispositions-legales-brouillard-50m",
    "caption": "Dans un épais brouillard, vous ne voyez pas à plus de 40 mètres. Quelle est la vitesse maximale autorisée sur la route (hors agglomération) ?",
    "alt": "Vue du conducteur sur une route de campagne dans un brouillard très épais : on distingue à peine un panneau et les feux d'un véhicule à environ 40 mètres.",
    "questionId": "dispositions-legales.3.5"
  },
  {
    "ref": "dispositions-legales-distance-2s",
    "caption": "Que savez-vous de la distance de sécurité ?",
    "alt": "Vue du conducteur sur une route à deux voies : un véhicule vous précède, vous comptez le temps qui vous sépare du passage d'un repère fixe.",
    "questionId": "dispositions-legales.8.1"
  },
  {
    "ref": "la-route-brouillard-40m",
    "caption": "Visibilité d'environ 40 m dans un brouillard dense, sur une autoroute. Quelle est la vitesse maximale ?",
    "alt": "Vue conducteur : autoroute dans un brouillard très dense, les feux arrière d'une voiture apparaissent à environ 40 m.",
    "questionId": "la-route.2.5"
  },
  {
    "ref": "la-route-distance-2s",
    "caption": "Vous roulez à 90 km/h (25 m/s). Une distance de sécurité de deux secondes correspond à environ :",
    "alt": "Vue conducteur : sur une route, vous suivez une voiture à 90 km/h ; le véhicule qui précède passe devant un poteau, vous comptez deux secondes avant de l'atteindre.",
    "questionId": "la-route.3.10"
  },
  {
    "ref": "la-route-freinage-130",
    "caption": "Sur route sèche à 130 km/h, quelle est la distance d'arrêt d'après la Sécurité routière ?",
    "alt": "Vue conducteur : sur autoroute à 130 km/h, un obstacle apparaît sur la voie, la distance d'arrêt s'affiche par tronçons.",
    "questionId": "la-route.3.5"
  },
  {
    "ref": "mecanique-equipements-brouillard-dense",
    "caption": "Je roule hors agglomération dans un brouillard très dense :",
    "alt": "Vue conducteur sur route de campagne dans un brouillard très dense : on distingue à peine les feux arrière d'un véhicule à 40 m",
    "questionId": "mecanique-equipements.4.10"
  },
  {
    "ref": "mecanique-equipements-distance-arret-110",
    "caption": "À 110 km/h, quelle est approximativement la distance d'arrêt (réaction d'1 seconde, puis freinage) ?",
    "alt": "Vue conducteur sur route dégagée à 110 km/h : un véhicule s'arrête devant, des repères au sol montrent 30 m de réaction puis 67 m de freinage",
    "questionId": "mecanique-equipements.1.6"
  },
  {
    "ref": "priorites-clip-ambulance",
    "caption": "Une ambulance du SAMU annonce son approche avec sa sirène et son gyrophare.",
    "alt": "Vue conducteur : dans le rétroviseur, une ambulance gyrophare allumé arrive par l'arrière ; la voiture se range à droite pour la laisser passer.",
    "questionId": "priorites-intersections.4.1"
  },
  {
    "ref": "priorites-clip-carrefour-bouchon",
    "caption": "Votre feu est vert, mais la file de voitures est arrêtée de l'autre côté du carrefour, sans espace pour vous. Que faites-vous ?",
    "alt": "Vue conducteur : une voiture approche d'un carrefour au feu vert ; la file de l'autre côté est à l'arrêt, sans espace libre.",
    "questionId": "priorites-intersections.3.7"
  },
  {
    "ref": "priorites-clip-depassement-velo",
    "caption": "Hors agglomération, vous dépassez un cycliste. Quelle distance latérale minimale devez-vous laisser ?",
    "alt": "Vue conducteur : une voiture dépasse un cycliste sur une route départementale, avec une règle en surimpression indiquant 1,6 m d'écart.",
    "questionId": "priorites-intersections.5.3"
  },
  {
    "ref": "priorites-clip-distance-securite",
    "caption": "Vous suivez une voiture sur autoroute. Elle passe devant un poteau fixe, et vous passez devant le même poteau une seconde plus tard.",
    "alt": "Vue conducteur sur autoroute : un chronomètre en surimpression mesure 1,0 s entre le passage de la voiture de devant et celui du capot devant un poteau fixe.",
    "questionId": "priorites-intersections.7.1"
  },
  {
    "ref": "priorites-clip-giratoire-entree",
    "caption": "Vous approchez d'un giratoire. Une voiture grise circule sur l'anneau. Que devez-vous faire ?",
    "alt": "Vue conducteur : une voiture approche de l'entrée d'un giratoire ; une voiture grise passe sur l'anneau, de gauche à droite.",
    "questionId": "priorites-intersections.2.4"
  },
  {
    "ref": "priorites-clip-giratoire-sortie",
    "caption": "Vous êtes sur la voie de droite d'un giratoire et vous voulez prendre la deuxième sortie. Quand signalez-vous votre intention ?",
    "alt": "Vue conducteur sur la voie de droite d'un giratoire à deux voies ; la voiture dépasse la première sortie puis met son clignotant droit pour prendre la deuxième.",
    "questionId": "priorites-intersections.2.8"
  },
  {
    "ref": "priorites-clip-insertion-autoroute",
    "caption": "Vous vous insérez sur l'autoroute par la bretelle d'accès. Que devez-vous faire ?",
    "alt": "Vue conducteur sur une voie d'insertion d'autoroute : un camion passe sur la voie de droite, un espace libre le suit, puis une voiture grise.",
    "questionId": "priorites-intersections.6.1"
  },
  {
    "ref": "priorites-clip-pn-file",
    "caption": "Le passage à niveau est ouvert, mais la file de voitures de l'autre côté des rails est arrêtée et il n'y a pas la place pour votre voiture. Que faites-vous ?",
    "alt": "Vue conducteur : une voiture approche d'un passage à niveau barrières levées ; la file de l'autre côté des rails est arrêtée, sans espace libre.",
    "questionId": "priorites-intersections.4.7"
  },
  {
    "ref": "priorites-clip-rue-droite",
    "caption": "Vous roulez en ville, sans aucun panneau. Une voiture surgit de la rue de droite. Que faites-vous ?",
    "alt": "Vue conducteur en agglomération : une rue débouche à droite sans aucun panneau et une voiture rouge s'apprête à s'engager dans l'intersection.",
    "questionId": "priorites-intersections.0.7"
  },
  {
    "ref": "priorites-clip-stop",
    "caption": "Vous arrivez à un STOP. La route transversale est entièrement libre. Que faites-vous ?",
    "alt": "Vue conducteur : une voiture approche d'un STOP avec ligne continue ; la route transversale est libre.",
    "questionId": "priorites-intersections.1.3"
  },
  {
    "ref": "rond-point-priorite",
    "caption": "Giratoire : qui a la priorité ? (clip pas encore rattaché à une question)",
    "alt": "Vue conducteur : approche d’un giratoire.",
    "questionId": null
  }
];
