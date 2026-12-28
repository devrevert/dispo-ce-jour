"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HomeCategoryHero } from "@/components/layout/HomeCategoryHero";
import { getCategoryImage, getSubcategoryImage } from "@/lib/category-navigation";
import {
  CATEGORIES,
  CATEGORY_SUBCATEGORIES,
  getCatalogCategoryPath,
  matchesCatalogSearch,
  normalizeCatalogSearch,
  type StoreProduct,
} from "@/lib/catalog";

const PRODUCT_TABS = [
  { id: "populaire", label: "Populaire" },
  { id: "destockage", label: "Déstockage" },
  { id: "nouveaute", label: "Nouveauté" },
  { id: "promotion", label: "Promotion" },
  { id: "bonplan", label: "Bon plan" },
] as const;

type ProductTab = (typeof PRODUCT_TABS)[number]["id"];

interface HomePageClientProps {
  initialProducts: StoreProduct[];
  catalogUnavailable: boolean;
}

export function HomePageClient({ initialProducts, catalogUnavailable: initialCatalogUnavailable }: HomePageClientProps) {
  const router = useRouter();
  const [menuClosed, setMenuClosed] = useState(true);
  const [menuCollapsed, setMenuCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<ProductTab>("populaire");
  const [showAbout, setShowAbout] = useState(false);
  const [showToTop, setShowToTop] = useState(false);
  const [liveSearchQuery, setLiveSearchQuery] = useState("");
  const [catalogProducts] = useState(initialProducts);
  const [catalogUnavailable] = useState(initialCatalogUnavailable);
  const isLiveSearchOpen = Boolean(liveSearchQuery.trim());

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setShowToTop(y > 500);
      if (window.matchMedia("(max-width: 860px)").matches) {
        if (y > 120 && y > lastY) setMenuClosed(true);
        setMenuCollapsed(false);
      } else if (y > 120 && y > lastY) {
        setMenuCollapsed(true);
      } else if (y < lastY - 8 || y < 80) {
        setMenuCollapsed(false);
      }
      lastY = y;
    };
    const onResize = () => {
      if (window.matchMedia("(max-width: 860px)").matches) setMenuCollapsed(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (isLiveSearchOpen) {
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      window.scrollTo({ top: 0, behavior });
    }
  }, [isLiveSearchOpen]);

  const handleSearch = (query: string) => {
    if (query) {
      router.push(`/recherche?q=${encodeURIComponent(query)}`);
    }
  };

  const visibleProducts = useMemo(() => {
    const filtered = catalogProducts.filter((product) => {
      if (activeTab === "populaire") return product.isPopular;
      if (activeTab === "destockage") return product.isClearance;
      if (activeTab === "nouveaute") return product.isNew;
      if (activeTab === "promotion") return product.oldPrice !== undefined && product.price !== undefined && product.oldPrice > product.price;
      return product.isGoodDeal;
    });
    return filtered.slice(0, 4);
  }, [activeTab, catalogProducts]);
  const normalizedLiveQuery = normalizeCatalogSearch(liveSearchQuery).trim();
  const liveProducts = useMemo(
    () => normalizedLiveQuery
      ? catalogProducts.filter((product) => matchesCatalogSearch(product, liveSearchQuery))
      : [],
    [catalogProducts, liveSearchQuery, normalizedLiveQuery],
  );
  const liveGroups = useMemo(() => {
    if (!normalizedLiveQuery) return [];

    const families = new Set(liveProducts.map((product) => product.category));
    CATEGORIES
      .filter((category) => category.children.length > 0 && normalizeCatalogSearch(category.name).includes(normalizedLiveQuery))
      .forEach((category) => category.children.forEach((slug) => families.add(slug)));
    CATEGORIES
      .filter((category) => category.children.length === 0 && normalizeCatalogSearch(category.name).includes(normalizedLiveQuery))
      .forEach((category) => families.add(category.slug));
    Object.entries(CATEGORY_SUBCATEGORIES)
      .filter(([, subcategories]) => subcategories.some((subcategory) =>
        normalizeCatalogSearch(subcategory.name).includes(normalizedLiveQuery),
      ))
      .forEach(([slug]) => families.add(slug));

    return CATEGORIES
      .filter((category) => category.children.length === 0 && families.has(category.slug))
      .map((category) => {
        const matchingProducts = liveProducts.filter((product) => product.category === category.slug);
        const matchingSubcategories = (CATEGORY_SUBCATEGORIES[category.slug] ?? []).filter((subcategory) =>
          matchingProducts.some((product) => product.subcategory === subcategory.slug) ||
          normalizeCatalogSearch(subcategory.name).includes(normalizedLiveQuery),
        );
        return {
          category,
          href: getCatalogCategoryPath(category.slug),
          subcategories: matchingSubcategories.length > 0
            ? matchingSubcategories
            : matchingProducts.length > 0
              ? []
              : CATEGORY_SUBCATEGORIES[category.slug] ?? [],
        };
      });
  }, [liveProducts, normalizedLiveQuery]);

  return (
    <>
      <Header
        searchQuery={liveSearchQuery}
        onSearch={handleSearch}
        onSearchChange={setLiveSearchQuery}
      />

      <div className={`menu ${menuClosed ? "is-closed" : "is-open"}${menuCollapsed ? " is-collapsed" : ""}`}>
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
        <nav id="primary-menu" aria-label="Navigation principale" onClick={() => setMenuClosed(true)}>
          <a href="#r-tout">Catalogue</a>
          <Link href="/catalogue/electricite">Électricité</Link>
          <Link href="/catalogue/quincaillerie-serrurerie">Serrurerie</Link>
          <Link href="/catalogue/visserie-consommables">Visserie &amp; Consommables</Link>
          <Link href="/conseils">Conseils et guides</Link>
          <Link href="/services">Services</Link>
          <a href="#promos" className="promo" onClick={() => setActiveTab("promotion")}>Promos</a>
        </nav>
      </div>

      {!isLiveSearchOpen && <HomeCategoryHero />}

      {liveSearchQuery.trim() && (
          <div className="hnav" id="live-search-results" role="region" aria-label={`Résultats instantanés pour ${liveSearchQuery}`}>
            <div className="hn-head">
              <button className="hn-back" type="button" onClick={() => setLiveSearchQuery("")}>Retour aux catégories</button>
              <p aria-live="polite">{liveProducts.length} produit{liveProducts.length === 1 ? "" : "s"}</p>
            </div>
            {liveGroups.map(({ category, href, subcategories }) => (
              <section className="hn-group" key={category.slug}>
                <h2 className="hn-label">{category.name}</h2>
                <div className="hn-tiles">
                  {subcategories.length > 0 ? subcategories.map((subcategory) => (
                    <Link
                      className="hn-tile"
                      href={getCatalogCategoryPath(category.slug, subcategory.slug)}
                      key={subcategory.slug}
                      scroll={false}
                      style={{
                        backgroundImage: `linear-gradient(0deg, #0d1117e8, #0d11174d), url("${getSubcategoryImage(category.slug, subcategory.slug)}")`,
                      }}
                    >
                      {subcategory.name}
                    </Link>
                  )) : (
                    <Link
                      className="hn-tile"
                      href={href}
                      scroll={false}
                      style={{
                        backgroundImage: `linear-gradient(0deg, #0d1117e8, #0d11174d), url("${getCategoryImage(category.slug)}")`,
                      }}
                    >
                      Voir toute la famille
                    </Link>
                  )}
                </div>
              </section>
            ))}
            {liveProducts.length > 0 ? (
              <div className="hn-cards">
                {liveProducts.slice(0, 4).map((product) => (
                  <Link className="hn-product" href={`/produit/${product.id}`} key={product.id}>
                    <strong>{product.name}</strong>
                    <span>{product.price === undefined
                      ? "Prix à confirmer"
                      : `${product.price.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`}
                    </span>
                  </Link>
                ))}
              </div>
            ) : liveGroups.length === 0 ? (
              <p className="hn-empty" role="status">
                Aucun résultat pour « {liveSearchQuery} ». Essayez un autre terme ou parcourez le catalogue.
              </p>
            ) : null}
            <Link className="hn-all" href={`/recherche?q=${encodeURIComponent(liveSearchQuery.trim())}`}>
              Voir tous les résultats →
            </Link>
          </div>
        )}

      <section className="xfint" id="services" aria-label="Recherche intelligente">
        <div className="xfband">
          <div className="xfcopy">
            <p className="xfkicker">RECHERCHE INTELLIGENTE</p>
            <h2>Vous ne savez pas par où commencer&nbsp;?</h2>
            <p className="xfdesc">
              Choisissez votre catégorie, précisez votre besoin et laissez le guide vous orienter. Pas besoin de connaître la référence.
            </p>
          </div>
          <button className="xgo xfmagic" type="button" onClick={() => router.push("/recherche-guide")}>
            <span className="xfmagic-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <circle cx="21" cy="21" r="12" />
                <path d="m30 30 10 10M21 15v12M15 21h12M35 7v7M31.5 10.5h7" />
              </svg>
            </span>
            <span className="xfmagic-copy">
              <strong>Trouver mon produit</strong>
              <small>Répondre à quelques questions</small>
            </span>
            <span className="xfmagic-arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </section>

      {(catalogProducts.length > 0 || catalogUnavailable) && <section id="r-tout" className="vit-sec" aria-label="Sélection de produits">
        <div id="catalogue" className="vit-wrap">
          <h2 className="product-section-heading">Sélection de produits</h2>
          <div id="promos" className="vit-tabs" role="tablist" aria-label="Sélections de produits">
            {PRODUCT_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                className="vit-tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className="vit-panel" role="tabpanel">
          <div className="vit-wrap">
            {catalogUnavailable ? (
              <div className="catalog-status" role="status">
                <p>Les produits ne peuvent pas être chargés pour le moment.</p>
                <button type="button" onClick={() => window.location.reload()}>Réessayer</button>
              </div>
            ) : visibleProducts.length ? (
              <div className="vit-grid">
                {visibleProducts.map((product) => {
                  const imageUrl = product.imageUrl ?? getCategoryImage(product.category);
                  const discount = product.oldPrice && product.price
                    ? Math.round((1 - product.price / product.oldPrice) * 100)
                    : 0;
                  return (
                    <article className="vc" key={product.id}>
                      <div className={`vc-ph product-category-${product.category}`}>
                        {imageUrl && (
                          <span
                            className="vc-product-photo"
                            role="img"
                            aria-label={product.imageAlt ?? product.name}
                            style={{ backgroundImage: `url("${imageUrl}")` }}
                          />
                        )}
                        <span className="vc-tag">{activeTab}</span>
                        {product.availability === "on_order" && <span className="vc-b">Sur commande</span>}
                        {product.availability === "in_stock" && <span className="vc-b in-stock">En stock</span>}
                        {discount > 0 && <span className="vc-off">-{discount}%</span>}
                      </div>
                      <h3 className="vc-n">{product.name}</h3>
                      {product.reference && <p className="vc-reference">Réf. {product.reference}</p>}
                      <div className="vc-from">Prix TTC</div>
                      <div className="vc-p">
                        {product.price?.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                        {product.oldPrice && <s>{product.oldPrice.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €</s>}
                      </div>
                      <Link className="vc-btn" href={`/produit/${product.id}`}>Voir le produit</Link>
                    </article>
                  );
                })}
              </div>
            ) : <p>Aucun produit n’est publié dans cette sélection pour le moment.</p>}
          </div>
        </div>
      </section>}

      <main>
        <section className="dj-about" id="apropos">
          <h2 className="big">Dispo ce Jour :</h2>
          <p className="lead">Fournitures techniques pour l’électricité, la serrurerie, la visserie et les consommables.<br />Nous appartenons à Revert.</p>
          {showAbout && (
            <div className="more">
              <p>Dispo ce Jour s&apos;adresse à celles et ceux qui n&apos;ont pas le temps de chercher : du matériel électrique, de serrurerie, de visserie et des consommables, avec le stock affiché pour chaque produit.</p>
              <p>Le catalogue est organisé pour trouver le bon article, de la prise au cylindre en passant par le coffret de chantier.</p>
              <p>Dispo ce Jour appartient au groupe Revert.</p>
            </div>
          )}
          <div className="dots-ind" aria-hidden="true">•••</div>
          <button
            className="morebtn"
            type="button"
            aria-expanded={showAbout}
            onClick={() => setShowAbout((value) => !value)}
          >
            {showAbout ? "Voir moins" : "Voir plus"}
          </button>
        </section>
      </main>

      <Footer />

      <button
        className={`totop ${showToTop ? "show" : ""}`}
        type="button"
        aria-label="Remonter en haut de la page"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </>
  );
}
