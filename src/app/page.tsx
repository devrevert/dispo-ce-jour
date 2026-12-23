"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ELECTRICITE, QUINCAILLERIE } from "@/lib/category-navigation";
import {
  CATEGORIES,
  CATEGORY_SUBCATEGORIES,
  matchesCatalogSearch,
  normalizeCatalogSearch,
  PRODUCTS as CATALOG_PRODUCTS,
} from "@/lib/catalog";

const PRODUCT_TABS = [
  { id: "populaire", label: "Populaire" },
  { id: "destockage", label: "Déstockage" },
  { id: "nouveaute", label: "Nouveauté" },
  { id: "promotion", label: "Promotion" },
  { id: "bonplan", label: "Bon plan" },
] as const;

type ProductTab = (typeof PRODUCT_TABS)[number]["id"];

function productNameKey(name: string) {
  return normalizeCatalogSearch(name).replace(/(\d)\s*x\s*(\d)/g, "$1x$2");
}

interface Product {
  name: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge: string;
}

const PRODUCTS: Record<ProductTab, Product[]> = {
  populaire: [
    { name: "Cadenas haute sécurité à anse protégée 80 mm", price: 130.9, rating: 4.8, reviews: 204, badge: "10 ans" },
    { name: "Barillet renforcé magnétique double entrée", price: 182, rating: 4.7, reviews: 126, badge: "10 ans" },
    { name: "Ampoule LED connectée E27 6,8 W", price: 24.9, rating: 4.5, reviews: 138, badge: "A++" },
    { name: "Disjoncteur différentiel 40 A type A", price: 39.9, rating: 4.6, reviews: 87, badge: "" },
  ],
  destockage: [
    { name: "Lot de 4 cadenas haute sécurité", price: 39.9, oldPrice: 79.9, rating: 4.7, reviews: 64, badge: "10 ans" },
    { name: "Enrouleur de chantier 25 m", price: 49.9, oldPrice: 89.9, rating: 4.5, reviews: 41, badge: "" },
    { name: "Coffre-fort à code 25 L", price: 89, oldPrice: 149, rating: 4.6, reviews: 33, badge: "" },
    { name: "Prise étanche IP44, lot de 6", price: 12.9, oldPrice: 24.9, rating: 4.3, reviews: 58, badge: "" },
  ],
  nouveaute: [
    { name: "Poignées de porte noires, lot de 5 paires", price: 10, rating: 4.8, reviews: 19, badge: "" },
    { name: "Barillet connecté à empreinte", price: 149, rating: 4.6, reviews: 12, badge: "10 ans" },
    { name: "Détecteur de tension à écran LCD", price: 29.9, rating: 4.5, reviews: 23, badge: "" },
    { name: "Ampoule à filament ambrée E27", price: 6.9, rating: 4.4, reviews: 31, badge: "A++" },
  ],
  promotion: [
    { name: "Disjoncteur différentiel 40 A type A", price: 27.9, oldPrice: 39.9, rating: 4.6, reviews: 87, badge: "" },
    { name: "Pack de 4 ampoules LED E27", price: 9.9, oldPrice: 14.9, rating: 4.5, reviews: 210, badge: "A++" },
    { name: "Cadenas laiton 50 mm", price: 12.9, oldPrice: 16.9, rating: 4.4, reviews: 167, badge: "" },
    { name: "Rallonge électrique 10 m 3G1,5", price: 14.9, oldPrice: 19.9, rating: 4.7, reviews: 244, badge: "" },
  ],
  bonplan: [
    { name: "Lot de 10 ampoules LED GLS E27", price: 14.9, oldPrice: 29.9, rating: 4.6, reviews: 175, badge: "A++" },
    { name: "Lot de 5 barillets 30 x 30", price: 49, rating: 4.5, reviews: 38, badge: "" },
    { name: "Rallonge électrique 5 m", price: 7.9, rating: 4.5, reviews: 402, badge: "" },
    { name: "Kit de visserie, 300 pièces", price: 12.9, rating: 4.4, reviews: 129, badge: "" },
  ],
};

