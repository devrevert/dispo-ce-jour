import { option, question, unknownOption, type FinderQuestion } from "./types";

export const LOCKSMITH_QUESTIONS: Record<string, FinderQuestion[]> = {
  "portes-fenetres": [
    question("element", "Quel élément de porte ou de fenêtre devez-vous remplacer ?", "Choisissez la pièce à changer ou à installer.", [
      option("poignee", "Poignée ou béquille", ["poignée", "béquille"], { Type: ["Poignée de porte"] }),
      option("fermeture", "Fermeture de porte", ["fermeture", "serrure"], { Type: ["Fermeture"] }),
      option("judas", "Judas ou œilleton", ["judas"]),
      option("charniere", "Charnière ou paumelle", ["charnière", "paumelle"]),
      option("joint", "Joint ou seuil de porte", ["joint", "seuil"]),
      option("fenetre", "Fenêtre, baie ou volet", ["fenêtre", "baie", "volet"]),
      unknownOption(),
    ]),
    question("finition", "Quelle finition vous plaît ?", "La finition doit s’accorder avec la porte et la quincaillerie existante.", [
      option("inox", "Inox brossé", ["inox"], { Finition: ["Inox"] }),
      option("noir", "Noir mat", ["noir"], { Finition: ["Noir"] }),
      option("blanc", "Blanc", ["blanc"], { Finition: ["Blanc"] }),
      option("laiton", "Laiton doré", ["laiton"], { Finition: ["Laiton"] }),
      unknownOption(),
    ]),
  ],
  serrures: [
    question("usage", "Sur quel type de fermeture allez-vous intervenir ?", "Une porte, un portail ou un cadenas ne se sécurisent pas de la même façon.", [
      option("entree", "Porte d’entrée", ["entrée", "porte"], { Type: ["Serrure", "Verrou"] }),
      option("interieur", "Porte intérieure", ["intérieur"], { Type: ["Serrure"] }),
      option("portail", "Portail ou grille", ["portail", "grille"], { Type: ["Portail"] }),
      option("cadenas", "Cadenas ou antivol", ["cadenas", "antivol"], { Type: ["Cadenas", "Cadenas connecté"] }),
      unknownOption(),
    ]),
    question("type", "Quel type de serrure recherchez-vous ?", "La pose dépend du type de serrure choisie.", [
      option("encastree", "Serrure encastrée", ["encastr", "serrure de porte"], { Type: ["Serrure"] }),
      option("verrou", "Verrou de sûreté", ["verrou"], { Type: ["Verrou"] }),
      option("cadenas", "Cadenas", ["cadenas"], { Type: ["Cadenas", "Cadenas connecté"] }),
      option("specifique", "Serrure spécifique", ["spécifique"], { Type: ["Serrure spécifique"] }),
      unknownOption(),
    ]),
    question("securite", "Quel niveau de protection souhaitez-vous ?", "Un cadenas haute sécurité résiste à l’effraction et au sciage.", [
      option("standard", "Protection standard", ["standard", "niveau 1"], { Sécurité: ["Niveau 1"] }),
      option("renforce", "Protection renforcée", ["renforc", "niveau 3"], { Sécurité: ["Niveau 3"] }),
      option("haute", "Haute sécurité", ["haute sécurité", "sécurité", "niveau 4"], { Sécurité: ["Niveau 4"] }),
      unknownOption(),
    ]),
    question("volume", "Combien d’exemplaires faut-il ?", "Les lots permettent d’équiper plusieurs accès d’un coup.", [
      option("unite", "Un seul exemplaire", ["cadenas"]),
      option("lot", "Lot de plusieurs", ["lot"]),
      unknownOption(),
    ]),
  ],
  cylindres: [
    question("forme", "Quelle forme de cylindre vous faut-il ?", "La forme doit correspondre à la serrure déjà posée.", [
      option("europeen", "Cylindre européen (profil)", ["européen", "profil"], { Forme: ["Double entrée"] }),
      option("bouton", "Cylindre à bouton", ["bouton"], { Forme: ["Bouton"] }),
      option("double", "Double entrée de clé", ["double entrée", "double"], { Forme: ["Double entrée"] }),
      unknownOption(),
    ]),
    question("securite", "Quel niveau de sécurité attendez-vous ?", "Le niveau 3 résiste au crochetage et à l’arrachement.", [
      option("niveau1", "Niveau 1 : remplacement simple", ["niveau 1"], { Sécurité: ["Niveau 1"] }),
      option("niveau3", "Niveau 3 : protection renforcée", ["niveau 3", "renforc"], { Sécurité: ["Niveau 3"] }),
      option("niveau4", "Niveau 4 : haute sécurité", ["niveau 4", "haute sécurité"], { Sécurité: ["Niveau 4"] }),
      unknownOption(),
    ]),
    question("finition", "Quelle finition pour le cylindre ?", "La finition doit rester discrète sur la porte.", [
      option("laiton", "Laiton", ["laiton"], { Finition: ["Laiton"] }),
      option("nickele", "Nickelé", ["nickel"], { Finition: ["Nickelé"] }),
      option("noir", "Noir", ["noir"], { Finition: ["Noir"] }),
      unknownOption(),
    ]),
    question("connecte", "Voulez-vous une ouverture sans clé ?", "Les cylindres connectés acceptent empreinte ou commande Bluetooth.", [
      option("connecte", "Oui, ouverture connectée", ["connect", "bluetooth", "empreinte"], { Sécurité: ["Niveau 4"] }),
      option("standard", "Non, clé classique", ["clé"]),
      unknownOption(),
    ]),
  ],
  "controle-acces": [
    question("batiment", "Pour quel type de lieu cherchez-vous une solution ?", "Une maison, un immeuble et un local professionnel n’ont pas les mêmes besoins.", [
      option("maison", "Maison individuelle", ["maison", "individuelle"]),
      option("immeuble", "Immeuble ou copropriété", ["immeuble", "collectif", "interphone", "visiophone"]),
      option("professionnel", "Local professionnel", ["professionnel", "entreprise", "clavier", "badge"]),
      option("portail", "Portail ou accès extérieur", ["portail", "extérieur"]),
      unknownOption(),
    ]),
    question("solution", "Quelle solution d’accès vous conviendrait ?", "Clavier, badge, interphone ou serrure connectée.", [
      option("clavier", "Clavier à code ou badge", ["clavier", "badge"], { Type: ["Clavier", "Badge"] }),
      option("interphone", "Interphone ou visiophone", ["interphone", "visiophone"]),
      option("connectee", "Serrure connectée", ["connectée", "ouvre-porte"], { Type: ["Serrure connectée"] }),
      option("alarme", "Alarme ou télécommande", ["alarme", "télécommande"]),
      unknownOption(),
    ]),
    question("connectivite", "La solution doit-elle être connectée ?", "Le Bluetooth ou le Wi-Fi permet de gérer les accès depuis un smartphone.", [
      option("connecte", "Oui, connectée", ["connect", "bluetooth", "wifi"], { Connectivité: ["Bluetooth", "Wi-Fi"] }),
      option("simple", "Non, autonome", ["autonome"]),
      unknownOption(),
    ]),
  ],
  portails: [
    question("type", "Quel type de portail équipe votre entrée ?", "Un portail coulissant et un portail battant n’utilisent pas les mêmes ferrures.", [
      option("coulissant", "Portail coulissant", ["coulissant", "guide", "ferrure"]),
      option("battant", "Portail battant", ["battant", "charnière", "verrou"]),
      option("garage", "Porte de garage", ["garage", "portillon"]),
      option("cloture", "Clôture ou portillon", ["clôture", "portillon"]),
      unknownOption(),
    ]),
    question("besoin", "Quel élément de portail cherchez-vous ?", "Serrure, poignée, guidage ou motorisation.", [
      option("serrure", "Serrure ou verrou de portail", ["serrure", "verrou"]),
      option("poignee", "Poignée ou tirant", ["poignée", "tirant"]),
      option("guidage", "Guide, butée ou ferrure de coulissant", ["guide", "butée", "coulissant"]),
      option("motorisation", "Motorisation et accessoires", ["motorisation", "moteur"]),
      unknownOption(),
    ]),
  ],
  coffres: [
    question("contenu", "Que souhaitez-vous protéger ou ranger ?", "Un coffre-fort protège les valeurs, une armoire range les clés.", [
      option("valeurs", "Objets de valeur et documents", ["coffre-fort", "valeurs", "documents"]),
      option("cles", "Clés et badges", ["boîte à clés", "clé", "armoire à clés"]),
      unknownOption(),
    ]),
    question("capacite", "Quel volume vous faut-il ?", "La capacité se mesure en litres pour un coffre-fort.", [
      option("petit", "Moins de 20 L", ["15 l", "10 l"], { Capacité: ["10 L", "15 L"] }),
      option("moyen", "De 20 à 50 L", ["25 l", "30 l"], { Capacité: ["25 L", "30 L"] }),
      option("grand", "Plus de 50 L", ["50 l", "80 l"], { Capacité: ["50 L", "80 L"] }),
      unknownOption(),
    ]),
    question("verrouillage", "Quel mode de verrouillage préférez-vous ?", "Code, clé ou empreinte.", [
      option("code", "Verrouillage à code", ["code"], { Verrouillage: ["Code"] }),
      option("cle", "Verrouillage à clé", ["clé"], { Verrouillage: ["Clé"] }),
      option("biometrie", "Empreinte ou biométrie", ["empreinte", "biométrie"], { Verrouillage: ["Biométrie"] }),
      unknownOption(),
    ]),
  ],
  "boites-lettres": [
    question("usage", "Pour quel usage cherchez-vous une boîte aux lettres ?", "Individuelle pour une maison, collective pour un immeuble.", [
      option("individuelle", "Maison individuelle", ["individuelle", "maison"]),
      option("collective", "Immeuble ou copropriété", ["collective", "immeuble"]),
      option("accessoire", "Accessoire ou remplacement", ["accessoire", "serrure"]),
      unknownOption(),
    ]),
    question("couleur", "Quelle couleur ou matière préférez-vous ?", "La boîte aux lettres doit rester conforme au format normalisé.", [
      option("anthracite", "Anthracite", ["anthracite"], { Couleur: ["Anthracite"] }),
      option("inox", "Inox", ["inox"], { Couleur: ["Inox"] }),
      option("blanc", "Blanc", ["blanc"], { Couleur: ["Blanc"] }),
      unknownOption(),
    ]),
  ],
  agencement: [
    question("support", "Sur quel support allez-vous fixer ou monter ?", "Le matériau conditionne le type de fixation.", [
      option("bois", "Bois ou panneau", ["bois", "panneau"]),
      option("metal", "Métal", ["métal", "acier"]),
      option("maconnerie", "Maçonnerie ou béton", ["béton", "maçonnerie"]),
      unknownOption(),
    ]),
    question("element", "Quel élément d’agencement vous faut-il ?", "Choisissez la pièce à installer ou à remplacer.", [
      option("fixation", "Fixation", ["fixation", "visserie"], { Type: ["Visserie"] }),
      option("charniere", "Charnière, poignée ou serrure de meuble", ["charnière", "poignée", "serrure"]),
      option("coulisse", "Coulisse ou support", ["coulisse", "support"]),
      option("roulette", "Roulette, pied ou rangement", ["roulette", "pied", "rangement"]),
      unknownOption(),
    ]),
  ],
};
