import { notFound, redirect } from "next/navigation";
import { CATEGORIES, type StoreProduct } from "@/lib/catalog";
import { StorePages } from "@/components/pages/StorePages";
import { getPublicProducts } from "@/lib/store-catalog";
import { getPublishedSitePage } from "@/lib/site-content";
import { isEditableSitePageSlug, SITE_PAGE_ROUTE_ALIASES } from "@/lib/site-content-contract";
import { isArticleSlug } from "@/lib/articles";

const STATIC_ROUTES = [
  "panier",
  "compte",
  "favoris",
  "recherche",
  "recherche-guide",
  "commande",
  "commande/confirmation",
  "promotions",
  "conseils",
  "services",
  "contact",
  "suivi-commande",
  "livraison-retrait",
  "retours-garanties",
  "conditions-generales-vente",
  "mentions-legales",
  "confidentialite",
  "cookies",
  "configurateur-cylindre",
];

export default async function StoreRoutePage({
  params,
  searchParams,
}: {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<{ q?: string; category?: string; subcategory?: string }>;
}) {
  const [{ segments }, { q, category, subcategory }] = await Promise.all([params, searchParams]);
  const route = segments.join("/");
  const legacyConsumableAliases: Record<string, string> = {
    "adhesifs-et-isolants": "adhesifs-isolants",
    "piles-et-batteries": "piles-batteries",
    "protection-et-epi": "protection-epi",
    "rubans-et-attaches": "rubans-attaches",
    "visserie-et-petites-fixations": "visserie-fixations",
  };
  const legacyConsumablePrefixes = [
    "electricite/consommable",
    "catalogue/consommable",
    "catalogue/electricite/consommable",
  ];
  const legacyConsumablePrefix = legacyConsumablePrefixes.find((prefix) => route === prefix || route.startsWith(`${prefix}/`));
  if (legacyConsumablePrefix) {
    const oldSubcategory = route.slice(legacyConsumablePrefix.length).replace(/^\//, "");
    const target = oldSubcategory
      ? legacyConsumableAliases[oldSubcategory] ?? oldSubcategory
      : "consommables";
    redirect(`/catalogue/visserie-consommables/${target}`);
  }
  const categoryRoutes = ["catalogue", "catalogue/tout", "catalogue/destockage"];
  const isCategory =
    categoryRoutes.includes(route) ||
    (route.startsWith("catalogue/") &&
      (segments[1] === "quincaillerie" ||
        CATEGORIES.some((category) => category.slug === segments[1])));
  const productRoute =
    segments.length === 2 &&
    segments[0] === "produit" &&
    /^\d+$/.test(segments[1]);
  const needsProducts = isCategory ||
    productRoute ||
    ["recherche", "recherche-guide", "favoris"].includes(route);
  let products: StoreProduct[] = [];
  let catalogUnavailable = false;
  if (needsProducts) {
    try {
      products = await getPublicProducts();
    } catch {
      catalogUnavailable = true;
    }
  }
  const isProduct = productRoute && products.some((product) => product.id === Number(segments[1]));
  const unavailableProductRoute = productRoute && catalogUnavailable;
  const legacyPage = segments[0] === "page" ? segments[1] : "";
  const legacyPages = [
    "conseils",
    "services",
    "contact",
    "suivi",
    "livraison",
    "retours",
    "cgv",
    "mentions",
    "confidentialite",
    "cookies",
    "compte",
  ];
  const isStatic =
    STATIC_ROUTES.includes(route) ||
    Boolean(legacyPage && legacyPages.includes(legacyPage));
  const isArticleRoute = segments.length === 2 && segments[0] === "conseils" && isArticleSlug(segments[1]);
  const pageSlug = SITE_PAGE_ROUTE_ALIASES[route] ?? (isEditableSitePageSlug(route) ? route : null);
  const cmsPage = pageSlug ? await getPublishedSitePage(pageSlug) : null;

  if (!isCategory && !isProduct && !unavailableProductRoute && !isStatic && !isArticleRoute) {
    notFound();
  }

  return (
    <StorePages
      catalogUnavailable={catalogUnavailable}
      cmsPage={cmsPage}
      route={route}
      query={q ?? ""}
      guideCategory={category}
      guideSubcategory={subcategory}
      products={products}
    />
  );
}
