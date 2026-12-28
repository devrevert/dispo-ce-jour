export interface StoreProduct {
  id: number;
  category: string;
  subcategory?: string;
  name: string;
  price?: number;
  oldPrice?: number;
  rating?: number;
  reviews?: number;
  badge?: string;
  tag?: string;
  attributes?: Record<string, string>;
  description: string;
  features: string[];
  imageUrl?: string;
  imageAlt?: string;
  reference?: string;
  availability?: "in_stock" | "on_order";
  maxOrderQuantity?: number | null;
  isPopular?: boolean;
  isNew?: boolean;
  isClearance?: boolean;
  isGoodDeal?: boolean;
}

const V1_CATEGORIES = [
  { slug: "electricite", name: "Électricité", children: ["eclairage", "appareillage", "mesure", "cables", "conduits", "consommable"] },
  { slug: "quincaillerie-serrurerie", name: "Quincaillerie - Serrurerie", children: ["portes-fenetres", "serrures", "cylindres", "controle-acces", "portails", "coffres", "boites-lettres", "agencement"] },
  { slug: "eclairage", name: "Éclairage", children: [] },
  { slug: "appareillage", name: "Appareillage et tableaux électriques", children: [] },
  { slug: "mesure", name: "Mesure et détection", children: [] },
  { slug: "cables", name: "Câbles, rallonges et multiprises", children: [] },
  { slug: "conduits", name: "Conduits et cheminement", children: [] },
  { slug: "consommable", name: "Consommable", children: [] },
  { slug: "portes-fenetres", name: "Équipements de portes et fenêtres", children: [] },
  { slug: "serrures", name: "Serrures et verrous", children: [] },
  { slug: "cylindres", name: "Cylindres", children: [] },
  { slug: "controle-acces", name: "Contrôles d’accès et protection", children: [] },
  { slug: "portails", name: "Portails, garage et ferrures", children: [] },
  { slug: "coffres", name: "Coffres et armoires à clés", children: [] },
  { slug: "boites-lettres", name: "Boîtes aux lettres", children: [] },
  { slug: "agencement", name: "Agencement et ameublement", children: [] },
] as const;

export const CATEGORIES = [
  ...V1_CATEGORIES
    .filter((category) => category.slug !== "consommable")
    .map((category) => category.slug === "electricite"
      ? { ...category, children: category.children.filter((slug) => slug !== "consommable") }
      : category.slug === "quincaillerie-serrurerie"
        ? { ...category, name: "Serrurerie" }
        : category),
  {
    slug: "visserie-consommables",
    name: "Visserie & Consommables",
    children: ["visserie-fixations", "adhesifs-isolants", "piles-batteries", "protection-epi", "raccordement", "rubans-attaches", "consommables"],
  },
  { slug: "visserie-fixations", name: "Visserie et fixations", children: [] },
  { slug: "adhesifs-isolants", name: "Adhésifs isolants", children: [] },
  { slug: "piles-batteries", name: "Piles et batteries", children: [] },
  { slug: "protection-epi", name: "Protection EPI", children: [] },
  { slug: "raccordement", name: "Raccordement", children: [] },
  { slug: "rubans-attaches", name: "Rubans et attaches", children: [] },
  { slug: "consommables", name: "Consommables", children: [] },
] as const;

export function getCatalogCategoryPath(categorySlug: string, subcategorySlug?: string) {
  const parent = CATEGORIES.find((category) => category.children.some((child) => child === categorySlug));
  const base = parent?.slug === "visserie-consommables"
    ? `/catalogue/${parent.slug}/${categorySlug}`
    : `/catalogue/${categorySlug}`;
  return subcategorySlug ? `${base}/${subcategorySlug}` : base;
}

export interface StoreSubcategory {
  slug: string;
  name: string;
}

