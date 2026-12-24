"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ELECTRICITE, getCategoryImage, QUINCAILLERIE } from "@/lib/category-navigation";
import {
  CATEGORIES,
  CATEGORY_SUBCATEGORIES,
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

export default function HomePage() {
  const router = useRouter();
  const [openZone, setOpenZone] = useState<"l" | "r" | null>(null);
  const [mobileOpenZone, setMobileOpenZone] = useState<"l" | "r" | null>("l");
  const [menuClosed, setMenuClosed] = useState(true);
  const [menuCollapsed, setMenuCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<ProductTab>("populaire");
  const [showAbout, setShowAbout] = useState(false);
  const [showToTop, setShowToTop] = useState(false);
  const [liveSearchQuery, setLiveSearchQuery] = useState("");
  const [catalogProducts, setCatalogProducts] = useState<StoreProduct[]>([]);
  const [catalogError, setCatalogError] = useState("");
  const [catalogLoading, setCatalogLoading] = useState(true);
  const isLiveSearchOpen = Boolean(liveSearchQuery.trim());

  useEffect(() => {
    let active = true;
    async function loadCatalog() {
      try {
        const response = await fetch("/api/produits", { cache: "no-store" });
        const result: { produits?: StoreProduct[]; error?: string } = await response.json();
        if (!response.ok || !Array.isArray(result.produits)) {
          throw new Error(result.error ?? "Le catalogue est indisponible.");
        }
        if (active) setCatalogProducts(result.produits);
      } catch (error) {
        if (active) setCatalogError(error instanceof Error ? error.message : "Le catalogue est indisponible.");
      } finally {
        if (active) setCatalogLoading(false);
      }
    }
    void loadCatalog();
    return () => { active = false; };
  }, []);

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

  const heroClass = [
    "hero",
    openZone === "l" ? "open-l" : "",
    openZone === "r" ? "open-r" : "",
    isLiveSearchOpen ? "is-nav" : "",
  ]
    .filter(Boolean)
    .join(" ");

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

      <section
        className={heroClass}
        id="hero"
        aria-label="Catégories"
        onMouseLeave={() => setOpenZone(null)}
      >
        <section
          className={`zone l${openZone === "l" ? " is-open" : ""}${mobileOpenZone === "l" ? " mobile-open" : ""}`}
          onMouseEnter={() => setOpenZone("l")}
        >
          <h1 className="zt">
            <span className="desktop-zone-title">Électricité</span>
            <button
              className="mobile-zone-toggle"
              type="button"
              aria-expanded={mobileOpenZone === "l"}
              onClick={() => setMobileOpenZone((current) => current === "l" ? null : "l")}
            >
              Électricité
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
          </h1>
          <div className="tiles">
            {ELECTRICITE.map((tile) => {
              const image = getCategoryImage(tile.href.split("/").pop() ?? "");
              return (
                <Link
                  key={tile.label}
                  href={tile.href}
                  className={`tile ${tile.cls}`}
                  scroll={false}
                  style={image ? { backgroundImage: `url("${image}")` } : undefined}
                >
                  <span className="name">{tile.label}</span>
                </Link>
              );
            })}
          </div>
        </section>

        <section
          className={`zone r${openZone === "r" ? " is-open" : ""}${mobileOpenZone === "r" ? " mobile-open" : ""}`}
          onMouseEnter={() => setOpenZone("r")}
        >
          <h2 className="zt">
            <span className="desktop-zone-title">Quincaillerie - Serrurerie</span>
            <button
              className="mobile-zone-toggle"
              type="button"
              aria-expanded={mobileOpenZone === "r"}
              onClick={() => setMobileOpenZone((current) => current === "r" ? null : "r")}
            >
              Quincaillerie - Serrurerie
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
          </h2>
          <div className="tiles">
            {QUINCAILLERIE.map((tile) => {
              const image = getCategoryImage(tile.href.split("/").pop() ?? "");
              return (
                <Link
                  key={tile.label}
                  href={tile.href}
                  className={`tile ${tile.cls}`}
                  style={image ? { backgroundImage: `url("${image}")` } : undefined}
                >
                  <span className="name">{tile.label}</span>
                </Link>
              );
            })}
          </div>
        </section>
        {liveSearchQuery.trim() && (
          <div className="hnav" id="live-search-results" role="region" aria-label={`Résultats instantanés pour ${liveSearchQuery}`}>
            <div className="hn-head">
              <button className="hn-back" type="button" onClick={() => setLiveSearchQuery("")}>Retour aux catégories</button>
              <p aria-live="polite">{liveProducts.length} produit{liveProducts.length === 1 ? "" : "s"}</p>
            </div>
            {liveGroups.map(({ category, subcategories }) => (
              <section className="hn-group" key={category.slug}>
                <h2 className="hn-label">{category.name}</h2>
                <div className="hn-tiles">
                  {subcategories.length > 0 ? subcategories.map((subcategory) => (
                    <Link
                      className="hn-tile"
                      href={`/catalogue/${category.slug}/${subcategory.slug}`}
                      key={subcategory.slug}
                      scroll={false}
                    >
                      {subcategory.name}
                    </Link>
                  )) : (
                    <Link className="hn-tile" href={`/catalogue/${category.slug}`} scroll={false}>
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
      </section>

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
          <Link href="/conseils">Conseils et guides</Link>
          <Link href="/services">Services</Link>
          <a href="#promos" className="promo" onClick={() => setActiveTab("promotion")}>Promos</a>
        </nav>
      </div>

      <section className="promo" aria-label="Offres du moment">
        <div className="carousel">
          <div className="slide on" style={{ background: "linear-gradient(120deg, #1556D6 0 58%, #FFC800 58% 100%)" }}>
            <div className="slide-copy">
              <span>Offre du moment</span>
              <strong>-20 % sur tout l&apos;éclairage</strong>
              <small>Professionnels et particuliers</small>
            </div>
          </div>
        </div>
      </section>

      <div className="ticker" aria-label="Offre en cours">
        <div className="track">
          {[0, 1].map((group) => (
            <div className="grp" key={group} aria-hidden={group === 1}>
              <span>Dispo ce Jour.fr - Remise de 20 % sur tout le catalogue éclairage !</span>
              <span>Dispo ce Jour.fr - Remise de 20 % sur tout le catalogue éclairage !</span>
            </div>
          ))}
        </div>
      </div>

      <section className="xfint" id="services" aria-label="Filtre intelligent">
        <div className="xfband">
          <h2>Besoin d’un accompagnement sur-mesure ? Utilisez notre filtre intelligent.</h2>
          <p className="xfdesc">
            Contrairement à une navigation classique par catalogue, ce filtre intelligent analyse précisément la nature de votre projet, vos contraintes techniques et vos délais. En répondant à quelques questions simples, il isole l’unique produit ou équipement qui correspond exactement à votre besoin du moment, sans perte de temps.
          </p>
          <button className="xgo" type="button" onClick={() => router.push("/recherche-guide")}>Commencez !</button>
        </div>
      </section>

      <section id="r-tout" className="vit-sec" aria-label="Sélection de produits">
        <div id="catalogue" className="vit-wrap">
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
            {catalogLoading ? <p role="status">Chargement des produits…</p> : catalogError ? (
              <p className="admin-error" role="alert">{catalogError}</p>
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
                        {discount > 0 && <span className="vc-off">-{discount}%</span>}
                      </div>
                      <h3 className="vc-n">{product.name}</h3>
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
      </section>

      <main>
        <section className="dj-about" id="apropos">
          <h2 className="big">Dispo ce Jour :</h2>
          <p className="lead">On vend de l&apos;électricité et de la quincaillerie-serrurerie.<br />Nous appartenons à Revert.</p>
          {showAbout && (
            <div className="more">
              <p>Dispo ce Jour s&apos;adresse à celles et ceux qui n&apos;ont pas le temps de chercher : du matériel électrique, de la quincaillerie et de la serrurerie, avec le stock affiché pour chaque produit.</p>
              <p>Le catalogue est organisé pour trouver le bon article en quelques secondes, de la prise au cylindre en passant par le coffret de chantier.</p>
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
