const ELECTRICITE_V1 = [
  { label: "Éclairage", href: "/catalogue/eclairage" },
  { label: "Appareillage et tableaux électriques", href: "/catalogue/appareillage" },
  { label: "Mesure et détection", href: "/catalogue/mesure" },
  { label: "Câbles, rallonges et multiprises", href: "/catalogue/cables" },
  { label: "Conduits et cheminement", href: "/catalogue/conduits" },
  { label: "Consommable", href: "/catalogue/consommable" },
] as const;

export const ELECTRICITE = ELECTRICITE_V1.filter((tile) => tile.href !== "/catalogue/consommable");

export const QUINCAILLERIE = [
  { label: "Équipements de portes et fenêtres", href: "/catalogue/portes-fenetres" },
  { label: "Serrures et verrous", href: "/catalogue/serrures" },
  { label: "Cylindres", href: "/catalogue/cylindres" },
  { label: "Contrôles d’accès et protection", href: "/catalogue/controle-acces" },
  { label: "Portails, garage et ferrures", href: "/catalogue/portails" },
  { label: "Coffres et armoires à clés", href: "/catalogue/coffres" },
  { label: "Boîtes aux lettres", href: "/catalogue/boites-lettres" },
  { label: "Agencement et ameublement", href: "/catalogue/agencement" },
] as const;

export const VISSERIE_CONSOMMABLES = [
  { label: "Visserie et fixations", href: "/catalogue/visserie-consommables/visserie-fixations" },
  { label: "Adhésifs isolants", href: "/catalogue/visserie-consommables/adhesifs-isolants" },
  { label: "Piles et batteries", href: "/catalogue/visserie-consommables/piles-batteries" },
  { label: "Protection EPI", href: "/catalogue/visserie-consommables/protection-epi" },
  { label: "Raccordement", href: "/catalogue/visserie-consommables/raccordement" },
  { label: "Rubans et attaches", href: "/catalogue/visserie-consommables/rubans-attaches" },
] as const;

export const ELECTRICITE_FAMILIES = ELECTRICITE;

export const STORE_CATEGORIES = [
  {
    slug: "electricite",
    label: "Électricité",
    href: "/catalogue/electricite",
    description: "Appareillage, câbles, conduits, éclairage, mesure et détection.",
    image: "/images/categories/electricite/electricite.webp",
  },
  {
    slug: "quincaillerie-serrurerie",
    label: "Serrurerie",
    href: "/catalogue/quincaillerie-serrurerie",
    description: "Cylindres, serrures, contrôle d’accès, portes, fenêtres et portails.",
    image: "/images/categories/serrurerie/serrurerie.webp",
  },
  {
    slug: "visserie-consommables",
    label: "Visserie & Consommables",
    href: "/catalogue/visserie-consommables",
    description: "Fixations, adhésifs, piles, EPI, raccordement, rubans et attaches.",
    image: "/images/categories/visserie-consommables/visserie-consommables.webp",
  },
] as const;

const CATEGORY_IMAGES_DIRECTORY = "/images/categories";
const BANNER_IMAGES_DIRECTORY = "/images/category-banners";