export const CATEGORY_SUBCATEGORIES: Record<string, StoreSubcategory[]> = {
  eclairage: [
    { slug: "ampoules", name: "Ampoules" },
    { slug: "eclairage-portatif", name: "Éclairage portatif" },
    { slug: "luminaire", name: "Luminaire" },
    { slug: "eclairage-exterieur", name: "Éclairage extérieur" },
    { slug: "eclairage-de-securite", name: "Éclairage de sécurité" },
    { slug: "detecteurs-de-mouvement", name: "Détecteurs de mouvement" },
    { slug: "rubans-et-profiles-led", name: "Rubans et profilés LED" },
    { slug: "drivers-et-alimentations-led", name: "Drivers et alimentations LED" },
    { slug: "pieces-detachees-d-eclairage", name: "Pièces détachées d'éclairage" },
  ],
  appareillage: [
    { slug: "appareillage-modulaire", name: "Appareillage modulaire" },
    { slug: "appareillage-mural", name: "Appareillage mural" },
    { slug: "tableaux-et-coffrets", name: "Tableaux et coffrets" },
  ],
  mesure: [
    { slug: "mesure-electrique", name: "Mesure électrique" },
    { slug: "detection", name: "Détection" },
    { slug: "mesure-de-distance-et-niveau", name: "Mesure de distance et niveau" },
  ],
  cables: [
    { slug: "cables-et-fils", name: "Câbles et fils" },
    { slug: "rallonges-et-enrouleurs", name: "Rallonges et enrouleurs" },
    { slug: "multiprises", name: "Multiprises" },
    { slug: "accessoires-de-cablage", name: "Accessoires de câblage" },
  ],
  conduits: [
    { slug: "gaines", name: "Gaines" },
    { slug: "goulottes-et-moulures", name: "Goulottes et moulures" },
    { slug: "tubes-et-fixations", name: "Tubes et fixations" },
    { slug: "chemins-de-cables-et-supports", name: "Chemins de câbles et supports" },
  ],
  consommable: [
    { slug: "piles-et-batteries", name: "Piles et batteries" },
    { slug: "raccordement", name: "Raccordement" },
    { slug: "rubans-et-attaches", name: "Rubans et attaches" },
    { slug: "adhesifs-et-isolants", name: "Adhésifs et isolants" },
    { slug: "visserie-et-petites-fixations", name: "Visserie et petites fixations" },
    { slug: "protection-et-epi", name: "Protection et EPI" },
  ],
  "portes-fenetres": [
    { slug: "poignees-et-bequilles", name: "Poignées et béquilles" },
    { slug: "protection-de-porte", name: "Protection de porte" },
    { slug: "judas", name: "Judas" },
    { slug: "fermeture", name: "Fermeture" },
    { slug: "fenetre-baies-et-volets", name: "Fenêtre, baies et volets" },
    { slug: "charnieres-et-paumelles", name: "Charnières et paumelles" },
    { slug: "joints-et-seuils", name: "Joints et seuils" },
    { slug: "numero-et-plaques", name: "Numéro et plaques" },
  ],
  serrures: [
    { slug: "serrures-de-porte", name: "Serrures de porte" },
    { slug: "verrous", name: "Verrous" },
    { slug: "serrures-specifiques", name: "Serrures spécifiques" },
    { slug: "gaches-et-accessoires", name: "Gâches et accessoires" },
    { slug: "cadenas-et-antivols", name: "Cadenas et antivols" },
  ],
  cylindres: [
    { slug: "cylindres-europeens", name: "Cylindres européens" },
    { slug: "cylindres-a-bouton", name: "Cylindres à bouton" },
    { slug: "cylindres-de-securite", name: "Cylindres de sécurité" },
    { slug: "cylindres-profiles-et-speciaux", name: "Cylindres profilés et spéciaux" },
    { slug: "cles-et-accessoires", name: "Clés et accessoires" },
  ],
  "controle-acces": [
    { slug: "clavier-badges-et-biometrie", name: "Clavier, badges et biométrie" },
    { slug: "interphones-et-visiophones", name: "Interphones et visiophones" },
    { slug: "serrures-connectees-et-ouvre-portes", name: "Serrures connectées et ouvre-portes" },
    { slug: "alarmes-et-telecommandes", name: "Alarmes et télécommandes" },
  ],
  portails: [
    { slug: "serrures-et-verrous-de-portail", name: "Serrures et verrous de portail" },
    { slug: "coulissant-ferrures-guides-et-butees", name: "Coulissant, ferrures, guides et butées" },
    { slug: "poignees-et-tirants", name: "Poignées et tirants" },
    { slug: "motorisation-et-accessoires", name: "Motorisation et accessoires" },
    { slug: "garage-portillons-et-clotures", name: "Garage, portillons et clôtures" },
  ],
  coffres: [
    { slug: "coffres-forts", name: "Coffres-forts" },
    { slug: "boites-a-cles", name: "Boîtes à clés" },
    { slug: "armoires-a-cles-et-accessoires", name: "Armoires à clés et accessoires" },
  ],
  "boites-lettres": [
    { slug: "individuelles", name: "Individuelles" },
    { slug: "collectives", name: "Collectives" },
    { slug: "accessoires", name: "Accessoires" },
  ],
  agencement: [
    { slug: "fixations", name: "Fixations" },
    { slug: "charnieres-poignees-et-serrures-de-meuble", name: "Charnières, poignées et serrures de meuble" },
    { slug: "coulisses-et-supports", name: "Coulisses et supports" },
    { slug: "roulettes-pieds-et-rangement", name: "Roulettes, pieds et rangement" },
  ],
};

