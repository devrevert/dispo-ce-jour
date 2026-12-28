import { option, question, unknownOption, type FinderQuestion } from "./types";

const BUDGET_OPTIONS = [
  option("under-20", "Moins de 20 €"),
  option("20-50", "De 20 à 50 €"),
  option("over-50", "Plus de 50 €"),
  unknownOption("Tous les prix"),
];

export function budgetQuestion(categoryLabel: string): FinderQuestion {
  return question(
    "budget",
    `Quel budget prévoyez-vous pour votre ${categoryLabel} ?`,
    "Vous pourrez élargir le budget si trop peu de produits correspondent.",
    BUDGET_OPTIONS,
  );
}

export const ELECTRICITY_QUESTIONS: Record<string, FinderQuestion[]> = {
  eclairage: [
    question("culot", "Quel culot utilise votre point lumineux ?", "Le culot est gravé sur l’ancienne ampoule ou sur la douille.", [
      option("e27", "E27 (gros culot)", ["e27"], { Culot: ["E27"] }),
      option("e14", "E14 (petit culot)", ["e14"], { Culot: ["E14"] }),
      option("gu10", "GU10 (à broches)", ["gu10"], { Culot: ["GU10"] }),
      option("autre", "Autre culot ou je ne sais pas", ["culot"]),
    ]),
    question("technologie", "Quelle technologie d’éclairage voulez-vous ?", "La LED consomme le moins ; le filament donne un rendu décoratif.", [
      option("led", "LED basse consommation", ["led"], { Technologie: ["LED"] }),
      option("filament", "Filament décoratif", ["filament"], { Technologie: ["Filament"] }),
      option("halogene", "Halogène ou classique", ["halog", "incandescence"], { Technologie: ["Halogène"] }),
      unknownOption(),
    ]),
    question("pilotage", "Voulez-vous varier l’intensité ou piloter l’éclairage ?", "Le pilotage permet de régler l’éclairage ou de l’allumer à distance.", [
      option("connecte", "Pilotage par smartphone", ["connect", "bluetooth", "wifi"], { Connectivité: ["Oui"] }),
      option("dimmable", "Intensité variable", ["dimmable", "variable"], { Dimmable: ["Oui"] }),
      option("standard", "Éclairage standard suffisant", ["standard"], { Dimmable: ["Non"] }),
      unknownOption(),
    ]),
    question("zone", "Dans quelle zone sera posé l’éclairage ?", "L’extérieur demande des produits étanches et résistants.", [
      option("interieur", "Intérieur (salon, cuisine, chambre)", ["intérieur", "plafond", "salle"]),
      option("exterieur", "Extérieur (jardin, façade, terrasse)", ["extérieur", "jardin", "façade", "terrasse"]),
      option("chantier", "Atelier, garage ou chantier", ["portatif", "chantier", "atelier"]),
      unknownOption(),
    ]),
  ],
  appareillage: [
    question("ouvrage", "Sur quel ouvrage allez-vous intervenir ?", "Un tableau accueille des modules, un mur des prises et des commandes.", [
      option("tableau", "Tableau électrique ou coffret", ["tableau", "coffret", "modulaire"], { Type: ["Tableau"] }),
      option("mural", "Prise ou commande murale", ["prise", "interrupteur", "mural"], { Type: ["Prise", "Interrupteur"] }),
      option("protection", "Protection d’un circuit", ["disjoncteur", "différentiel", "protection"], { Type: ["Différentiel", "Disjoncteur"] }),
      unknownOption(),
    ]),
    question("calibre", "Quel calibre de protection cherchez-vous ?", "Le calibre dépend de la section du câble du circuit.", [
      option("16a", "16 A", ["16 a", "16a"], { Calibre: ["16 A"] }),
      option("20a", "20 A", ["20 a", "20a"], { Calibre: ["20 A"] }),
      option("32a", "32 A", ["32 a", "32a"], { Calibre: ["32 A"] }),
      option("40a", "40 A et plus", ["40 a", "40a"], { Calibre: ["40 A"] }),
      unknownOption(),
    ]),
    question("modules", "Combien de modules faut-il loger ?", "Le nombre de modules détermine la taille du tableau.", [
      option("petit", "Moins de 13 modules", ["13 modules"], { Modules: ["13"] }),
      option("moyen", "De 13 à 26 modules", ["26 modules"], { Modules: ["26"] }),
      option("grand", "Plus de 26 modules", ["39 modules"], { Modules: ["39"] }),
      unknownOption(),
    ]),
  ],
  mesure: [
    question("grandeur", "Que voulez-vous mesurer ou détecter ?", "Choisissez la grandeur que vous devez contrôler.", [
      option("tension", "Présence ou absence de tension", ["tension"], { Mesure: ["Tension"] }),
      option("distance", "Distance ou niveau", ["distance", "niveau", "laser"], { Type: ["Télémètre", "Niveau"] }),
      option("detection", "Détecter un élément caché", ["détection", "détecteur", "repérer"], { Type: ["Détecteur"] }),
      unknownOption(),
    ]),
    question("appareil", "Quel type d’appareil préférez-vous ?", "Le format conditionne le confort d’utilisation.", [
      option("detecteur", "Détecteur portatif", ["détecteur"], { Type: ["Détecteur"] }),
      option("multimetre", "Multimètre ou pince", ["multimètre", "pince", "ampèrem"], { Type: ["Multimètre", "Pince"] }),
      option("affichage", "Avec écran et affichage numérique", ["écran", "lcd", "affichage"], { Affichage: ["Écran LCD"] }),
      unknownOption(),
    ]),
  ],
  cables: [
    question("type", "Quel type de produit électrique vous faut-il ?", "Rallonge pour un usage ponctuel, câble pour une installation fixe.", [
      option("rallonge", "Rallonge électrique", ["rallonge"], { Type: ["Rallonge"] }),
      option("enrouleur", "Enrouleur de chantier", ["enrouleur"], { Type: ["Enrouleur"] }),
      option("cable", "Câble ou fil à poser", ["câble", " fil"], { Type: ["Câble", "Fil"] }),
      option("multiprise", "Multiprise", ["multiprise"], { Type: ["Multiprise"] }),
      unknownOption(),
    ]),
    question("longueur", "Quelle longueur vous faut-il ?", "Mesurez la distance entre la prise et l’appareil à alimenter.", [
      option("5m", "5 m", ["5 m"], { Longueur: ["5 m"] }),
      option("10m", "10 m", ["10 m"], { Longueur: ["10 m"] }),
      option("25m", "25 m", ["25 m"], { Longueur: ["25 m"] }),
      option("long", "Plus de 25 m", ["50 m"], { Longueur: ["50 m"] }),
      unknownOption(),
    ]),
    question("section", "Quelle section de câble est attendue ?", "Plus l’appareil est puissant, plus la section doit être importante.", [
      option("3g15", "3G1,5 (jusqu’à 16 A)", ["3g1,5", "3g15"], { Section: ["3G1,5"] }),
      option("3g25", "3G2,5 (jusqu’à 25 A)", ["3g2,5"], { Section: ["3G2,5"] }),
      unknownOption(),
    ]),
    question("usage", "Dans quel environnement sera utilisé le produit ?", "L’extérieur impose une protection IP.", [
      option("interieur", "Dans le logement ou le local", ["intérieur", "maison"]),
      option("exterieur", "En extérieur ou sur un chantier", ["extérieur", "chantier", "étanche", "ip44"]),
      unknownOption(),
    ]),
  ],
  conduits: [
    question("type", "Quel cheminement voulez-vous réaliser ?", "Encastré, apparent ou enterré : le support change.", [
      option("gaine", "Gaine ICTA à enterrer ou encastrer", ["gaine", "icta"], { Type: ["Gaine ICTA"] }),
      option("goulotte", "Goulotte ou moulure apparente", ["goulotte", "moulure"], { Type: ["Goulotte", "Moulure"] }),
      option("tube", "Tube IRL à coller", ["tube", "irl"], { Type: ["Tube IRL"] }),
      option("chemin", "Chemin de câbles et supports", ["chemin de câble", "support"], { Type: ["Chemin de câbles"] }),
      unknownOption(),
    ]),
    question("diametre", "Quel diamètre extérieur ?", "Le diamètre doit laisser passer les conducteurs sans effort.", [
      option("16mm", "16 mm", ["16 mm", "ø16"], { Diamètre: ["16 mm"] }),
      option("20mm", "20 mm", ["20 mm", "ø20"], { Diamètre: ["20 mm"] }),
      option("25mm", "25 mm", ["25 mm", "ø25"], { Diamètre: ["25 mm"] }),
      option("32mm", "32 mm et plus", ["32 mm", "ø32"], { Diamètre: ["32 mm"] }),
      unknownOption(),
    ]),
    question("conditionnement", "Quel conditionnement vous faut-il ?", "Une couronne pour de grands linéaires, une barre pour une pose droite.", [
      option("couronne", "Couronne de 100 m", ["100 m", "couronne"], { Longueur: ["100 m"] }),
      option("barre", "Barre de 2 m", ["barre", "2 m"], { Longueur: ["2 m"] }),
      unknownOption(),
    ]),
  ],
};
