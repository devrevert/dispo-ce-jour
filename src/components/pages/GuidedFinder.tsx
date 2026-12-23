"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";
import { CATEGORY_IMAGE_CLASSES } from "@/lib/category-navigation";

interface GuidedFinderProps {
  onClose: () => void;
  initialCategorySlug?: string;
}

function getCategoryIllustration(slug: string | undefined) {
  const imageClass = slug ? CATEGORY_IMAGE_CLASSES[slug] : undefined;
  return imageClass ? `/images/${imageClass}.jpg` : undefined;
}

function FinderFilterIcon({ attribute }: { attribute: string }) {
  const normalizedAttribute = attribute.toLocaleLowerCase("fr-FR");
  const iconProps = {
    "aria-hidden": true as const,
    className: "finder-filter-icon",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
  };

  if (normalizedAttribute === "budget") {
    return (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M16 8.5a4 4 0 1 0 0 7M7 11h7M7 14h7" />
      </svg>
    );
  }

  if (["verrouillage", "sécurité", "protection"].includes(normalizedAttribute)) {
    return (
      <svg {...iconProps}>
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3" />
      </svg>
    );
  }

  if (normalizedAttribute === "capacité") {
    return (
      <svg {...iconProps}>
        <path d="M8 3h8M9 3v5l-4 9a3 3 0 0 0 2.7 4h8.6A3 3 0 0 0 19 17l-4-9V3M7 14h10" />
      </svg>
    );
  }

  if (["longueur", "diamètre", "section", "calibre", "mesure", "quantité", "modules"].includes(normalizedAttribute)) {
    return (
      <svg {...iconProps}>
        <path d="m4 17 13-13 3 3L7 20H4zM12 9l3 3m-6 0 2 2" />
      </svg>
    );
  }

  if (normalizedAttribute === "connectivité") {
    return (
      <svg {...iconProps}>
        <path d="M5 9a11 11 0 0 1 14 0M8 12a7 7 0 0 1 8 0m-5 3a2 2 0 0 1 2 0" />
        <circle cx="12" cy="18" r="1" />
      </svg>
    );
  }

  return (
    <svg {...iconProps}>
      <path d="M20 13 11 4H4v7l9 9z" />
      <circle cx="7.5" cy="7.5" r="1" />
    </svg>
  );
}