export const CATEGORY_IMAGES: Record<string, string> = {
  electricite: `${CATEGORY_IMAGES_DIRECTORY}/electricite/electricite.webp`,
  eclairage: `${CATEGORY_IMAGES_DIRECTORY}/electricite/famille/eclairage/eclairage.webp`,
  appareillage: `${CATEGORY_IMAGES_DIRECTORY}/electricite/famille/appareillage-tableau-electrique/appareillage-tableau-electrique.webp`,
  mesure: `${CATEGORY_IMAGES_DIRECTORY}/electricite/famille/mesure-detection/mesure-detection.webp`,
  cables: `${CATEGORY_IMAGES_DIRECTORY}/electricite/famille/cable-rallonge/cable-rallonge.webp`,
  conduits: `${CATEGORY_IMAGES_DIRECTORY}/electricite/famille/conduit/conduit.webp`,
  consommable: `${CATEGORY_IMAGES_DIRECTORY}/electricite/famille/consommable/consommable.webp`,
  "visserie-consommables": `${CATEGORY_IMAGES_DIRECTORY}/visserie-consommables/visserie-consommables.webp`,
  consommables: `${CATEGORY_IMAGES_DIRECTORY}/visserie-consommables/visserie-consommables.webp`,
  "visserie-fixations": `${CATEGORY_IMAGES_DIRECTORY}/visserie-consommables/famille/visserie-fixations/visserie-fixations.webp`,
  "adhesifs-isolants": `${CATEGORY_IMAGES_DIRECTORY}/visserie-consommables/famille/adhesifs-isolants/adhesifs-isolants.webp`,
  "piles-batteries": `${CATEGORY_IMAGES_DIRECTORY}/visserie-consommables/famille/piles-batteries/piles-batteries.webp`,
  "protection-epi": `${CATEGORY_IMAGES_DIRECTORY}/visserie-consommables/famille/protection-epi/protection-epi.webp`,
  raccordement: `${CATEGORY_IMAGES_DIRECTORY}/visserie-consommables/famille/raccordement/raccordement.webp`,
  "rubans-attaches": `${CATEGORY_IMAGES_DIRECTORY}/visserie-consommables/famille/rubans-attaches/rubans-attaches.webp`,
  "quincaillerie-serrurerie": `${CATEGORY_IMAGES_DIRECTORY}/serrurerie/serrurerie.webp`,
  "portes-fenetres": `${CATEGORY_IMAGES_DIRECTORY}/serrurerie/famille/equipement-porte-fenetre/equipement-porte-fenetre.webp`,
  serrures: `${CATEGORY_IMAGES_DIRECTORY}/serrurerie/famille/verrou-serrure-cadena/verrou-serrure-cadena.webp`,
  cylindres: `${CATEGORY_IMAGES_DIRECTORY}/serrurerie/famille/cylindre/cylindre.webp`,
  "controle-acces": `${CATEGORY_IMAGES_DIRECTORY}/serrurerie/famille/controle-acces/controle-acces.webp`,
  portails: `${CATEGORY_IMAGES_DIRECTORY}/serrurerie/famille/portail/portail.webp`,
  coffres: `${CATEGORY_IMAGES_DIRECTORY}/serrurerie/famille/coffre-boite-cle/coffre-boite-cle.webp`,
  "boites-lettres": `${CATEGORY_IMAGES_DIRECTORY}/serrurerie/famille/boite-lettre/boite-lettre.webp`,
  agencement: `${CATEGORY_IMAGES_DIRECTORY}/serrurerie/famille/agencement-ameublement/agencement-ameublement.webp`,
};

