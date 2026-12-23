export const ELECTRICITE = [
  { label: "Éclairage", cls: "i1", href: "/catalogue/eclairage" },
  { label: "Appareillage et tableaux électriques", cls: "i2", href: "/catalogue/appareillage" },
  { label: "Mesure et détection", cls: "i3", href: "/catalogue/mesure" },
  { label: "Câbles, rallonges et multiprises", cls: "i4", href: "/catalogue/cables" },
  { label: "Conduits et cheminement", cls: "i5", href: "/catalogue/conduits" },
  { label: "Consommable", cls: "i6", href: "/catalogue/consommable" },
] as const;

export const QUINCAILLERIE = [
  { label: "Équipements de portes et fenêtres", cls: "i7", href: "/catalogue/portes-fenetres" },
  { label: "Serrures et verrous", cls: "i8", href: "/catalogue/serrures" },
  { label: "Cylindres", cls: "i9", href: "/catalogue/cylindres" },
  { label: "Contrôles d’accès et protection", cls: "i10", href: "/catalogue/controle-acces" },
  { label: "Portails, garage et ferrures", cls: "i11", href: "/catalogue/portails" },
  { label: "Coffres et armoires à clés", cls: "i12", href: "/catalogue/coffres" },
  { label: "Boîtes aux lettres", cls: "i13", href: "/catalogue/boites-lettres" },
  { label: "Agencement et ameublement", cls: "i14", href: "/catalogue/agencement" },
] as const;

export const CATEGORY_IMAGE_CLASSES: Record<string, string> = {
  eclairage: "i1",
  appareillage: "i2",
  mesure: "i3",
  cables: "i4",
  conduits: "i5",
  consommable: "i6",
  "portes-fenetres": "i7",
  serrures: "i8",
  cylindres: "i9",
  "controle-acces": "i10",
  portails: "i11",
  coffres: "i12",
  "boites-lettres": "i13",
  agencement: "i14",
};

export const CATEGORY_NAVIGATION_GROUPS = [
  { id: "l", title: "Électricité", tiles: ELECTRICITE },
  { id: "r", title: "Quincaillerie - Serrurerie", tiles: QUINCAILLERIE },
] as const;
