"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CategoryNavigation } from "@/components/layout/CategoryNavigation";
import { CylinderConfigurator } from "@/components/pages/CylinderConfigurator";
import { GuidedFinder } from "@/components/pages/GuidedFinder";
import { getCategoryBannerImage, getCategoryImage, getSubcategoryImage } from "@/lib/category-navigation";
import {
  CATEGORIES,
  CATEGORY_SUBCATEGORIES,
  getCatalogCategoryPath,
  INFORMATION_PAGES,
  matchesCatalogSearch,
  type StoreProduct,
} from "@/lib/catalog";
import type { PublishedSitePage } from "@/lib/site-content-contract";

interface StorePagesProps {
  route: string;
  query: string;
  guideCategory?: string;
  guideSubcategory?: string;
  products: StoreProduct[];
  catalogUnavailable?: boolean;
  cmsPage?: PublishedSitePage | null;
}

interface CartLine {
  id: string;
  name: string;
  price?: number;
  quantity: number;
  details?: string;
  priceNote?: string;
  delivery?: string;
}

const ELECTRIC_CATEGORIES = ["eclairage", "appareillage", "mesure", "cables", "conduits"];
const LOCK_CATEGORIES = ["portes-fenetres", "serrures", "cylindres", "controle-acces", "portails", "coffres", "boites-lettres", "agencement"];
const CATEGORY_FILTERS: Record<string, string[]> = {
  eclairage: ["Culot", "Technologie", "Forme", "Dimmable", "Connectivité"],
  cylindres: ["Forme", "Sécurité", "Finition"],
  serrures: ["Type", "Marque"],
  appareillage: ["Type", "Calibre"],
};
const CATEGORY_BANNERS: Record<string, [string, string]> = {
  catalogue: ["Trouvez ce qu’il vous faut, dès aujourd’hui", "Parcourez notre sélection de produits."],
  electricite: ["Trouvez l’équipement électrique qu’il vous faut", "Recherche intelligente, étape par étape."],
  quincaillerie: ["Trouvez la quincaillerie et la serrurerie qu’il vous faut", "Recherche intelligente, étape par étape."],
  eclairage: ["Trouvez la lumière qu’il vous faut !", "Recherche intelligente, étape par étape pour illuminer chaque espace."],
  cylindres: ["Trouvez et configurez votre cylindre idéal", "Recherche intelligente, étape par étape pour sécuriser vos accès sans erreur."],
  appareillage: ["Trouvez et composez votre installation électrique", "Recherche intelligente, étape par étape."],
  mesure: ["Trouvez le bon appareil de mesure", "Recherche intelligente, étape par étape."],
  cables: ["Trouvez le câble ou la rallonge qu’il vous faut", "Recherche intelligente, étape par étape."],
  conduits: ["Trouvez le bon cheminement pour vos câbles", "Recherche intelligente, étape par étape."],
  consommable: ["Trouvez vos consommables en quelques clics", "Recherche intelligente, étape par étape."],
  "visserie-consommables": ["Visserie & Consommables", "Visserie et fixations, adhésifs isolants, piles et batteries, protection EPI, raccordement, rubans et attaches."],
  "portes-fenetres": ["Équipez vos portes et fenêtres", "Recherche intelligente, étape par étape."],
  serrures: ["Trouvez la serrure qui vous protège", "Recherche intelligente, étape par étape."],
  "controle-acces": ["Trouvez votre contrôle d’accès", "Recherche intelligente, étape par étape."],
  portails: ["Trouvez l’équipement de votre portail", "Recherche intelligente, étape par étape."],
  coffres: ["Trouvez le coffre qu’il vous faut", "Recherche intelligente, étape par étape."],
  "boites-lettres": ["Trouvez votre boîte aux lettres", "Recherche intelligente, étape par étape."],
  agencement: ["Trouvez la pièce pour votre agencement", "Recherche intelligente, étape par étape."],
};

const PAGE_ALIASES: Record<string, string> = {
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
  "page/compte": "compte",
};

function getStoredList(key: string): string[] {
  const stored = window.localStorage.getItem(key);
  if (!stored) return [];
  const parsed: unknown = JSON.parse(stored);
  if (!Array.isArray(parsed) || parsed.some((item) => typeof item !== "string")) {
    throw new Error(`Les données locales « ${key} » ne sont pas valides.`);
  }
  return parsed;
}