const CATEGORY_BANNER_IMAGES: Record<string, string> = {
  electricite: `${BANNER_IMAGES_DIRECTORY}/electricite/electricite.webp`,
  eclairage: `${BANNER_IMAGES_DIRECTORY}/electricite/eclairage/eclairage.webp`,
  appareillage: `${BANNER_IMAGES_DIRECTORY}/electricite/appareillage-tableau-electrique/appareillage-tableau-electrique.webp`,
  mesure: `${BANNER_IMAGES_DIRECTORY}/electricite/mesure-detection/mesure-detection.webp`,
  cables: `${BANNER_IMAGES_DIRECTORY}/electricite/cable-rallonge/cable-rallonge.webp`,
  conduits: `${BANNER_IMAGES_DIRECTORY}/electricite/conduit/conduit.webp`,
  consommable: `${BANNER_IMAGES_DIRECTORY}/electricite/consommable/consommable.webp`,
  "visserie-consommables": `${BANNER_IMAGES_DIRECTORY}/visserie-consommables/visserie-consommables.webp`,
  "quincaillerie-serrurerie": `${BANNER_IMAGES_DIRECTORY}/serrurerie/serrurerie.webp`,
  "portes-fenetres": `${BANNER_IMAGES_DIRECTORY}/serrurerie/equipement-porte-fenetre/equipement-porte-fenetre.webp`,
  serrures: `${BANNER_IMAGES_DIRECTORY}/serrurerie/verrou-serrure-cadena/verrou-serrure-cadena.webp`,
  cylindres: `${BANNER_IMAGES_DIRECTORY}/serrurerie/cylindre/cylindre.webp`,
  "controle-acces": `${BANNER_IMAGES_DIRECTORY}/serrurerie/controle-acces/controle-acces.webp`,
  portails: `${BANNER_IMAGES_DIRECTORY}/serrurerie/portail/portail.webp`,
  coffres: `${BANNER_IMAGES_DIRECTORY}/serrurerie/coffre-boite-cle/coffre-boite-cle.webp`,
  "boites-lettres": `${BANNER_IMAGES_DIRECTORY}/serrurerie/boite-lettre/boite-lettre.webp`,
  agencement: `${BANNER_IMAGES_DIRECTORY}/serrurerie/agencement-ameublement/agencement-ameublement.webp`,
};

const SUBCATEGORY_IMAGES: Record<string, Record<string, string>> = {
  eclairage: {
    ampoules: "ampoule.webp",
    "eclairage-portatif": "portatif.webp",
    luminaire: "luminaire.webp",
    "eclairage-exterieur": "exterieur.webp",
    "detecteurs-de-mouvement": "detecteur-mouvement.webp",
    "rubans-et-profiles-led": "ruban-led.webp",
    "pieces-detachees-d-eclairage": "piece-detache.webp",
  },
  appareillage: {
    "appareillage-modulaire": "appareillages-modulaire.webp",
    "appareillage-mural": "appareillages-mural.webp",
    "tableaux-et-coffrets": "tableau-coffret.webp",
  },
  mesure: {
    "mesure-electrique": "mesure-electrique.webp",
    detection: "detection.webp",
    "mesure-de-distance-et-niveau": "mesure-distance-niveau.webp",
  },
  cables: {
    "cables-et-fils": "cable-fil.webp",
    "rallonges-et-enrouleurs": "rallonges-enrouleurs.webp",
    multiprises: "multiprise.webp",
    "accessoires-de-cablage": "accessoire-cablage.webp",
  },
  conduits: {
    gaines: "gaines.webp",
    "goulottes-et-moulures": "goulottes-moulures.webp",
    "tubes-et-fixations": "tubes-fixations.webp",
    "chemins-de-cables-et-supports": "chemins-cablessupports.webp",
  },
  consommable: {
    "piles-et-batteries": "piles-batteries.webp",
    raccordement: "raccordement.webp",
    "rubans-et-attaches": "rubans-attaches.webp",
    "adhesifs-et-isolants": "adhesifs-isolants.webp",
    "visserie-et-petites-fixations": "visseries-fixations.webp",
    "protection-et-epi": "protection-epi.webp",
  },
  "portes-fenetres": {
    "poignees-et-bequilles": "poignees-bequilles.webp",
    "protection-de-porte": "protection.webp",
    judas: "judas.webp",
    fermeture: "fermeture.webp",
    "fenetre-baies-et-volets": "fenetre-baies-volets.webp",
    "charnieres-et-paumelles": "charnieres-paumelles.webp",
    "joints-et-seuils": "joints-seuils.webp",
    "numero-et-plaques": "numeros.webp",
  },
  serrures: {
    "serrures-de-porte": "serrures-porte.webp",
    verrous: "verrous.webp",
    "serrures-specifiques": "serrures-specifiques.webp",
    "gaches-et-accessoires": "gaches-accessoires.webp",
    "cadenas-et-antivols": "cadenas-antivols.webp",
  },
  cylindres: {
    "cylindres-europeens": "europeens.webp",
    "cylindres-a-bouton": "bouton.webp",
    "cylindres-de-securite": "securite.webp",
    "cylindres-profiles-et-speciaux": "profiles-speciaux.webp",
    "cles-et-accessoires": "cles-accessoires.webp",
  },
  "controle-acces": {
    "clavier-badges-et-biometrie": "clavier-badges-biometrie.webp",
    "interphones-et-visiophones": "interphones-visiophones.webp",
    "serrures-connectees-et-ouvre-portes": "serrures-connectees-ouvre-portes.webp",
    "alarmes-et-telecommandes": "alarmes-telecommandes.webp",
  },
  portails: {
    "serrures-et-verrous-de-portail": "serrures-verrous.webp",
    "coulissant-ferrures-guides-et-butees": "coulissants-guides-ferrures-butees.webp",
    "poignees-et-tirants": "poignees-tirants.webp",
    "motorisation-et-accessoires": "motorisation-accessoires.webp",
    "garage-portillons-et-clotures": "garage-clotures-portillons.webp",
  },
  coffres: {
    "coffres-forts": "coffres-forts.webp",
    "boites-a-cles": "boites-cles.webp",
    "armoires-a-cles-et-accessoires": "armoire-cles-accessoires.webp",
  },
  "boites-lettres": {
    individuelles: "individuelles.webp",
    collectives: "collectives.webp",
    accessoires: "accessoires.webp",
  },
  agencement: {
    fixations: "fixations.webp",
    "charnieres-poignees-et-serrures-de-meuble": "charnieres-poignees.webp",
    "coulisses-et-supports": "coulisses-supports.webp",
    "roulettes-pieds-et-rangement": "roulettes-pieds-rangement.webp",
  },
};

