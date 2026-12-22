"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";

interface GuidedFinderProps {
  onClose: () => void;
}

export function GuidedFinder({ onClose }: GuidedFinderProps) {
  const [groupSlug, setGroupSlug] = useState<string | null>(null);
  const [categorySlug, setCategorySlug] = useState<string | null>(null);
  const [attributes, setAttributes] = useState<Record<string, string>>({});
  const [priceRange, setPriceRange] = useState("");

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
        {!group && (
          <>
            <p>Pour commencer, choisissez le type de matériel que vous recherchez.</p>
            <div className="finder-options">
              {groups.map((option) => (
                <button className="finder-option" type="button" key={option.slug} onClick={() => setGroupSlug(option.slug)}>
                  <strong>{option.name}</strong>
                  <span>Choisir cet univers →</span>
                </button>
              ))}
            </div>
          </>
        )}
        {group && !category && (
          <>
            <button className="finder-back" type="button" onClick={() => setGroupSlug(null)}>← Modifier l’univers</button>
            <p>Quel type de produit cherchez-vous dans {group.name.toLocaleLowerCase("fr-FR")} ?</p>
            <div className="finder-options">
              {children.map((option) => (
                <button className="finder-option" type="button" key={option.slug} onClick={() => setCategorySlug(option.slug)}>
                  <strong>{option.name}</strong>
                  <span>Afficher les produits →</span>
                </button>
              ))}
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
                    {name}
                    <select value={attributes[name] ?? ""} onChange={(event) => setAttributes((current) => ({ ...current, [name]: event.target.value }))}>
                      <option value="">Tous</option>
                      {values.map((value) => <option key={value} value={value}>{value}</option>)}
                    </select>
                  </label>
                );
              })}
              <label>
                Budget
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
                {matchingProducts.map((product) => (
                  <li key={product.id}>
                    <Link href={`/produit/${product.id}`} onClick={onClose}>
                      <span>{product.name}</span>
                      <strong>{product.price === undefined ? "Prix à confirmer" : `${product.price.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`}</strong>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Aucun article de démonstration n’est actuellement renseigné pour cette famille.</p>
            )}
            <div className="finder-actions">
              <Link className="xbtn" href={`/catalogue/${category.slug}`} onClick={onClose}>Voir toute la famille</Link>
              {category.slug === "cylindres" && <Link className="xbtn alt" href="/configurateur-cylindre" onClick={onClose}>Configurer un cylindre</Link>}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
