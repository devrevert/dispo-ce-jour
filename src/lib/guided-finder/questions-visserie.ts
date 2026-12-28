import { option, question, unknownOption, type FinderQuestion } from "./types";

export const VISSERIE_QUESTIONS: Record<string, FinderQuestion[]> = {
  "visserie-fixations": [
    question("support", "Sur quel matériau allez-vous fixer ?", "Le support détermine le type de vis ou de cheville.", [
      option("bois", "Bois ou panneau", ["bois", "panneau", "agencement"], { Type: ["Visserie"] }),
      option("metal", "Métal", ["métal", "acier", "inox"]),
      option("maconnerie", "Maçonnerie ou béton", ["béton", "maçonnerie", "cheville"]),
      option("placo", "Placo ou plâtre", ["placo", "plâtre", "cheville"]),
      unknownOption(),
    ]),
    question("fixation", "Quel type de fixation cherchez-vous ?", "Vis, boulon, cheville ou crochet.", [
      option("vis", "Vis", ["vis"]),
      option("boulon", "Boulon et écrou", ["boulon", "écrou"]),
      option("cheville", "Cheville", ["cheville"]),
      option("rondelle", "Rondelle ou écrou seul", ["rondelle", "écrou"]),
      unknownOption(),
    ]),
    question("usage", "La fixation sera-t-elle à l’extérieur ?", "L’extérieur demande l’inox ou un traitement anticorrosion.", [
      option("exterieur", "Oui, exposée à l’extérieur", ["extérieur", "inox", "galvanisé"]),
      option("interieur", "Non, usage intérieur", ["intérieur"]),
      unknownOption(),
    ]),
  ],
  "adhesifs-isolants": [
    question("usage", "Quel est l’usage prévu du ruban ou de l’adhésif ?", "Isoler un raccord électrique et maintenir un câble ne se font pas avec le même produit.", [
      option("isoler", "Isoler un raccord électrique", ["isolant", "isoler", "électrique"]),
      option("fixer", "Fixer ou maintenir", ["fixer", "adhésif", "maintenir"]),
      option("etancheite", "Assurer une étanchéité", ["étanch", "joint"]),
      option("reperage", "Repérer ou marquer", ["repér", "marquage"]),
      unknownOption(),
    ]),
    question("produit", "Quel produit vous faut-il ?", "Ruban isolant, adhésif ou gaine thermorétractable.", [
      option("isolant", "Ruban isolant", ["ruban isolant", "chaterton"]),
      option("adhesif", "Ruban adhésif", ["adhésif", "ruban adhésif"]),
      option("gaine", "Gaine thermorétractable", ["thermorétractable", "gaine"]),
      unknownOption(),
    ]),
    question("ambiance", "Dans quel environnement sera posé le produit ?", "L’humidité et la chaleur imposent des produits adaptés.", [
      option("humide", "Humide ou extérieur", ["étanch", "extérieur", "humide"]),
      option("interieur", "Intérieur sec", ["intérieur", "sec"]),
      option("chaleur", "Proche d’une source de chaleur", ["thermique", "chaleur", "haute température"]),
      unknownOption(),
    ]),
  ],
  "piles-batteries": [
    question("appareil", "Quel appareil devez-vous alimenter ?", "Un appareil du quotidien et un outil professionnel n’utilisent pas les mêmes piles.", [
      option("quotidien", "Appareil du quotidien (télécommande, horloge)", ["alcaline", "quotidien", "télécommande"]),
      option("lampe", "Lampe ou torche", ["lampe", "torche"]),
      option("pro", "Outil ou équipement professionnel", ["batterie", "outil", "rechargeable"]),
      unknownOption(),
    ]),
    question("format", "Quel format vous faut-il ?", "Le format est indiqué dans le logement de l’appareil.", [
      option("aa", "AA (LR6)", ["aa", "lr6"]),
      option("aaa", "AAA (LR03)", ["aaa", "lr03"]),
      option("9v", "9 V (6LR61)", ["9 v", "9v"]),
      option("bouton", "Pile bouton (CR2032, CR2025…)", ["bouton", "cr20"]),
      unknownOption(),
    ]),
    question("rechargeable", "Préférez-vous des piles rechargeables ?", "Une pile rechargeable évite les achats répétés.", [
      option("rechargeable", "Oui, rechargeables", ["rechargeable", "nimh"]),
      option("jetable", "Non, jetables", ["alcaline", "jetable"]),
      unknownOption(),
    ]),
  ],
  "protection-epi": [
    question("protection", "Que devez-vous protéger ?", "Gants, lunettes, casque ou chaussures : chaque EPI protège une partie du corps.", [
      option("mains", "Les mains", ["gant", "mains"]),
      option("yeux", "Les yeux ou le visage", ["lunettes", "visière", "yeux"]),
      option("tete", "La tête", ["casque", "tête"]),
      option("pieds", "Les pieds ou le corps", ["chaussure", "vêtement", "corps"]),
      option("audition", "L’audition", ["bouchon", "casque anti-bruit", "audition"]),
      unknownOption(),
    ]),
    question("risque", "Quel risque redoutez-vous ?", "Un gant anticoupure et un gant isolant ne protègent pas des mêmes risques.", [
      option("coupure", "Coupure ou frottement", ["coupure", "anti-coupure"]),
      option("electrique", "Risque électrique", ["isolant", "électrique"]),
      option("chimique", "Produit chimique", ["chimique", "nitrile"]),
      option("soudure", "Chaleur ou soudure", ["soudure", "chaleur", "thermique"]),
      unknownOption(),
    ]),
    question("confort", "Quel niveau de protection pour gants ou lunettes ?", "Les lunettes de port permanent sont plus légères.", [
      option("confort", "Port de longue durée", ["léger", "confort", "port permanent"]),
      option("intensif", "Usage intensif de chantier", ["chantier", "renforc", "intensif"]),
      unknownOption(),
    ]),
  ],
  raccordement: [
    question("element", "Que devez-vous raccorder ?", "Fils, appareil ou borne : le connecteur diffère.", [
      option("fils", "Des fils ou câbles entre eux", ["fil", "raccordement", "borne", "wago"]),
      option("appareil", "Un appareil ou une prise", ["connecteur", "appareil", "connexion"]),
      option("sertissage", "Des cosses ou du sertissage", ["cosse", "sertiss", "câble"]),
      unknownOption(),
    ]),
    question("conducteurs", "Combien de conducteurs à raccorder ?", "Le nombre de bornes détermine le connecteur.", [
      option("deux", "2 conducteurs", ["2 conducteurs", "2 fils"]),
      option("trois", "3 conducteurs", ["3 conducteurs", "3 fils"]),
      option("plus", "5 ou plus", ["5 conducteurs", "8 conducteurs", "domino"]),
      unknownOption(),
    ]),
    question("milieu", "Dans quel milieu sera fait le raccordement ?", "En extérieur, le connecteur doit être étanche.", [
      option("exterieur", "Extérieur ou milieu humide", ["extérieur", "étanch", "humide"]),
      option("interieur", "Intérieur sec (boîte, gaine)", ["intérieur", "boîte", "gaine"]),
      unknownOption(),
    ]),
  ],
  "rubans-attaches": [
    question("usage", "Pour quoi faire ?", "Attacher des câbles, repérer ou maintenir.", [
      option("attacher", "Attacher ou regrouper des câbles", ["attache", "câble", "collier", "regrouper"]),
      option("reperer", "Repérer ou marquer", ["marquage", "repér"]),
      option("maintenir", "Maintenir une gaine", ["gaine", "maintenir", "tressée"]),
      unknownOption(),
    ]),
    question("produit", "Quel produit vous conviendrait ?", "Collier plastique, attache velcro ou ruban de marquage.", [
      option("collier", "Collier plastique", ["collier", "plastique"]),
      option("velcro", "Attache velcro", ["velcro"]),
      option("ruban", "Ruban de marquage", ["ruban", "marquage"]),
      option("gaine", "Gaine tressée de protection", ["gaine tressée", "gaine"]),
      unknownOption(),
    ]),
  ],
  consommables: [
    question("besoin", "De quel consommable avez-vous besoin ?", "Choisissez la famille de consommables.", [
      option("protection", "Protection (EPI)", ["protection", "gant", "epi"]),
      option("piles", "Piles et batteries", ["pile", "batterie"]),
      option("adhesifs", "Adhésifs et isolants", ["adhésif", "isolant", "ruban"]),
      option("raccordement", "Raccordement", ["raccordement", "borne", "connecteur"]),
      option("rubans", "Rubans et attaches", ["attache", "collier", "ruban"]),
      option("visserie", "Visserie et petites fixations", ["visserie", "vis", "fixation"]),
      unknownOption(),
    ]),
    question("quantite", "Quelle quantité vous faut-il environ ?", "Un usage ponctuel n’a pas besoin d’un grand conditionnement.", [
      option("unite", "Quelques unités", ["lot", "unité"]),
      option("lot", "Un lot ou un assortiment", ["lot", "assortiment"]),
      unknownOption(),
    ]),
  ],
};