const SUBCATEGORY_IMAGE_DIRECTORIES: Record<string, string> = {
  eclairage: "electricite/famille/eclairage",
  appareillage: "electricite/famille/appareillage-tableau-electrique",
  mesure: "electricite/famille/mesure-detection",
  cables: "electricite/famille/cable-rallonge",
  conduits: "electricite/famille/conduit",
  consommable: "electricite/famille/consommable",
  "portes-fenetres": "serrurerie/famille/equipement-porte-fenetre",
  serrures: "serrurerie/famille/verrou-serrure-cadena",
  cylindres: "serrurerie/famille/cylindre",
  "controle-acces": "serrurerie/famille/controle-acces",
  portails: "serrurerie/famille/portail",
  coffres: "serrurerie/famille/coffre-boite-cle",
  "boites-lettres": "serrurerie/famille/boite-lettre",
  agencement: "serrurerie/famille/agencement-ameublement",
};

export function getCategoryImage(slug: string): string | undefined {
  return CATEGORY_IMAGES[slug];
}

export function getCategoryBannerImage(slug: string): string | undefined {
  return CATEGORY_BANNER_IMAGES[slug];
}

export function getSubcategoryImage(categorySlug: string, subcategorySlug: string): string | undefined {
  const filename = SUBCATEGORY_IMAGES[categorySlug]?.[subcategorySlug];
  const directory = SUBCATEGORY_IMAGE_DIRECTORIES[categorySlug];
  return filename && directory
    ? `${CATEGORY_IMAGES_DIRECTORY}/${directory}/sous-famille/${filename}`
    : getCategoryImage(categorySlug);
}

export const CATEGORY_NAVIGATION_GROUPS = [
  { id: "l", title: "Électricité", tiles: ELECTRICITE },
  { id: "r", title: "Serrurerie", tiles: QUINCAILLERIE },
] as const;

export const CATEGORY_NAVIGATION_GROUPS_V2 = [
  ...CATEGORY_NAVIGATION_GROUPS.map((group) => group.id === "l"
    ? { ...group, tiles: ELECTRICITE_FAMILIES }
    : group),
  { id: "v", title: "Visserie & Consommables", tiles: VISSERIE_CONSOMMABLES },
] as const;