const REVIEWS = [
  { name: "Jawel", date: "24/11/2026", rating: 5, text: "Super design !", verified: true, product: "Poignée de porte blindée" },
  { name: "Xavier", date: "24/11/2026", rating: 5, text: "Je recommande ce produit fortement.", verified: true, product: "Cylindre à bouton Velix" },
  { name: "Sophie", date: "22/11/2026", rating: 5, text: "Livraison rapide et produit conforme.", verified: true, product: "Rallonge électrique 25 m" },
  { name: "Karim", date: "21/11/2026", rating: 4, text: "Bon rapport qualité-prix.", verified: true, product: "Disjoncteur différentiel" },
];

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

  const visibleProducts = PRODUCTS[activeTab];
  const normalizedLiveQuery = normalizeCatalogSearch(liveSearchQuery).trim();
  const liveProducts = useMemo(
    () => normalizedLiveQuery
      ? CATALOG_PRODUCTS.filter((product) => matchesCatalogSearch(product, liveSearchQuery))
      : [],
    [liveSearchQuery, normalizedLiveQuery],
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
            {ELECTRICITE.map((tile) => (
              <Link
                key={tile.label}
                href={tile.href}
                className={`tile ${tile.cls}`}
                scroll={false}
              >
                <span className="name">{tile.label}</span>
              </Link>
            ))}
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
            {QUINCAILLERIE.map((tile) => (
              <Link
                key={tile.label}
                href={tile.href}
                className={`tile ${tile.cls}`}
              >
                <span className="name">{tile.label}</span>
              </Link>
            ))}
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
            <div className="vit-grid">
              {visibleProducts.map((product) => {
                const storeProduct = CATALOG_PRODUCTS.find((item) => productNameKey(item.name) === productNameKey(product.name));
                const discount = product.oldPrice
                  ? Math.round((1 - product.price / product.oldPrice) * 100)
                  : 0;
                return (
                  <article className="vc" key={product.name}>
                    <div className={`vc-ph${storeProduct ? ` product-category-${storeProduct.category}` : ""}`}>
                      <span className="vc-tag">{activeTab}</span>
                      {product.badge && (
                        <span className={`vc-b ${product.badge === "A++" ? "eco" : ""}`}>{product.badge}</span>
                      )}
                      {discount > 0 && <span className="vc-off">-{discount}%</span>}
                    </div>
                    <h3 className="vc-n">{product.name}</h3>
                    <div className="vc-from">à partir de</div>
                    <div className="vc-p">
                      {product.price.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                      {product.oldPrice && (
                        <s>{product.oldPrice.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €</s>
                      )}
                    </div>
                    <div className="vc-r">
                      <span className="vc-st" style={{ "--p": `${product.rating / 5 * 100}%` } as React.CSSProperties} aria-label={`${product.rating} sur 5`}>
                        ★★★★★
                      </span>
                      <span>{product.reviews} avis</span>
                    </div>
                    <Link
                      className="vc-btn"
                      href={storeProduct ? `/produit/${storeProduct.id}` : `/catalogue/${activeTab === "destockage" ? "destockage" : "tout"}`}
                    >
                      Voir le produit
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <main>
        <section className="rv" id="avis" aria-label="Avis clients">
          <h2 className="big">Vos avis</h2>
          <div className="rv-wrap">
            <div className="rv-track">
              {[...REVIEWS, ...REVIEWS].map((review, index) => (
                <article className="rv-card" key={`${review.name}-${index}`} aria-hidden={index >= REVIEWS.length}>
                  <div className="rv-top">
                    <div>
                      <div className="rv-name">{review.name}</div>
                      {review.verified && <div className="rv-ver"><i />utilisateur vérifié</div>}
                    </div>
                    <div className="rv-date">{review.date}</div>
                  </div>
                  <div className="rv-st" style={{ "--p": `${review.rating / 5 * 100}%` } as React.CSSProperties} aria-label={`${review.rating} sur 5`}>
                    ★★★★★
                  </div>
                  <p className="rv-q">{review.text}</p>
                  <div className="rv-prod">{review.product}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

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
