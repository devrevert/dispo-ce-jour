export const EDITABLE_SITE_PAGES = [
  { slug: "conseils", label: "Conseils" },
  { slug: "services", label: "Services" },
  { slug: "contact", label: "Contact" },
  { slug: "suivi-commande", label: "Suivi de commande" },
  { slug: "livraison-retrait", label: "Livraison et retrait" },
  { slug: "retours-garanties", label: "Retours et garanties" },
  { slug: "conditions-generales-vente", label: "Conditions générales de vente" },
  { slug: "mentions-legales", label: "Mentions légales" },
  { slug: "confidentialite", label: "Politique de confidentialité" },
  { slug: "cookies", label: "Gestion des cookies" },
] as const;

export type EditableSitePageSlug = (typeof EDITABLE_SITE_PAGES)[number]["slug"];

export interface SitePageContent {
  notice: string | null;
  paragraphs: string[];
}

export interface PublishedSitePage {
  slug: EditableSitePageSlug;
  titre: string;
  contenu: SitePageContent;
}

export const SITE_PAGE_ROUTE_ALIASES: Record<string, EditableSitePageSlug> = {
  "page/conseils": "conseils",
  "page/services": "services",
  "page/contact": "contact",
  "page/suivi": "suivi-commande",
  "page/livraison": "livraison-retrait",
  "page/retours": "retours-garanties",
  "page/cgv": "conditions-generales-vente",
  "page/mentions": "mentions-legales",
  "page/confidentialite": "confidentialite",
  "page/cookies": "cookies",
};

export function isEditableSitePageSlug(value: unknown): value is EditableSitePageSlug {
  return typeof value === "string" && EDITABLE_SITE_PAGES.some((page) => page.slug === value);
}