export function GuidedFinder({ onClose, initialCategorySlug }: GuidedFinderProps) {
  const [groupSlug, setGroupSlug] = useState<string | null>(null);
  const [categorySlug, setCategorySlug] = useState<string | null>(initialCategorySlug ?? null);
  const [attributes, setAttributes] = useState<Record<string, string>>({});
  const [priceRange, setPriceRange] = useState("");

  useEffect(() => {
    setGroupSlug(null);
    setCategorySlug(initialCategorySlug ?? null);
    setAttributes({});
    setPriceRange("");
  }, [initialCategorySlug]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  const groups = CATEGORIES.filter((category) => category.children.length > 0);
  const group = groups.find((category) => category.slug === groupSlug);
  const children = group
    ? group.children.map((slug) => CATEGORIES.find((category) => category.slug === slug)).filter((category) => category !== undefined)
    : [];
  const category = CATEGORIES.find((item) => item.slug === categorySlug);
  const categoryProducts = categorySlug
    ? PRODUCTS.filter((product) => product.category === categorySlug)
    : [];
  const attributeNames = Array.from(new Set(categoryProducts.flatMap((product) => Object.keys(product.attributes ?? {}))));
  const matchingProducts = categoryProducts.filter((product) =>
    attributeNames.every((name) => !attributes[name] || product.attributes?.[name] === attributes[name]) &&
    (!priceRange || (product.price !== undefined && (
      priceRange === "under-20"
        ? product.price < 20
        : priceRange === "over-50"
          ? product.price > 50
          : product.price >= 20 && product.price <= 50
    ))),
  );

  return (
    <div className="finder-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="finder-dialog" role="dialog" aria-modal="true" aria-labelledby="finder-title">
        <div className="finder-heading">
          <div>
            <p className="finder-kicker">Filtre intelligent</p>
            <h2 id="finder-title">On vous guide vers le bon rayon</h2>
          </div>
          <button className="finder-close" type="button" aria-label="Fermer le guide" onClick={onClose} autoFocus>×</button>
        </div>
        {!group && !category && (
          <>
            <p>Pour commencer, choisissez le type de matériel que vous recherchez.</p>
            <div className="finder-options">
              {groups.map((option) => {
                const illustration = getCategoryIllustration(option.children[0]);
                return (
                  <button className="finder-option" type="button" key={option.slug} onClick={() => setGroupSlug(option.slug)}>
                    {illustration && (
                      <span className="finder-option-visual" aria-hidden="true">
                        <Image src={illustration} alt="" fill sizes="104px" />
                      </span>
                    )}
                    <span className="finder-option-copy">
                      <strong>{option.name}</strong>
                      <span>Choisir cet univers →</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        )}
        {group && !category && (
          <>
            <button className="finder-back" type="button" onClick={() => setGroupSlug(null)}>← Modifier l’univers</button>
            <p>Quel type de produit cherchez-vous dans {group.name.toLocaleLowerCase("fr-FR")} ?</p>
            <div className="finder-options">
              {children.map((option) => {
                const illustration = getCategoryIllustration(option.slug);
                return (
                  <button className="finder-option" type="button" key={option.slug} onClick={() => setCategorySlug(option.slug)}>
                    {illustration && (
                      <span className="finder-option-visual" aria-hidden="true">
                        <Image src={illustration} alt="" fill sizes="104px" />
                      </span>
                    )}
                    <span className="finder-option-copy">
                      <strong>{option.name}</strong>
                      <span>Afficher les produits →</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        )}
        {category && (
          <>
            <button className="finder-back" type="button" onClick={() => {
              setCategorySlug(null);
              setAttributes({});
              setPriceRange("");
            }}>← Modifier la famille</button>
            <h3>{category.name}</h3>
            <div className="finder-filters">
              {attributeNames.map((name) => {
                const values = Array.from(new Set(categoryProducts.map((product) => product.attributes?.[name]).filter((value): value is string => Boolean(value))));
                return (
                  <label key={name}>
                    <span className="finder-filter-label"><FinderFilterIcon attribute={name} />{name}</span>
                    <select value={attributes[name] ?? ""} onChange={(event) => setAttributes((current) => ({ ...current, [name]: event.target.value }))}>
                      <option value="">Tous</option>
                      {values.map((value) => <option key={value} value={value}>{value}</option>)}
                    </select>
                  </label>
                );
              })}
              <label>
                <span className="finder-filter-label"><FinderFilterIcon attribute="Budget" />Budget</span>
                <select value={priceRange} onChange={(event) => setPriceRange(event.target.value)}>
                  <option value="">Tous les prix</option>
                  <option value="under-20">Moins de 20 €</option>
                  <option value="20-50">20 à 50 €</option>
                  <option value="over-50">Plus de 50 €</option>
                </select>
              </label>
            </div>
            <p role="status">{matchingProducts.length} produit{matchingProducts.length === 1 ? "" : "s"} correspondant{matchingProducts.length === 1 ? "" : "s"} dans notre catalogue de démonstration.</p>
            {matchingProducts.length > 0 ? (
              <ul className="finder-results">
                {matchingProducts.map((product) => {
                  const illustration = getCategoryIllustration(product.category);
                  return (
                    <li key={product.id}>
                      <Link href={`/produit/${product.id}`}>
                        {illustration && (
                          <span className="finder-result-visual" aria-hidden="true">
                            <Image src={illustration} alt="" fill sizes="96px" />
                          </span>
                        )}
                        <span className="finder-result-details">
                          <span className="finder-result-main">
                            <span>{product.name}</span>
                            <strong>{product.price === undefined ? "Prix à confirmer" : `${product.price.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`}</strong>
                          </span>
                          <small className="finder-result-note">Illustration provisoire — photo officielle à venir</small>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p>Aucun article de démonstration n’est actuellement renseigné pour cette famille.</p>
            )}
            <div className="finder-actions">
              <Link className="xbtn" href={`/catalogue/${category.slug}`} scroll={false}>Voir toute la famille</Link>
              {category.slug === "cylindres" && <Link className="xbtn alt" href="/configurateur-cylindre">Configurer un cylindre</Link>}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