const PRODUCT_SUBCATEGORY_BY_ID: Record<number, string> = {
  1: "cadenas-et-antivols",
  2: "cylindres-de-securite",
  3: "cylindres-europeens",
  4: "cylindres-a-bouton",
  5: "ampoules",
  6: "ampoules",
  7: "ampoules",
  8: "ampoules",
  9: "appareillage-modulaire",
  10: "tableaux-et-coffrets",
  11: "poignees-et-bequilles",
  12: "individuelles",
  13: "rallonges-et-enrouleurs",
  14: "mesure-electrique",
  15: "coffres-forts",
  16: "rallonges-et-enrouleurs",
  17: "gaines",
  18: "fixations",
  19: "serrures-connectees-et-ouvre-portes",
  20: "cadenas-et-antivols",
  21: "accessoires-de-cablage",
  22: "poignees-et-bequilles",
  23: "detection",
  24: "cadenas-et-antivols",
  25: "rallonges-et-enrouleurs",
  26: "rallonges-et-enrouleurs",
  114: "cylindres-europeens",
};

const productCatalog: StoreProduct[] = [
  { id: 1, category: "serrures", name: "Cadenas haute sécurité à anse protégée 80 mm", price: 130.9, rating: 4.8, reviews: 204, badge: "10 ans", attributes: { Type: "Cadenas", Marque: "Abus" }, description: "Un cadenas robuste conçu pour protéger vos équipements et accès extérieurs.", features: ["Anse protégée", "Format 80 mm", "Garantie fabricant 10 ans"] },
  { id: 2, category: "cylindres", name: "Barillet renforcé magnétique double entrée", price: 182, rating: 4.7, reviews: 126, badge: "10 ans", tag: "Populaire", attributes: { Forme: "Double entrée", Sécurité: "Niveau 3", Finition: "Nickelé" }, description: "Un cylindre de sécurité à double entrée pour remplacer votre fermeture existante.", features: ["Double entrée", "Finition nickelée", "Garantie fabricant 10 ans"] },
  { id: 3, category: "cylindres", name: "Barillet 30x30 avec 3 clés", price: 14.9, oldPrice: 29.9, rating: 4.4, reviews: 71, attributes: { Forme: "Double entrée", Sécurité: "Niveau 1", Finition: "Laiton" }, description: "Un cylindre européen standard livré avec trois clés.", features: ["Dimensions 30 x 30 mm", "Double entrée", "3 clés incluses"] },
  { id: 4, category: "cylindres", name: "Barillet connecté à empreinte", price: 149, rating: 4.6, reviews: 12, badge: "10 ans", tag: "Nouveauté", attributes: { Forme: "Double entrée", Sécurité: "Niveau 4", Finition: "Noir" }, description: "Un cylindre connecté pensé pour contrôler l’accès à votre porte.", features: ["Déverrouillage connecté", "Finition noire", "Garantie fabricant 10 ans"] },
  { id: 114, category: "cylindres", name: "Lot de 5 barillets 30x30", price: 49, rating: 4.5, reviews: 38, attributes: { Forme: "Double entrée", Sécurité: "Niveau 1", Finition: "Laiton" }, description: "Un lot de cinq cylindres européens 30 x 30 mm, livré avec trois clés par cylindre.", features: ["Lot de 5", "Dimensions 30 x 30 mm", "Double entrée"] },
  { id: 5, category: "eclairage", name: "Ampoule LED connectée E27 6,8 W", price: 24.9, rating: 4.5, reviews: 138, badge: "A++", attributes: { Culot: "E27", Technologie: "LED", Forme: "Poire", Dimmable: "Oui", Connectivité: "Oui" }, description: "Une ampoule connectée basse consommation pour culot E27.", features: ["Culot E27", "Technologie LED", "Poire"] },
  { id: 6, category: "eclairage", name: "Pack de 4 ampoules LED E27", price: 9.9, oldPrice: 14.9, rating: 4.5, reviews: 210, badge: "A++", attributes: { Culot: "E27", Technologie: "LED", Forme: "Standard", Dimmable: "Non", Connectivité: "Non" }, description: "Un lot de quatre ampoules LED pour équiper votre logement.", features: ["Lot de 4", "Culot E27", "Technologie LED"] },
  { id: 7, category: "eclairage", name: "Lot de 10 ampoules LED GLS E27", price: 14.9, oldPrice: 29.9, rating: 4.6, reviews: 175, badge: "A++", attributes: { Culot: "E27", Technologie: "LED", Forme: "Standard", Dimmable: "Non", Connectivité: "Non" }, description: "Un lot économique de dix ampoules LED GLS.", features: ["Lot de 10", "Culot E27", "Technologie LED"] },
  { id: 8, category: "eclairage", name: "Ampoule à filament ambrée E27", price: 6.9, rating: 4.4, reviews: 31, badge: "A++", attributes: { Culot: "E27", Technologie: "Filament", Forme: "Poire", Dimmable: "Oui", Connectivité: "Non" }, description: "Une ampoule décorative à filament ambré et culot E27.", features: ["Culot E27", "Finition ambrée", "Intensité variable"] },
  { id: 9, category: "appareillage", name: "Disjoncteur différentiel 40 A type A", price: 39.9, rating: 4.6, reviews: 87, attributes: { Type: "Différentiel", Calibre: "40 A" }, description: "Un appareil de protection à intégrer à votre tableau électrique.", features: ["40 A", "Type A", "Protection différentielle"] },
  { id: 10, category: "appareillage", name: "Tableau électrique 3 rangées 39 modules", price: 129, rating: 4.7, reviews: 15, attributes: { Type: "Tableau", Modules: "39" }, description: "Un tableau électrique trois rangées destiné à organiser vos protections modulaires.", features: ["3 rangées", "39 modules", "Pose en intérieur"] },
  { id: 11, category: "portes-fenetres", name: "Poignée de porte inox sur plaque", price: 29.9, rating: 4.4, reviews: 152, attributes: { Type: "Poignée de porte", Finition: "Inox" }, description: "Une poignée de porte sur plaque, avec une finition inox.", features: ["Finition inox", "Montage sur plaque"] },
  { id: 12, category: "boites-lettres", name: "Boîte aux lettres normalisée anthracite", price: 59.9, rating: 4.6, reviews: 98, attributes: { Type: "Boîte aux lettres normalisée", Couleur: "Anthracite" }, description: "Une boîte aux lettres normalisée en finition anthracite.", features: ["Format normalisé", "Finition anthracite"] },
  { id: 13, category: "cables", name: "Rallonge électrique 25 m 3G1,5", price: 34.9, rating: 4.7, reviews: 311, attributes: { Type: "Rallonge", Longueur: "25 m", Section: "3G1,5" }, description: "Une rallonge électrique de 25 mètres pour vos travaux et équipements.", features: ["Longueur 25 m", "Câble 3G1,5"] },
  { id: 14, category: "mesure", name: "Détecteur de tension sans contact", price: 19.9, rating: 4.5, reviews: 175, attributes: { Type: "Détecteur", Mesure: "Tension" }, description: "Un détecteur portatif pour repérer la présence de tension sans contact.", features: ["Détection sans contact", "Format compact"] },
  { id: 15, category: "coffres", name: "Coffre-fort à code 25 L", price: 89, oldPrice: 149, rating: 4.6, reviews: 33, attributes: { Type: "Coffre-fort", Verrouillage: "Code", Capacité: "25 L" }, description: "Un coffre-fort à code d’une capacité de 25 litres.", features: ["Capacité 25 L", "Verrouillage à code"] },
  { id: 16, category: "cables", name: "Enrouleur de chantier 25 m", price: 49.9, oldPrice: 89.9, rating: 4.5, reviews: 41, attributes: { Type: "Enrouleur", Longueur: "25 m" }, description: "Un enrouleur de câble de 25 mètres adapté aux chantiers.", features: ["Longueur 25 m", "Enrouleur transportable"] },
  { id: 17, category: "conduits", name: "Gaine ICTA Ø20, couronne de 100 m", price: 24.9, oldPrice: 39.9, rating: 4.5, reviews: 36, attributes: { Type: "Gaine ICTA", Diamètre: "20 mm", Longueur: "100 m" }, description: "Une couronne de gaine ICTA pour le cheminement de câbles.", features: ["Diamètre 20 mm", "Longueur 100 m"] },
  { id: 18, category: "agencement", name: "Kit de visserie, 300 pièces", price: 12.9, rating: 4.4, reviews: 129, attributes: { Type: "Visserie", Quantité: "300 pièces" }, description: "Un assortiment de visserie pour vos travaux d’agencement et de bricolage.", features: ["300 pièces", "Assortiment multi-usages"] },
  { id: 19, category: "controle-acces", name: "Cadenas à code Bluetooth", price: 49.9, rating: 4.5, reviews: 28, attributes: { Type: "Cadenas connecté", Connectivité: "Bluetooth" }, description: "Un cadenas connecté à code pour gérer vos accès sans clé classique.", features: ["Ouverture connectée", "Code d’accès"] },
  { id: 20, category: "serrures", name: "Lot de 4 cadenas haute sécurité", price: 39.9, oldPrice: 79.9, rating: 4.7, reviews: 64, badge: "10 ans", attributes: { Type: "Cadenas" }, description: "Un lot de quatre cadenas proposé à titre de démonstration.", features: ["Lot de 4", "Anse protégée"] },
  { id: 21, category: "cables", name: "Prise étanche IP44, lot de 6", price: 12.9, oldPrice: 24.9, rating: 4.3, reviews: 58, attributes: { Type: "Prise étanche", Protection: "IP44" }, description: "Un lot de prises étanches présenté à titre de démonstration.", features: ["Lot de 6", "Protection IP44"] },
  { id: 22, category: "portes-fenetres", name: "Poignées de porte noires, lot de 5 paires", price: 10, rating: 4.8, reviews: 19, attributes: { Type: "Poignée de porte", Finition: "Noir" }, description: "Un lot de poignées de porte noires présenté à titre de démonstration.", features: ["Lot de 5 paires", "Finition noire"] },
  { id: 23, category: "mesure", name: "Détecteur de tension à écran LCD", price: 29.9, rating: 4.5, reviews: 23, attributes: { Type: "Détecteur", Affichage: "Écran LCD" }, description: "Un détecteur de tension avec écran LCD présenté à titre de démonstration.", features: ["Affichage LCD", "Détection de tension"] },
  { id: 24, category: "serrures", name: "Cadenas laiton 50 mm", price: 12.9, oldPrice: 16.9, rating: 4.4, reviews: 167, attributes: { Type: "Cadenas", Matière: "Laiton" }, description: "Un cadenas en laiton de 50 mm présenté à titre de démonstration.", features: ["Largeur 50 mm", "Corps en laiton"] },
  { id: 25, category: "cables", name: "Rallonge électrique 10 m 3G1,5", price: 14.9, oldPrice: 19.9, rating: 4.7, reviews: 244, attributes: { Type: "Rallonge", Longueur: "10 m", Section: "3G1,5" }, description: "Une rallonge électrique de 10 mètres présentée à titre de démonstration.", features: ["Longueur 10 m", "Câble 3G1,5"] },
  { id: 26, category: "cables", name: "Rallonge électrique 5 m", price: 7.9, rating: 4.5, reviews: 402, attributes: { Type: "Rallonge", Longueur: "5 m" }, description: "Une rallonge électrique de 5 mètres présentée à titre de démonstration.", features: ["Longueur 5 m", "Format compact"] },
];

