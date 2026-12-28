export interface ArticleSection {
  heading?: string;
  paragraphs?: string[];
  items?: string[];
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  categoryLabel: string;
  categoryHref: string;
  readingMinutes: number;
  publishedAt: string;
  image: string;
  imageAlt: string;
  sections: ArticleSection[];
  relatedLinks: { label: string; href: string }[];
}

const FIRST_ARTICLES: Article[] = [
  {
    slug: "mesurer-un-cylindre",
    title: "Comment mesurer un cylindre de porte ?",
    excerpt: "Repérez les cotes A et B, la vis de fixation et l’entraxe : les trois mesures à relever avant de commander un cylindre.",
    categoryLabel: "Cylindres",
    categoryHref: "/catalogue/cylindres",
    readingMinutes: 4,
    publishedAt: "2026-02-10",
    image: "/images/articles/mesurer-un-cylindre.png",
    imageAlt: "Mètre ruban posé sur un cylindre européen démonté",
    sections: [
      {
        paragraphs: [
          "Un cylindre se remplace à l’identique : deux millimètres d’écart et la porte ne s’ouvre plus correctement. Le repérage prend cinq minutes et évite un aller-retour en magasin.",
          "Prenez d’abord la vis de fixation située sur la tranche de la porte, puis démontez le cylindre en tournant légèrement la clé pour l’extraire.",
        ],
      },
      {
        heading: "Relever les cotes A et B",
        paragraphs: [
          "La cote A correspond au côté extérieur de la porte, la cote B au côté intérieur. Mesurez toujours entre le centre de la vis de fixation et chaque extrémité du cylindre.",
          "Un cylindre 30×30 convient à une porte d’entrée standard. Sur une porte blindée, le côté extérieur est souvent plus court pour rester protégé de l’arrachement : on parle alors de cylindre débordant côté intérieur.",
        ],
      },
      {
        heading: "Vérifier l’entraxe et la forme",
        paragraphs: [
          "L’entraxe est la distance entre le centre du cylindre et le centre de la tige de poignée. Il doit correspondre à celui de la serrure en place.",
          "Un cylindre européen possède un profil en goutte d’eau. Un cylindre à bouton comporte un pêne côté intérieur : vérifiez que la serrure l’accepte.",
        ],
      },
      {
        heading: "Choisir le niveau de sécurité",
        items: [
          "Niveau 1 : remplacement à l’identique, usage courant.",
          "Niveau 3 : protection renforcée contre le crochetage et l’arrachement.",
          "Niveau 4 : haute sécurité, souvent avec carte de propriété.",
        ],
      },
      {
        heading: "Et après la pose ?",
        paragraphs: [
          "Graissez légèrement le mécanisme une fois par an et n’utilisez jamais de dégrippant : il fluidifie la graisse et attire la poussière. Si la clé accroche, contrôlez d’abord l’alignement de la porte.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Configurer mon cylindre", href: "/configurateur-cylindre" },
      { label: "Voir les cylindres", href: "/catalogue/cylindres" },
    ],
  },
  {
    slug: "choisir-ampoule-led",
    title: "Choisir son ampoule LED : culot, puissance et température de couleur",
    excerpt: "Le culot d’abord, la puissance ensuite, la température de couleur pour finir : la méthode simple pour ne pas se tromper d’ampoule.",
    categoryLabel: "Éclairage",
    categoryHref: "/catalogue/eclairage",
    readingMinutes: 5,
    publishedAt: "2026-02-04",
    image: "/images/categories/electricite/famille/eclairage/sous-famille/ampoule.webp",
    imageAlt: "Ampoule LED posée à côté de son culot E27",
    sections: [
      {
        paragraphs: [
          "Trois informations suffisent pour remplacer une ampoule : le culot, la puissance lumineuse et la température de couleur. Le reste — forme, technologie, pilotage — améliore le confort.",
        ],
      },
      {
        heading: "1. Le culot",
        paragraphs: [
          "Le culot est gravé sur la douille ou sur l’ancienne ampoule. E27 désigne le gros culot à vis, E14 le petit culot, GU10 les deux broches à baïonnette. Une ampoule ne se monte pas sur un autre culot, même de quelques millimètres.",
        ],
      },
      {
        heading: "2. Les lumens, pas les watts",
        paragraphs: [
          "Aujourd’hui on mesure la lumière émise en lumens. Une ampoule LED de 6 à 8 W remplace une ampoule halogène de 40 à 50 W.",
        ],
        items: [
          "Chambre ou couloir : 300 à 500 lm.",
          "Salon ou cuisine : 600 à 900 lm.",
          "Atelier ou garage : 1 000 lm et plus.",
        ],
      },
      {
        heading: "3. La température de couleur",
        paragraphs: [
          "Elle s’exprime en kelvins. En dessous de 3 000 K, la lumière est chaude et reposante ; au-delà de 5 000 K, elle est froide et très blanche. Un même luminaire peut changer complètement d’ambiance selon la température choisie.",
        ],
      },
      {
        heading: "Dimmable et connectée",
        paragraphs: [
          "Une ampoule dimmable ne se pilote qu’avec un variateur compatible LED. Pour une ampoule connectée, vérifiez le protocole (Bluetooth, Wi-Fi ou Zigbee) avant l’achat : c’est lui qui détermine l’application utilisée.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Voir la famille Éclairage", href: "/catalogue/eclairage" },
      { label: "Trouver mon ampoule avec le guide", href: "/recherche-guide?category=eclairage" },
    ],
  },
  {
    slug: "disjoncteur-ou-differentiel",
    title: "Disjoncteur ou interrupteur différentiel : qui protège quoi ?",
    excerpt: "Le disjoncteur protège le câble, le différentiel protège les personnes. Deux rôles complémentaires dans un tableau électrique.",
    categoryLabel: "Appareillage",
    categoryHref: "/catalogue/appareillage",
    readingMinutes: 5,
    publishedAt: "2026-01-28",
    image: "/images/categories/electricite/famille/appareillage-tableau-electrique/appareillage-tableau-electrique.webp",
    imageAlt: "Rangée de modules dans un tableau électrique ouvert",
    sections: [
      {
        paragraphs: [
          "Dans un tableau, tous les modules se ressemblent, mais ils ne protegent pas la même chose. Confondre un disjoncteur et un interrupteur différentiel conduit à une installation qui ne protège personne correctement.",
        ],
      },
      {
        heading: "Le disjoncteur magnéto-thermique",
        paragraphs: [
          "Il protège le câble contre les surintensités : court-circuit et surcharge. Son calibre est choisi selon la section du conducteur et la puissance des appareils du circuit.",
          "Un disjoncteur 16 A pour une prise, un 20 A pour une prise de cuisine, un 32 A pour une plaque de cuisson : le calibre se lit sur le module.",
        ],
      },
      {
        heading: "L’interrupteur différentiel",
        paragraphs: [
          "Il compare le courant entrant et sortant d’un groupe de circuits. Au moindre écart — un courant de fuite — il coupe. C’est lui, et non le disjoncteur, qui protège les personnes d’un contact avec une masse.",
        ],
        items: [
          "Type A : recommandé pour les circuits avec électronique (plaques à induction, bornes de recharge).",
          "Type AC : usage général sur les circuits classiques.",
          "30 mA : le seuil de protection des personnes.",
        ],
      },
      {
        heading: "Le bon ordre dans le tableau",
        paragraphs: [
          "L’interrupteur différentiel est placé en tête de rangée, puis les disjoncteurs divisionnaires viennent en aval, un par circuit. Les deux se complètent : sans disjoncteur, un câble surchauffe ; sans différentiel, une fuite devient dangereuse.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Voir la famille Appareillage", href: "/catalogue/appareillage" },
      { label: "Trouver mon module avec le guide", href: "/recherche-guide?category=appareillage" },
    ],
  },
  {
    slug: "section-cable-rallonge",
    title: "Rallonge électrique : quelle section pour quel usage ?",
    excerpt: "3G1,5 ou 3G2,5? La section d’une rallonge se choisit selon la puissance de l’appareil et la longueur du câble.",
    categoryLabel: "Câbles",
    categoryHref: "/catalogue/cables",
    readingMinutes: 4,
    publishedAt: "2026-01-20",
    image: "/images/categories/electricite/famille/cable-rallonge/sous-famille/rallonges-enrouleurs.webp",
    imageAlt: "Enrouleur de câble jaune sur un chantier",
    sections: [
      {
        paragraphs: [
          "Une rallonge trop fine chauffe. Sur une longue distance, la chute de tension fait grimper l’intensité et la gaine peut fondre avant qu’aucun disjoncteur ne réagisse. Deux critères comptent : la section et la longueur.",
        ],
      },
      {
        heading: "La section des conducteurs",
        items: [
          "3G1,5 : jusqu’à 16 A, appareils de bricolage et outillage portable.",
          "3G2,5 : jusqu’à 25 A, groupes, scies sur table, chauffage d’appoint.",
          "3G4 : chantiers lourds et machines d’atelier.",
        ],
      },
      {
        heading: "La longueur et la chute de tension",
        paragraphs: [
          "Au-delà de 25 mètres, la perte de tension devient sensible. Sur une grande longueur, préférez une section supérieure plutôt qu’un câble plus fin. Un enrouleur doit impérativement être déroulé entièrement dès que la puissance demandée est importante.",
        ],
      },
      {
        heading: "Les points de contrôle",
        items: [
          "La prise est-elle adaptée à l’extérieur (protection IP44 minimum)?",
          "La rallonge est-elle déroulée complètement?",
          "Le câble est-il protégé du passage des véhicules?",
          "La terre est-elle présente sur les prises de chantier?",
        ],
      },
    ],
    relatedLinks: [
      { label: "Voir la famille Câbles", href: "/catalogue/cables" },
      { label: "Trouver ma rallonge avec le guide", href: "/recherche-guide?category=cables" },
    ],
  },
];

const OTHER_ARTICLES: Article[] = [
  {
    slug: "choisir-un-cadenas",
    title: "Choisir un cadenas : anse, matière et usage",
    excerpt: "Un cadenas de porte de garage et un cadenas de vélo n’ont rien à voir. Trois critères suffisent pour choisir le bon modèle.",
    categoryLabel: "Serrures et verrous",
    categoryHref: "/catalogue/serrures",
    readingMinutes: 4,
    publishedAt: "2026-01-12",
    image: "/images/categories/serrurerie/famille/verrou-serrure-cadena/sous-famille/cadenas-antivols.webp",
    imageAlt: "Cadenas en laiton et cadenas à anse protégée posés côte à côte",
    sections: [
      {
        paragraphs: [
          "Le cadenas est un concentré de sécurité : un corps, une anse, un mécanisme. Sa résistance dépend surtout de la protection de l’anse, du matériau et de la façon dont il est posé.",
        ],
      },
      {
        heading: "L’anse protégée",
        paragraphs: [
          "Sur un cadenas ordinaire, l’anse est cisaillable à la pince coupe-boulon. Une anse protégée — épaisse et blindée — résiste nettement mieux. C’est le critère le plus rentable quand on compare deux modèles.",
        ],
      },
      {
        heading: "La matière du corps",
        items: [
          "Laiton : bonne tenue à l’extérieur, prix modéré.",
          "Acier trempé : résistance mécanique supérieure, à réserver aux usages exposés.",
          "Cadenas connecté : pratique pour gérer plusieurs accès sans clé, mais l’autonomie et la batterie comptent.",
        ],
      },
      {
        heading: "Adapter le cadenas à son usage",
        paragraphs: [
          "Pour un portail ou un local de stockage, préférez un cadenas large à anse protégée et posez-le de manière à ce que la pince ne puisse pas prendre appui. Pour un coffre ou une armoire, un cadenas plus petit suffit. Un cadenas ne vaut que par le point d’attache : une chaîne fine annule le bénéfice d’un modèle robuste.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Voir les serrures et verrous", href: "/catalogue/serrures" },
      { label: "Trouver un cadenas avec le guide", href: "/recherche-guide?category=serrures" },
    ],
  },
  {
    slug: "fixation-selon-support",
    title: "Visserie : quelle fixation pour quel support ?",
    excerpt: "Bois, métal, béton ou placo : chaque matériau demande une fixation différente. Le mauvais choix, c’est l’étagère qui tombe.",
    categoryLabel: "Visserie et fixations",
    categoryHref: "/catalogue/visserie-consommables/visserie-fixations",
    readingMinutes: 4,
    publishedAt: "2026-01-06",
    image: "/images/categories/visserie-consommables/famille/visserie-fixations/visserie-fixations.webp",
    imageAlt: "Vis, chevilles et boulons triés sur un établi",
    sections: [
      {
        paragraphs: [
          "On ne fixe pas dans du plâtre comme dans du béton. Avant de percer, identifiez le support et le poids à porter : c’est ce qui détermine toute la fixation.",
        ],
      },
      {
        heading: "Bois et panneaux",
        paragraphs: [
          "La vis à bois classique suffit, à condition de pré-percer les panneaux fins pour éviter l’éclatement. Pour un assemblage démontable, préférez une vis à tête mécanique avec écrou.",
        ],
      },
      {
        heading: "Métal",
        paragraphs: [
          "Une vis autoperceuse à tôle évite le perçage préalable sur les profilés fins. Sur un support épais, un foret métal reste plus sûr. À l’extérieur, l’inox ou la galvanisation s’imposent.",
        ],
      },
      {
        heading: "Maçonnerie et béton",
        items: [
          "Cheville à frapper ou à expansion pour le béton plein.",
          "Cheville chimique pour un support creux ou une charge forte (auvent, satellite).",
          "Tige filetée et scellement pour suspendre un élément lourd.",
        ],
      },
      {
        heading: "Placo et plâtre",
        paragraphs: [
          "Une cheville à bascule (Molly) porte plus qu’une cheville à expansion dans une plaque. Dans tous les cas, le poids maximal indiqué sur l’emballage s’applique à un support sain : ne dépassez jamais la charge annoncée.",
        ],
      },
      {
        heading: "Extérieur : penser anticorrosion",
        paragraphs: [
          "Vis, boulons et chevilles exposés à l’humidité doivent être en inox ou galvanisés à chaud. Une fixation rouillée finit toujours par céder, souvent bien avant que l’élément fixé ne bouge.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Voir la visserie et les fixations", href: "/catalogue/visserie-consommables/visserie-fixations" },
      { label: "Trouver ma fixation avec le guide", href: "/recherche-guide?category=visserie-fixations" },
    ],
  },
];

export const ARTICLES: Article[] = [...FIRST_ARTICLES, ...OTHER_ARTICLES];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function isArticleSlug(slug: string): boolean {
  return ARTICLES.some((article) => article.slug === slug);
}

export function formatArticleDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}
