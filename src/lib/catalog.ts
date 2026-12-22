export interface StoreProduct {
  id: number;
  category: string;
  name: string;
  price?: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  tag?: string;
  attributes?: Record<string, string>;
  description: string;
  features: string[];
}

export const CATEGORIES = [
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

export const PRODUCTS: StoreProduct[] = [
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
];

export const INFORMATION_PAGES: Record<string, { title: string; paragraphs: string[] }> = {
  conseils: {
    title: "Conseils et guides",
    paragraphs: [
      "Pour mesurer un cylindre, retirez la vis de fixation et mesurez depuis son centre jusqu’à chaque extrémité. A correspond au côté extérieur, B au côté intérieur.",
      "Choisissez le niveau de sécurité en fonction de votre porte et de vos besoins. Un cylindre renforcé ne remplace pas une porte correctement sécurisée.",
      "Des cylindres s’entrouvrants permettent d’ouvrir plusieurs portes avec la même clé. Un organigramme définit les accès pour un bâtiment ou une entreprise.",
    ],
  },
  services: {
    title: "Services",
    paragraphs: [
      "Retrouvez les catégories, les informations de disponibilité et les caractéristiques des produits dans le catalogue.",
      "Les tarifs, délais de livraison et points de retrait seront précisés lorsque les informations logistiques seront disponibles.",
    ],
  },
  contact: {
    title: "Nous contacter",
    paragraphs: ["Les coordonnées téléphoniques, l’adresse e-mail et les horaires seront publiés ici dès leur confirmation."],
  },
  "suivi-commande": {
    title: "Suivi de commande",
    paragraphs: ["Le suivi de commande nécessite la connexion au système de gestion des commandes, qui n’est pas encore configuré."],
  },
  "livraison-retrait": {
    title: "Livraison et retrait",
    paragraphs: ["Les transporteurs, tarifs, délais et points de retrait seront indiqués dès qu’ils auront été confirmés."],
  },
  "retours-garanties": {
    title: "Retours et garanties",
    paragraphs: ["Les modalités de retour et de garantie sont à confirmer. Les articles fabriqués ou configurés sur mesure peuvent être soumis à des conditions particulières."],
  },
  "conditions-generales-vente": {
    title: "Conditions générales de vente",
    paragraphs: ["Les conditions générales de vente doivent être validées et publiées par l’éditeur avant toute commande."],
  },
  "mentions-legales": {
    title: "Mentions légales",
    paragraphs: ["DispoceJour.fr est un site du groupe Revert. Les informations légales complètes de l’éditeur seront ajoutées après validation."],
  },
  confidentialite: {
    title: "Politique de confidentialité",
    paragraphs: ["Cette politique devra détailler les données traitées, leur durée de conservation, les destinataires et les moyens d’exercer vos droits."],
  },
  cookies: {
    title: "Gestion des cookies",
    paragraphs: ["Ce prototype utilise le stockage local du navigateur pour mémoriser les favoris et le panier. Aucun achat n’est transmis à un serveur."],
  },
};