function getStoredCart(): CartLine[] {
  const stored = window.localStorage.getItem("dj-cart");
  if (!stored) return [];
  const parsed: unknown = JSON.parse(stored);
  if (
    !Array.isArray(parsed) ||
    parsed.some(
      (line) =>
        typeof line !== "object" ||
        line === null ||
        typeof line.id !== "string" ||
        typeof line.name !== "string" ||
        typeof line.quantity !== "number" ||
        (line.price !== undefined && typeof line.price !== "number") ||
        (line.details !== undefined && typeof line.details !== "string") ||
        (line.priceNote !== undefined && typeof line.priceNote !== "string") ||
        (line.delivery !== undefined && typeof line.delivery !== "string"),
    )
  ) {
    throw new Error("Les données locales du panier ne sont pas valides.");
  }
  return parsed as CartLine[];
}

function saveCart(cart: CartLine[]) {
  window.localStorage.setItem("dj-cart", JSON.stringify(cart));
  window.localStorage.setItem("dj-cart-count", String(cart.reduce((sum, line) => sum + line.quantity, 0)));
  window.dispatchEvent(new Event("dj-cart-update"));
}

function formatPrice(price?: number) {
  return price === undefined
    ? "Prix à confirmer"
    : `${price.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
}

function productHref(product: StoreProduct) {
  return `/produit/${product.id}`;
}

function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: {
  product: StoreProduct;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}) {
  const discount = product.oldPrice
    ? Math.round((1 - (product.price ?? 0) / product.oldPrice) * 100)
    : 0;
  const imageUrl = product.imageUrl ?? getCategoryImage(product.category);

  return (
    <article className="vc">
      <div className={`vc-ph product-category-${product.category}`}>
        {imageUrl && (
          <span
            className="vc-product-photo"
            role="img"
            aria-label={product.imageAlt ?? (product.imageUrl ? product.name : "Illustration de catégorie ; photo produit non fournie")}
            style={{ backgroundImage: `url("${imageUrl}")` }}
          />
        )}
        {product.tag && <span className={`vc-tag ${product.tag === "Populaire" ? "popular" : "new"}`}>{product.tag}</span>}
        {product.badge && <span className="vc-b">{product.badge}</span>}
        {product.availability === "in_stock" && <span className="vc-b in-stock">En stock</span>}
        {product.availability === "on_order" && <span className="vc-b">Sur commande</span>}
        {discount > 0 && <span className="vc-off">-{discount}%</span>}
        <button
          className="favorite-toggle"
          type="button"
          aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>
      <h3 className="vc-n">{product.name}</h3>
      {product.reference && <p className="vc-reference">Réf. {product.reference}</p>}
      <div className="vc-from">Prix TTC</div>
      <div className={`vc-p ${product.price === undefined ? "tbd" : ""}`}>
        {formatPrice(product.price)}
        {product.oldPrice !== undefined && <s>{formatPrice(product.oldPrice)}</s>}
      </div>
      {product.rating !== undefined && product.reviews !== undefined && product.reviews > 0 && (
        <div className="vc-r">
          <span className="vc-st" style={{ "--p": `${(product.rating / 5) * 100}%` } as React.CSSProperties} aria-label={`${product.rating} sur 5`}>
            ★★★★★
          </span>
          <span>{product.reviews} avis</span>
        </div>
      )}
      <Link className="vc-btn" href={productHref(product)}>Voir le produit</Link>
    </article>
  );
}

export function StorePages({ route: rawRoute, query, guideCategory, guideSubcategory, products, catalogUnavailable = false, cmsPage }: StorePagesProps) {
  const router = useRouter();
  const route = PAGE_ALIASES[rawRoute] ?? rawRoute;
  const initialGuideCategory = CATEGORIES.find(
    (category) => category.slug === guideCategory && category.children.length === 0,
  )?.slug;
  const initialGuideSubcategory = initialGuideCategory && CATEGORY_SUBCATEGORIES[initialGuideCategory]?.some((item) => item.slug === guideSubcategory)
    ? guideSubcategory
    : undefined;
  const [cart, setCart] = useState<CartLine[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [storageMessage, setStorageMessage] = useState("");
  const [pageMessage, setPageMessage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});
  const [catalogPage, setCatalogPage] = useState(0);
  const [menuClosed, setMenuClosed] = useState(true);
  const [liveSearchQuery, setLiveSearchQuery] = useState(query);
  const [checkoutSimulationComplete, setCheckoutSimulationComplete] = useState(false);

  useEffect(() => {
    try {
      setCart(getStoredCart());
      setFavorites(getStoredList("dj-favorites"));
    } catch (error) {
      if (!(error instanceof SyntaxError) && !(error instanceof Error)) throw error;
      setStorageMessage(`${error.message} Vous pouvez vider le panier ou les favoris depuis leur page.`);
    }
  }, []);

  useEffect(() => {
    setActiveFilters({});
    setCatalogPage(0);
    setLiveSearchQuery(query);
    setMenuClosed(true);
  }, [query, route]);

  useEffect(() => {
    const [section, slug, subcategorySlug] = route.split("/");
    const isCategoryRoute = section === "catalogue" && CATEGORIES.some((category) => category.slug === slug);
    const isSubcategoryRoute = CATEGORY_SUBCATEGORIES[slug]?.some((item) => item.slug === subcategorySlug);
    if (!isCategoryRoute && !isSubcategoryRoute) {
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      document.querySelector<HTMLElement>(".xban")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [route]);

  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (window.matchMedia("(max-width: 860px)").matches && currentY > 120 && currentY > lastY) {
        setMenuClosed(true);
      }
      lastY = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleFavorite = (id: number) => {
    const key = String(id);
    const next = favorites.includes(key)
      ? favorites.filter((favorite) => favorite !== key)
      : [...favorites, key];
    window.localStorage.setItem("dj-favorites", JSON.stringify(next));
    setFavorites(next);
  };

  const addToCart = (product: StoreProduct) => {
    const id = `product-${product.id}`;
    const existing = cart.find((line) => line.id === id);
    const requestedQuantity = (existing?.quantity ?? 0) + quantity;
    if (product.maxOrderQuantity !== null && product.maxOrderQuantity !== undefined && requestedQuantity > product.maxOrderQuantity) {
      setPageMessage(`La limite de réapprovisionnement pour cet article est de ${product.maxOrderQuantity}.`);
      return;
    }
    setPageMessage("");
    const next = existing
      ? cart.map((line) => line.id === id ? { ...line, quantity: line.quantity + quantity } : line)
      : [...cart, { id, name: product.name, price: product.price, quantity }];
    saveCart(next);
    setCart(next);
    router.push("/panier");
  };

  const updateCart = (next: CartLine[]) => {
    saveCart(next);
    setCart(next);
  };

  const displayedProducts = useMemo(() => {
    if (route === "promotions" || route === "catalogue/destockage") {
      return products.filter((product) => product.oldPrice !== undefined && product.price !== undefined && product.oldPrice > product.price);
    }
    if (route === "catalogue" || route === "catalogue/tout") return products;
    const [, firstSlug, secondSlug, thirdSlug] = route.startsWith("catalogue/") ? route.split("/") : [];
    const firstCategory = CATEGORIES.find((category) => category.slug === firstSlug);
    const nestedFamily = firstCategory?.children.find((child) => child === secondSlug);
    const slug = nestedFamily ?? firstSlug;
    const subcategorySlug = nestedFamily ? thirdSlug : secondSlug;
    if (!nestedFamily && slug === "electricite") return products.filter((product) => ELECTRIC_CATEGORIES.includes(product.category));
    if (!nestedFamily && (slug === "quincaillerie-serrurerie" || slug === "quincaillerie")) {
      return products.filter((product) => LOCK_CATEGORIES.includes(product.category));
    }
    if (!nestedFamily && slug === "visserie-consommables") {
      const familySlugs = firstCategory?.children ?? [];
      return products.filter((product) => familySlugs.some((familySlug) => familySlug === product.category));
    }
    return products.filter((product) =>
      product.category === slug && (!subcategorySlug || product.subcategory === subcategorySlug),
    );
  }, [products, route]);

  const activeSearchQuery = liveSearchQuery.trim();
  const searchResults = activeSearchQuery
    ? products.filter((product) => matchesCatalogSearch(product, activeSearchQuery))
    : displayedProducts;

  const updateFilter = (name: string, value: string) => {
    setActiveFilters((current) => {
      const selected = current[name] ?? [];
      const next = selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value];
      return { ...current, [name]: next };
    });
    setCatalogPage(0);
  };

  const renderProducts = (products: StoreProduct[]) => (
    products.length ? (
      <div className="vit-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={favorites.includes(String(product.id))}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    ) : <p>Aucun produit ne correspond à cette sélection.</p>
  );

  const renderCatalog = () => {
    const [, firstSlug, secondSlug, thirdSlug] = route.startsWith("catalogue/") ? route.split("/") : [];
    const firstCategory = CATEGORIES.find((category) => category.slug === firstSlug);
    const nestedFamilySlug = firstCategory?.children.find((child) => child === secondSlug);
    const slug = nestedFamilySlug ?? firstSlug ?? "";
    const rootCategory = nestedFamilySlug ? firstCategory : CATEGORIES.find((category) => category.slug === slug);
    const category = nestedFamilySlug ? CATEGORIES.find((item) => item.slug === nestedFamilySlug) : rootCategory;
    const subcategorySlug = (nestedFamilySlug ? thirdSlug : secondSlug) ?? "";
    const subcategory = CATEGORY_SUBCATEGORIES[slug]?.find((item) => item.slug === subcategorySlug);
    const isPromotionRoute = route === "promotions" || route.endsWith("destockage");
    const title = isPromotionRoute ? "Promotions et déstockage" : subcategory?.name ?? category?.name ?? "Catalogue";
    const childSlugs = category?.children ?? [];
    const children = childSlugs.map((childSlug) => CATEGORIES.find((category) => category.slug === childSlug)).filter((category) => category !== undefined);
    const familySubcategories = CATEGORY_SUBCATEGORIES[slug] ?? [];
    const parentCategory = CATEGORIES.find((item) => item.children.some((child) => child === slug));
    const bannerKey = slug === "quincaillerie-serrurerie" ? "quincaillerie" : slug || "catalogue";
    const banner = CATEGORY_BANNERS[bannerKey] ?? [`Trouvez votre bonheur : ${title}`, "Recherche intelligente, étape par étape."];
    const bannerImage = getCategoryBannerImage(slug) ?? getCategoryImage(slug);
    const productsForFilters = activeSearchQuery
      ? displayedProducts.filter((product) => matchesCatalogSearch(product, activeSearchQuery))
      : displayedProducts;
    const availableAttributes = Array.from(new Set(productsForFilters.flatMap((product) => Object.keys(product.attributes ?? {}))));
    const preferredFilters = CATEGORY_FILTERS[slug] ?? [];
    const filterLabels = [
      ...preferredFilters.filter((label) => availableAttributes.includes(label)),
      ...availableAttributes.filter((label) => !preferredFilters.includes(label)),
    ];
    const optionsByFilter = filterLabels.map((label) => ({
      label,
      options: Array.from(new Set(productsForFilters.map((product) => product.attributes?.[label]).filter((value): value is string => Boolean(value)))),
    })).filter((filter) => filter.options.length > 0);
    const priceOptions = [
      { value: "under-20", label: "Moins de 20 €" },
      { value: "20-50", label: "20 à 50 €" },
      { value: "over-50", label: "Plus de 50 €" },
    ];
    const visibleProducts = productsForFilters.filter((product) =>
      optionsByFilter.every(({ label }) => {
        const selected = activeFilters[label] ?? [];
        return selected.length === 0 || selected.includes(product.attributes?.[label] ?? "");
      }) &&
      ((activeFilters.Prix ?? []).length === 0 || (
        product.price !== undefined &&
        (activeFilters.Prix ?? []).some((range) =>
          range === "under-20"
            ? product.price! < 20
            : range === "over-50"
              ? product.price! > 50
              : product.price! >= 20 && product.price! <= 50,
        )
      )),
    );

    return (
      <>
        <nav className="xhome" aria-label="Retour à l’accueil">
          <Link href="/">⌂ Revenir à l’accueil</Link>
          {subcategorySlug ? (
            <Link className="back" href={`/catalogue/${slug}`} scroll={false}>← Retour : {rootCategory?.name ?? "Catalogue"}</Link>
          ) : parentCategory ? (
            <Link className="back" href={`/catalogue/${parentCategory.slug}`} scroll={false}>← Retour : {parentCategory.name}</Link>
          ) : null}
        </nav>
        {isPromotionRoute ? (
          <div className="xpg"><h1>{title}</h1></div>
        ) : (
          <>
            <div className="xpg top">
              <nav className="xcrumb" aria-label="Fil d’Ariane">
                <Link href="/">Accueil</Link> <span aria-hidden="true">/</span> <Link href="/catalogue">Catalogue</Link>
                {rootCategory && <> <span aria-hidden="true">/</span> <span className="xcr">{rootCategory.name}</span></>}
                {nestedFamilySlug && category && <> <span aria-hidden="true">/</span> <span className="xcr">{category.name}</span></>}
                {subcategory && <> <span aria-hidden="true">/</span> <span className="xcr">{subcategory.name}</span></>}
              </nav>
            </div>
            <section
              className="xban"
              aria-label="Recherche intelligente"
              style={bannerImage ? {
                backgroundImage: `linear-gradient(90deg, #FFC800 0%, #FFC800 48%, rgba(255, 200, 0, .72) 100%), url("${bannerImage}")`,
                backgroundPosition: "center",
                backgroundSize: "cover",
              } : undefined}
            >
              <h1>{banner[0]}</h1>
              <p>{banner[1]}</p>
              <button
                className="xgo"
                type="button"
                onClick={() => {
                  if (slug === "cylindres") {
                    router.push("/configurateur-cylindre");
                    return;
                  }
                  const target = category && category.children.length === 0
                    ? `/recherche-guide?category=${encodeURIComponent(slug)}${subcategorySlug ? `&subcategory=${encodeURIComponent(subcategorySlug)}` : ""}`
                    : "/recherche-guide";
                  router.push(target);
                }}
              >
                Trouver mon produit
              </button>
            </section>
          </>
        )}
        <div className="xpg body">
        {children.length > 0 && (
          <div className="xsubs" id="xsubs">
            {children.map((category) => {
              const image = getCategoryImage(category.slug);
              return (
                <Link className="xsub" key={category.slug} href={getCatalogCategoryPath(category.slug)} scroll={false}>
                  <span
                    className={`category-visual ${category.slug}${image ? " has-image" : ""}`}
                    aria-hidden="true"
                    style={image ? { backgroundImage: `url("${image}")` } : undefined}
                  />
                  {category.name}
                  <small>Voir les produits</small>
                </Link>
              );
            })}
          </div>
        )}
        {familySubcategories.length > 0 && (
          <>
            <nav className="xsubs xfamily-subs" id="xsubs" aria-label={`Sous-familles de ${rootCategory?.name ?? title}`}>
              {familySubcategories.map((item) => {
                const image = getSubcategoryImage(slug, item.slug);
                return (
                  <Link
                    aria-current={item.slug === subcategorySlug ? "page" : undefined}
                    className="xsub xfamily-sub"
                    key={item.slug}
                    href={`/catalogue/${slug}/${item.slug}`}
                    scroll={false}
                    style={image ? { backgroundImage: `url("${image}")` } : undefined}
                  >
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
            <h2 className="xfamily-all">{subcategory?.name ?? "Tout voir"}</h2>
          </>
        )}
        <section className="xtop" id="xfilters" aria-label="Filtres du catalogue">
            <div className="xfl" role="group" aria-label="Filtres">
              {optionsByFilter.map(({ label, options }) => (
                <details className={`xchip${(activeFilters[label] ?? []).length ? " on" : ""}`} key={label}>
                  <summary>{label}{(activeFilters[label] ?? []).length ? ` · ${(activeFilters[label] ?? []).length}` : ""}</summary>
                  <div>
                    {options.map((option) => (
                      <label key={option}>
                        <input
                          type="checkbox"
                          name={`filter-${slug}-${label}`}
                          checked={(activeFilters[label] ?? []).includes(option)}
                          onChange={() => updateFilter(label, option)}
                        />
                        {option} <small>({productsForFilters.filter((product) => product.attributes?.[label] === option).length})</small>
                      </label>
                    ))}
                  </div>
                </details>
              ))}
              {productsForFilters.length > 0 && (
                <details className={`xchip${(activeFilters.Prix ?? []).length ? " on" : ""}`}>
                  <summary>Prix{(activeFilters.Prix ?? []).length ? ` · ${(activeFilters.Prix ?? []).length}` : ""}</summary>
                  <div>
                    {priceOptions.map((option) => (
                      <label key={option.value}>
                        <input
                          type="checkbox"
                          name={`filter-${slug}-price`}
                          checked={(activeFilters.Prix ?? []).includes(option.value)}
                          value={option.value}
                          onChange={() => updateFilter("Prix", option.value)}
                        />
                        {option.label}
                      </label>
                    ))}
                  </div>
                </details>
              )}
              {Object.values(activeFilters).some((values) => values.length > 0) && (
                <button className="xbtn alt" type="button" onClick={() => { setActiveFilters({}); setCatalogPage(0); }}>Effacer les filtres</button>
              )}
            </div>
            {Object.entries(activeFilters).some(([, values]) => values.length > 0) && (
              <div className="xactive-filters" aria-label="Filtres appliqués">
                <span>Filtres appliqués :</span>
                {Object.entries(activeFilters).flatMap(([label, values]) => values.map((value) => (
                  <button className="xactive-filter" type="button" key={`${label}-${value}`} onClick={() => updateFilter(label, value)}>
                    {label === "Prix" ? priceOptions.find((option) => option.value === value)?.label : value} <span aria-hidden="true">×</span>
                  </button>
                )))}
              </div>
            )}
          </section>
        <div className="xres" id="xres">
          <p className="xcount">{visibleProducts.length} produit{visibleProducts.length === 1 ? "" : "s"}</p>
          {subcategory && displayedProducts.length === 0 ? (
            <div className="xempty">
              <p>Aucun article de démonstration n’est renseigné pour cette sous-famille.</p>
              <Link className="xbtn" href={`/catalogue/${slug}`} scroll={false}>Voir toute la famille</Link>
            </div>
          ) : renderProducts(visibleProducts.slice(catalogPage * 8, catalogPage * 8 + 8))}
          {visibleProducts.length > 8 && (
            <nav className="xnav" aria-label="Pages de résultats">
              <button type="button" aria-label="Page précédente" disabled={catalogPage === 0} onClick={() => setCatalogPage((current) => Math.max(0, current - 1))}>←</button>
              <span>Page {catalogPage + 1} sur {Math.ceil(visibleProducts.length / 8)}</span>
              <button type="button" aria-label="Page suivante" disabled={catalogPage >= Math.ceil(visibleProducts.length / 8) - 1} onClick={() => setCatalogPage((current) => Math.min(Math.ceil(visibleProducts.length / 8) - 1, current + 1))}>→</button>
            </nav>
          )}
        </div>
        </div>
      </>
    );
  };

  const renderProduct = (id: number) => {
    const product = products.find((item) => item.id === id);
    if (!product) return <div className="xpg"><h1>Produit introuvable</h1><Link className="xbtn" href="/catalogue">Retour au catalogue</Link></div>;
    const category = CATEGORIES.find((item) => item.slug === product.category);
    const imageUrl = product.imageUrl ?? getCategoryImage(product.category);

    return (
      <div className="xpg">
        <nav className="xcrumb" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link> <span aria-hidden="true">/</span>{" "}
          <Link href={`/catalogue/${product.category}`} scroll={false}>{category?.name ?? "Catalogue"}</Link>
        </nav>
        <div className="xprod">
          <div className={`vc-ph product-visual product-category-${product.category}`}>
            {imageUrl && (
              <span
                className="vc-product-photo"
                role="img"
                aria-label={product.imageAlt ?? (product.imageUrl ? product.name : "Illustration de catégorie ; photo produit non fournie")}
                style={{ backgroundImage: `url("${imageUrl}")` }}
              />
            )}
            {product.badge && <span className="vc-b">{product.badge}</span>}
            {product.availability === "on_order" && <span className="vc-b">Sur commande</span>}
          </div>
          <div>
            <h1>{product.name}</h1>
            {product.rating !== undefined && product.reviews !== undefined && product.reviews > 0 && (
              <div className="vc-r">
                <span className="vc-st" style={{ "--p": `${(product.rating / 5) * 100}%` } as React.CSSProperties} aria-label={`${product.rating} sur 5`}>★★★★★</span>
                <span>{product.reviews} avis</span>
              </div>
            )}
            <p>{product.description}</p>
            {product.reference && <p>Référence : {product.reference}</p>}
            {product.availability === "in_stock" && <p className="product-availability in-stock">En stock selon les données du catalogue.</p>}
            {product.availability === "on_order" && <p>Article disponible sur réapprovisionnement.</p>}
            <div className="vc-p">{formatPrice(product.price)}{product.oldPrice !== undefined && <s>{formatPrice(product.oldPrice)}</s>}</div>
            {product.attributes && Object.keys(product.attributes).length > 0 && (
              <table className="xtbl" aria-label="Caractéristiques du produit">
                <tbody>
                  {Object.entries(product.attributes).map(([name, value]) => (
                    <tr key={name}><th scope="row">{name}</th><td>{value}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
            <ul className="xrec">{product.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            {product.category === "cylindres" ? (
              <Link className="xbtn" href="/configurateur-cylindre">Configurer mon cylindre</Link>
            ) : (
              <div className="xf">
                <label>
                  Quantité
                  <input type="number" min={1} max={99} value={quantity} onChange={(event) => setQuantity(Math.max(1, Math.min(99, Number(event.target.value) || 1)))} />
                </label>
                <button className="xbtn" type="button" onClick={() => addToCart(product)}>Ajouter au panier</button>
              </div>
            )}
            <button className="morebtn" type="button" onClick={() => toggleFavorite(product.id)}>
              {favorites.includes(String(product.id)) ? "Retirer des favoris" : "Ajouter aux favoris"}
            </button>
            <p role="status" aria-live="polite">{pageMessage}</p>
          </div>
        </div>
      </div>
    );
  };

  const renderCart = () => {
    const knownTotal = cart.reduce((sum, line) => sum + (line.price ?? 0) * line.quantity, 0);
    const unknownCount = cart.filter((line) => line.price === undefined).length;
    return (
      <div className="xpg">
        <h1>Mon panier</h1>
        {storageMessage && <p className="xwarn" role="alert">{storageMessage}</p>}
        {cart.length === 0 ? (
          <><p>Votre panier est vide.</p><Link className="xbtn" href="/catalogue">Découvrir le catalogue</Link></>
        ) : (
          <>
            {cart.map((line) => (
              <article className="xln" key={line.id}>
                <div>
                  <strong>{line.name}</strong>
                  <p>{line.price === undefined ? "Prix à confirmer" : formatPrice(line.price)}</p>
                  {line.details && <p>{line.details}</p>}
                  {line.priceNote && <p className="xwarn">{line.priceNote}</p>}
                  {line.delivery && <p>Délai : {line.delivery}</p>}
                </div>
                <div className="xf">
                  <label>
                    Quantité
                    <input
                      type="number"
                      min={1}
                      max={99}
                      value={line.quantity}
                      onChange={(event) => {
                        const value = Math.max(1, Math.min(99, Number(event.target.value) || 1));
                        updateCart(cart.map((item) => item.id === line.id ? { ...item, quantity: value } : item));
                      }}
                    />
                  </label>
                  <button className="xbtn alt" type="button" onClick={() => updateCart(cart.filter((item) => item.id !== line.id))}>Retirer</button>
                </div>
              </article>
            ))}
            <p><strong>Total des prix connus : {formatPrice(knownTotal)}{unknownCount > 0 ? ` · ${unknownCount} article(s) à confirmer` : ""}</strong></p>
            <Link className="xbtn" href="/commande">Valider ma commande</Link>
          </>
        )}
      </div>
    );
  };

  const normalizedRoute = route.startsWith("page/") ? route : route;
  const isCatalogRoute = normalizedRoute === "catalogue" || normalizedRoute.startsWith("catalogue/") || normalizedRoute === "promotions";
  const isTunnelRoute = normalizedRoute === "configurateur-cylindre" || normalizedRoute === "recherche-guide";
  const productId = normalizedRoute.startsWith("produit/") ? Number(normalizedRoute.split("/")[1]) : 0;
  const info = INFORMATION_PAGES[normalizedRoute];
  let content;

  if (isCatalogRoute) {
    content = renderCatalog();
  } else if (productId) {
    content = renderProduct(productId);
  } else if (normalizedRoute === "panier") {
    content = renderCart();
  } else if (normalizedRoute === "commande") {
    const knownTotal = cart.reduce((sum, line) => sum + (line.price ?? 0) * line.quantity, 0);
    content = (
      <div className="xpg">
        <h1>Finaliser la commande</h1>
        <p className="xwarn">Prototype de commande : les informations saisies restent dans cette page. Aucun achat, paiement ou envoi au serveur ne sera effectué.</p>
        {cart.length === 0 ? (
          <><p>Votre panier est vide.</p><Link className="xbtn" href="/catalogue">Découvrir le catalogue</Link></>
        ) : (
          <>
            {checkoutSimulationComplete && <p className="checkout-result" role="status">Simulation terminée. Aucune commande n’a été enregistrée et aucun paiement n’a été effectué.</p>}
            <div className="checkout-layout">
              <form className="checkout-form" onSubmit={(event) => { event.preventDefault(); setCheckoutSimulationComplete(true); }}>
                <h2>Coordonnées de livraison</h2>
                <label>Nom complet<input name="name" autoComplete="name" required /></label>
                <label>Adresse e-mail<input name="email" type="email" autoComplete="email" required /></label>
                <label>Adresse<input name="address" autoComplete="street-address" required /></label>
                <div className="checkout-form-row">
                  <label>Code postal<input name="postalCode" inputMode="numeric" autoComplete="postal-code" required /></label>
                  <label>Ville<input name="city" autoComplete="address-level2" required /></label>
                </div>
                <button className="xbtn" type="submit">Simuler la validation</button>
              </form>
              <aside className="checkout-summary" aria-label="Récapitulatif du panier">
                <h2>Récapitulatif</h2>
                {cart.map((line) => <p key={line.id}>{line.quantity} × {line.name}<br /><strong>{formatPrice(line.price)}</strong></p>)}
                <p className="checkout-total"><strong>Prix connus : {formatPrice(knownTotal)}</strong></p>
                <p>Les frais de livraison et les prix à confirmer ne sont pas calculés dans ce prototype.</p>
                <Link className="xbtn alt" href="/panier">Modifier le panier</Link>
              </aside>
            </div>
          </>
        )}
      </div>
    );
  } else if (normalizedRoute === "commande/confirmation") {
    content = (
      <div className="xpg">
        <h1>Commande non enregistrée</h1>
        <p className="xwarn">Aucune commande n’a été créée et aucun paiement n’a été effectué. Les achats en ligne ne sont pas disponibles sur cette version du site.</p>
        <div className="xf">
          <Link className="xbtn" href="/panier">Retour au panier</Link>
          <Link className="xbtn alt" href="/catalogue">Retour au catalogue</Link>
        </div>
      </div>
    );
  } else if (normalizedRoute === "favoris") {
    const favoriteProducts = products.filter((product) => favorites.includes(String(product.id)));
    content = <div className="xpg"><h1>Mes favoris</h1>{renderProducts(favoriteProducts)}</div>;
  } else if (normalizedRoute === "recherche") {
    content = <div className="xpg"><h1>Résultats de recherche</h1><p>{activeSearchQuery ? `Recherche : « ${activeSearchQuery} »` : "Saisissez un terme dans la barre de recherche."}</p>{renderProducts(searchResults)}</div>;
  } else if (normalizedRoute === "recherche-guide") {
    content = (
      <GuidedFinder
        initialCategorySlug={initialGuideCategory}
        initialSubcategorySlug={initialGuideSubcategory}
        products={products}
        onClose={() => router.push(initialGuideCategory ? getCatalogCategoryPath(initialGuideCategory, initialGuideSubcategory) : "/")}
      />
    );
  } else if (normalizedRoute === "compte") {
    const handleLogin = (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setPageMessage("L’espace client sera activé après la mise en place du service d’authentification.");
    };
    content = (
      <div className="xpg">
        <h1>Mon compte</h1>
        <p>Connectez-vous pour retrouver vos commandes et vos informations client.</p>
        <form className="account-form" onSubmit={handleLogin}>
          <label>Adresse e-mail<input type="email" autoComplete="email" required /></label>
          <label>Mot de passe<input type="password" autoComplete="current-password" required /></label>
          <button className="xbtn" type="submit">Se connecter</button>
        </form>
        <p role="status" aria-live="polite">{pageMessage}</p>
      </div>
    );
  } else if (normalizedRoute === "configurateur-cylindre") {
    content = (
      <CylinderConfigurator
        onAddToCart={(lines) => {
          const next = [...cart, ...lines];
          saveCart(next);
          setCart(next);
          router.push("/panier");
        }}
      />
    );
  } else if (normalizedRoute === "suivi-commande") {
    content = (
      <div className="xpg info-page">
        <h1>{cmsPage?.titre ?? INFORMATION_PAGES["suivi-commande"].title}</h1>
        {cmsPage?.contenu.notice && <p className="info-notice">{cmsPage.contenu.notice}</p>}
        {(cmsPage?.contenu.paragraphs ?? INFORMATION_PAGES["suivi-commande"].paragraphs)?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {!cmsPage && INFORMATION_PAGES["suivi-commande"].sections?.map((section) => (
          <section className="info-section" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.links?.map((link) => <p key={link.href}><a href={link.href}>{link.label}</a></p>)}
          </section>
        ))}
      </div>
    );
  } else if (info) {
    content = (
      <article className="xpg info-page">
        <h1>{cmsPage?.titre ?? info.title}</h1>
        {(cmsPage?.contenu.notice ?? (!cmsPage ? info.notice : null)) && <p className="info-notice">{cmsPage?.contenu.notice ?? info.notice}</p>}
        {(cmsPage?.contenu.paragraphs ?? info.paragraphs)?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {!cmsPage && info.sections?.map((section) => (
          <section className="info-section" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.items && (
              <ul>
                {section.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {section.links?.map((link) => <p key={link.href}><a href={link.href}>{link.label}</a></p>)}
          </section>
        ))}
      </article>
    );
  } else {
    content = <div className="xpg"><h1>Page introuvable</h1><Link className="xbtn" href="/">Retour à l’accueil</Link></div>;
  }

  return (
    <>
      <Header searchQuery={liveSearchQuery} onSearchChange={setLiveSearchQuery} />
      <nav className={`route-nav ${menuClosed ? "is-closed" : "is-open"}`} aria-label="Navigation principale">
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuClosed ? "Ouvrir le menu" : "Fermer le menu"}
          aria-controls="primary-menu"
          aria-expanded={!menuClosed}
          onClick={() => setMenuClosed((closed) => !closed)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={menuClosed ? "M3 6h18M3 12h18M3 18h18" : "M6 6l12 12M18 6 6 18"} />
          </svg>
        </button>
        {!menuClosed && (
          <button className="menu-backdrop" type="button" aria-label="Fermer le menu" onClick={() => setMenuClosed(true)} />
        )}
        <div className="route-nav-links" id="primary-menu" onClick={() => setMenuClosed(true)}>
          <Link href="/catalogue">Catalogue</Link>
          <Link href="/conseils">Conseils et guides</Link>
          <Link href="/services">Services</Link>
          <Link href="/promotions">Promotions</Link>
        </div>
      </nav>
      {!isTunnelRoute && <CategoryNavigation />}
      {catalogUnavailable && (
        <p className="catalog-status" role="status">
          Le catalogue de produits est momentanément indisponible. Réessayez après le rétablissement du service.
        </p>
      )}
      {content}
      <Footer />
    </>
  );
}