export const PRODUCTS = productCatalog.map((product): StoreProduct => {
  const subcategory = PRODUCT_SUBCATEGORY_BY_ID[product.id];
  return subcategory ? { ...product, subcategory } : product;
});

export function normalizeCatalogSearch(value: string) {
  return value
    .toLocaleLowerCase("fr-FR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/œ/g, "oe")
    .replace(/’/g, "'");
}

export function matchesCatalogSearch(product: StoreProduct, query: string) {
  const tokens = normalizeCatalogSearch(query)
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => token.length > 3 ? token.replace(/[sx]$/, "") : token);
  if (!tokens.length) return true;

  const category = CATEGORIES.find((item) => item.slug === product.category);
  const parentCategories = CATEGORIES
    .filter((item) => item.children.some((child) => child === product.category))
    .map((item) => item.name);
  const subcategory = CATEGORY_SUBCATEGORIES[product.category]?.find((item) => item.slug === product.subcategory);
  const searchableText = normalizeCatalogSearch([
    product.name,
    product.category,
    category?.name,
    ...parentCategories,
    subcategory?.name,
    product.description,
    ...(product.features ?? []),
    ...Object.values(product.attributes ?? {}),
  ].filter(Boolean).join(" "));

  return tokens.every((token) => searchableText.includes(token));
}

