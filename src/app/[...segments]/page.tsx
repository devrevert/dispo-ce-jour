import { notFound } from "next/navigation";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";
import { StorePages } from "@/components/pages/StorePages";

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
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const [{ segments }, { q, category }] = await Promise.all([params, searchParams]);
  const route = segments.join("/");
  const categoryRoutes = ["catalogue", "catalogue/tout", "catalogue/destockage"];
  const isCategory =
    categoryRoutes.includes(route) ||
    (route.startsWith("catalogue/") &&
      (segments[1] === "quincaillerie" ||
        CATEGORIES.some((category) => category.slug === segments[1])));
  const isProduct =
    segments.length === 2 &&
    segments[0] === "produit" &&
    PRODUCTS.some((product) => product.id === Number(segments[1]));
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

  if (!isCategory && !isProduct && !isStatic) {
    notFound();
  }

  return <StorePages route={route} query={q ?? ""} guideCategory={category} />;
}