export interface InformationPageSection {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  links?: { label: string; href: string }[];
}

export interface InformationPageContent {
  title: string;
  paragraphs?: string[];
  sections?: InformationPageSection[];
  notice?: string;
}

export const INFORMATION_PAGES: Record<string, InformationPageContent> = {
  conseils: {
    title: "Conseils et guides",
    paragraphs: [
      "Pour mesurer un cylindre, retirez la vis de fixation et mesurez depuis son centre jusqu’à chaque extrémité. A correspond au côté extérieur, B au côté intérieur.",
      "Choisissez le niveau de sécurité en fonction de votre porte et de vos besoins. Un cylindre renforcé ne remplace pas une porte correctement sécurisée.",
      "Des cylindres s’entrouvrants permettent d’ouvrir plusieurs portes avec la même clé. Un organigramme définit les accès pour un bâtiment ou une entreprise.",
    ],
  },
  services: {
    title: "Nos services",
    paragraphs: ["REVERT accompagne les particuliers et les professionnels dans le choix, l’achat et l’utilisation de leurs équipements. Les prestations sont proposées selon les magasins et leur disponibilité."],
    sections: [
      {
        heading: "Conseil et accompagnement",
        paragraphs: ["Les équipes en magasin peuvent vous orienter dans le choix des produits et répondre à vos questions techniques. Pour préparer votre visite, contactez le magasin au préalable."],
      },
      {
        heading: "Prestations en magasin",
        paragraphs: ["Le site de REVERT présente notamment les services suivants. Leur disponibilité, leurs tarifs et leurs conditions sont à confirmer auprès du magasin :"],
        items: [
          "Reproduction de clés (« clés minute »).",
          "Découpe sur mesure de bois et de verre achetés en magasin.",
          "Location de matériel et d’outillage.",
          "Étude d’organigrammes et de plans de clés.",
          "Mise à la teinte de peinture à partir d’un échantillon.",
          "Service après-vente : mise en marche, entretien et réparation selon le matériel.",
        ],
      },
      {
        heading: "Livraison et retrait",
        paragraphs: ["La livraison et le retrait en magasin sont proposés par REVERT. Les zones desservies, délais, frais et modalités dépendent de la commande et du point de vente; ils doivent être confirmés avant tout déplacement ou achat."],
      },
    ],
  },
  contact: {
    title: "Nous contacter",
    paragraphs: ["Pour une question sur un produit, une prestation ou une commande, vous pouvez contacter REVERT avec les coordonnées publiées sur son site."],
    sections: [
      {
        heading: "Coordonnées",
        paragraphs: ["Adresse de contact : ZI La Porte des Loges, rue de la Croix Blanche, 78350 Les Loges-en-Josas."],
        links: [
          { label: "01 39 20 15 15", href: "tel:+33139201515" },
          { label: "info@revert.fr", href: "mailto:info@revert.fr" },
        ],
      },
      {
        heading: "Avant votre visite",
        paragraphs: ["Les horaires et la disponibilité des services ne sont pas renseignés ici. Contactez le magasin pour les vérifier avant de vous déplacer."],
      },
    ],
  },
  "suivi-commande": {
    title: "Suivi de commande",
    paragraphs: ["Le suivi en ligne des commandes n’est pas encore activé. L’espace client affiche les commandes enregistrées pour votre compte lorsqu’elles sont disponibles."],
    sections: [
      {
        heading: "Besoin d’aide ?",
        paragraphs: ["Pour une commande passée directement auprès de REVERT, contactez le magasin avec les informations figurant sur votre justificatif d’achat."],
        links: [{ label: "Contacter REVERT par e-mail", href: "mailto:info@revert.fr" }],
      },
    ],
  },
  "livraison-retrait": {
    title: "Livraison et retrait",
    paragraphs: ["REVERT propose des solutions de livraison et de retrait en magasin. Les modalités précises sont communiquées en fonction du produit, de l’adresse et du point de vente."],
    sections: [
      {
        heading: "Avant de commander",
        paragraphs: ["Les frais, délais, zones desservies, conditions de retrait et disponibilité des produits doivent être confirmés par REVERT. Ils ne sont pas encore configurés dans le parcours de commande en ligne de ce site."],
      },
      {
        heading: "Retrait et livraison",
        paragraphs: ["Pour connaître les options applicables à votre besoin, contactez le magasin avant de vous déplacer ou d’organiser une livraison."],
        links: [{ label: "Nous contacter", href: "mailto:info@revert.fr" }],
      },
    ],
  },
  "retours-garanties": {
    title: "Retours et garanties",
    paragraphs: ["Les modalités dépendent du canal d’achat, du produit et de la situation. Les garanties légales applicables restent celles prévues par la réglementation en vigueur."],
    sections: [
      {
        heading: "Demander un retour ou une prise en charge",
        paragraphs: ["Avant de retourner un article, contactez le magasin ou le service auprès duquel l’achat a été effectué. Munissez-vous de votre justificatif d’achat et décrivez le problème rencontré. Les articles découpés, fabriqués ou configurés sur mesure peuvent relever de règles particulières."],
      },
      {
        heading: "Garanties",
        paragraphs: ["Les garanties applicables et les démarches à suivre sont précisées selon le produit et votre statut d’acheteur. Cette page ne réduit pas les droits dont vous bénéficiez en vertu de la loi."],
      },
    ],
  },
  "conditions-generales-vente": {
    title: "Conditions générales de vente",
    notice: "Information importante : les achats, la validation de commande et le paiement en ligne ne sont pas activés sur cette version du site. Cette page ne constitue pas encore des conditions générales de vente complètes.",
    paragraphs: ["Les achats en ligne ne sont pas activés. Les produits et prix affichés ne peuvent pas être commandés depuis ce site tant que les informations commerciales et les conditions de vente n’ont pas été validées."],
    sections: [
      {
        heading: "Informations sur les produits et les prix",
        paragraphs: ["Les descriptions, visuels, disponibilités et prix devront être vérifiés avant toute vente. Les informations applicables, notamment le caractère TTC ou HT des prix, seront indiquées clairement avant l’activation d’un achat en ligne."],
      },
      {
        heading: "Commande et paiement",
        paragraphs: ["Le parcours actuel ne transmet pas de commande et ne déclenche aucun paiement. Avant l’ouverture des ventes en ligne, REVERT devra publier les modalités de commande, les moyens de paiement, la confirmation de commande et les coordonnées du vendeur."],
      },
      {
        heading: "Livraison, rétractation, retours et garanties",
        paragraphs: ["Les conditions de livraison et de retrait, les modalités d’exercice du droit de rétractation lorsqu’il s’applique, les exceptions prévues par la loi, ainsi que les garanties et la médiation de la consommation devront être précisées dans la version contractuelle des CGV."],
      },
      {
        heading: "Contact",
        paragraphs: ["Pour toute question avant l’activation de la vente en ligne, contactez REVERT."],
        links: [{ label: "info@revert.fr", href: "mailto:info@revert.fr" }],
      },
    ],
  },
  "mentions-legales": {
    title: "Mentions légales",
    notice: "Les identifiants de la société et le nom du responsable de publication doivent être confirmés par REVERT SA avant la mise en ligne définitive.",
    paragraphs: ["Les présentes informations concernent le site DispoceJour.fr. Elles sont établies à partir des coordonnées publiques de REVERT et des indications fournies pour ce projet."],
    sections: [
      {
        heading: "Éditeur du site",
        paragraphs: [
          "Éditeur : REVERT SA, société exploitant le site DispoceJour.fr.",
          "Adresse de contact publiée par REVERT : ZI La Porte des Loges, rue de la Croix Blanche, 78350 Les Loges-en-Josas.",
          "Téléphone : 01 39 20 15 15 · E-mail : info@revert.fr.",
          "Forme exacte, adresse du siège social, capital social, numéro SIREN/SIRET, RCS et numéro de TVA intracommunautaire : à compléter et vérifier.",
        ],
        links: [
          { label: "01 39 20 15 15", href: "tel:+33139201515" },
          { label: "info@revert.fr", href: "mailto:info@revert.fr" },
        ],
      },
      {
        heading: "Publication, développement et hébergement",
        paragraphs: [
          "Responsable de la publication : nom à confirmer par REVERT SA.",
          "Développement : site réalisé par un développeur pour REVERT SA; identité ou coordonnées à ajouter si nécessaire.",
          "Hébergement : assuré en interne par REVERT SA sur son infrastructure, conformément aux informations fournies pour ce projet. Les coordonnées du service responsable de l’hébergement restent à préciser.",
        ],
      },
      {
        heading: "Propriété intellectuelle",
        paragraphs: ["Les éléments propres au site (textes, éléments graphiques, logo et structure) sont protégés par les règles applicables à la propriété intellectuelle. Les marques et contenus de fabricants restent la propriété de leurs titulaires respectifs. Toute réutilisation des éléments du site doit faire l’objet d’une autorisation préalable lorsqu’elle est requise."],
      },
      {
        heading: "Responsabilité et droit applicable",
        paragraphs: ["REVERT s’efforce de maintenir des informations exactes et à jour, sans garantir l’absence d’erreur ou d’interruption. Les informations de disponibilité et de prix doivent être confirmées avant un achat. Le site est soumis au droit français."],
      },
    ],
  },
  confidentialite: {
    title: "Politique de confidentialité",
    notice: "Cette information décrit le fonctionnement actuel du site et doit être validée par REVERT avant toute mise en production.",
    paragraphs: ["REVERT SA est l’éditeur de DispoceJour.fr et le responsable du traitement des données personnelles lié à ce site, sous réserve de confirmation des informations légales de l’éditeur."],
    sections: [
      {
        heading: "Données utilisées par le site aujourd’hui",
        items: [
          "Le panier et les favoris sont conservés dans le stockage local du navigateur, sous les clés dj-cart, dj-cart-count et dj-favorites. Ces informations restent sur l’appareil de l’utilisateur et peuvent être supprimées depuis les réglages du navigateur.",
          "Le terme saisi dans la recherche peut apparaître dans l’adresse de la page afin d’afficher les résultats.",
          "Les comptes clients enregistrent le nom, l’adresse e-mail et un mot de passe haché. Les adresses postales enregistrées sont liées au compte. Les sessions utilisent un cookie strictement nécessaire, protégé contre l’accès JavaScript.",
          "L’espace client peut afficher l’historique des commandes liées au compte ; le paiement et la création de commandes en ligne ne sont pas activés.",
          "Aucun outil de publicité ou de mesure d’audience tiers n’est intégré au code actuel du site.",
        ],
      },
      {
        heading: "Hébergement et journaux techniques",
        paragraphs: ["L’hébergement est prévu sur l’infrastructure interne de REVERT. Selon sa configuration, le serveur peut conserver des journaux techniques (par exemple l’adresse IP, la date et l’heure d’accès, l’adresse demandée et des informations sur le navigateur) pour assurer la sécurité et le fonctionnement du site. Les accès à ces journaux et leur durée de conservation doivent être définis par REVERT."],
      },
      {
        heading: "Destinataires et conservation",
        paragraphs: ["Les données de compte et d’adresse sont traitées par le site et conservées dans sa base PostgreSQL. Les durées de conservation des comptes, adresses, journaux techniques et futures commandes doivent être définies et documentées par REVERT avant l’ouverture publique du site. Les données du panier et des favoris restent dans le navigateur."],
      },
      {
        heading: "Vos droits",
        paragraphs: ["Vous pouvez demander l’accès à vos données personnelles, leur rectification ou leur effacement, ainsi que la limitation du traitement ou vous y opposer dans les conditions prévues par la réglementation. Lorsque le droit à la portabilité s’applique, vous pouvez également le demander. Pour exercer vos droits ou poser une question, écrivez à REVERT; vous pouvez aussi saisir la CNIL."],
        links: [{ label: "Contacter REVERT : info@revert.fr", href: "mailto:info@revert.fr" }],
      },
    ],
  },
  cookies: {
    title: "Gestion des cookies",
    notice: "La politique ci-dessous décrit la version actuelle du site ; elle devra être revue avant l’ajout d’outils de mesure, de publicité ou de services tiers.",
    paragraphs: ["Le site n’utilise pas de cookie de mesure d’audience ou de publicité. Un cookie strictement nécessaire permet de maintenir une session lorsque l’utilisateur se connecte à son compte."],
    sections: [
      {
        heading: "Panier et favoris",
        paragraphs: ["Pour conserver le panier et les favoris entre deux visites, le site utilise le stockage local du navigateur (localStorage), et non un cookie. Les clés utilisées sont dj-cart, dj-cart-count et dj-favorites. Ces données restent dans le navigateur et ne sont pas envoyées au serveur par ces fonctions."],
      },
      {
        heading: "Effacer les données enregistrées",
        paragraphs: ["Vous pouvez supprimer ces informations en effaçant les données du site depuis les réglages de confidentialité de votre navigateur. Cette action effacera également le panier et les favoris enregistrés sur cet appareil."],
      },
      {
        heading: "Évolutions futures",
        paragraphs: ["Si des cookies ou autres traceurs non nécessaires sont ajoutés, cette page sera mise à jour et un mécanisme de choix sera proposé avant leur activation lorsque la réglementation l’exige."],
      },
    ],
  },
};
