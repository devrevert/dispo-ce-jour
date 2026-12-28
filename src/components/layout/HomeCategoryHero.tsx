import Image from "next/image";
import { useState } from "react";
import { CATEGORY_NAVIGATION_GROUPS_V2, STORE_CATEGORIES } from "@/lib/category-navigation";
import { CATEGORY_SUBCATEGORIES } from "@/lib/catalog";
import { CategoryExplorerDialog } from "@/components/layout/CategoryExplorerDialog";
import styles from "./HomeCategoryHero.module.css";

export function HomeCategoryHero() {
  const [electricity, locksmithing, fixings] = STORE_CATEGORIES;
  const [selectedCategory, setSelectedCategory] = useState<(typeof STORE_CATEGORIES)[number] | null>(null);
  const selectedTiles = selectedCategory
    ? (CATEGORY_NAVIGATION_GROUPS_V2.find((group) => group.title === selectedCategory.label)?.tiles ?? []).map((tile) => {
        const familySlug = tile.href.split("/").pop() ?? "";
        const subcategories = CATEGORY_SUBCATEGORIES[familySlug] ?? [];
        return {
          ...tile,
          children: subcategories.map((subcategory) => ({
            label: subcategory.name,
            href: `${tile.href}/${subcategory.slug}`,
          })),
        };
      })
    : [];

  return (
    <section className={styles.hero} id="hero" aria-labelledby="categories-heading">
      <div className={styles.intro}>
        <p className={styles.eyebrow}>DispoceJour.fr</p>
        <h1 id="categories-heading">Choisissez votre catégorie</h1>
      </div>

      <div className={styles.primaryGrid}>
        {[electricity, locksmithing].map((category) => (
          <button
            aria-haspopup="dialog"
            className={styles.primaryCard}
            key={category.slug}
            onClick={() => setSelectedCategory(category)}
            type="button"
          >
            <Image
              src={category.image}
              alt=""
              fill
              priority
              sizes="(max-width: 760px) 100vw, 50vw"
              className={styles.image}
            />
            <span className={styles.scrim} aria-hidden="true" />
            <span className={styles.cardContent}>
              <span className={styles.cardLabel}>Catégorie</span>
              <strong>{category.label}</strong>
              <span className={styles.description}>{category.description}</span>
              <span className={styles.cta}>Explorer le catalogue <span aria-hidden="true">→</span></span>
            </span>
          </button>
        ))}
      </div>

      <button aria-haspopup="dialog" className={styles.secondaryCard} onClick={() => setSelectedCategory(fixings)} type="button">
        <Image
          src={fixings.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.secondaryImage}
        />
        <span className={styles.secondaryScrim} aria-hidden="true" />
        <span className={styles.secondaryContent}>
          <span className={styles.cardLabel}>Le nécessaire pour vos chantiers</span>
          <strong>{fixings.label}</strong>
          <span className={styles.secondaryDescription}>{fixings.description}</span>
        </span>
        <span className={styles.secondaryCta}>Explorer <span aria-hidden="true">→</span></span>
      </button>

      {selectedCategory && (
        <CategoryExplorerDialog
          title={selectedCategory.label}
          categoryHref={selectedCategory.href}
          tiles={selectedTiles}
          onClose={() => setSelectedCategory(null)}
        />
      )}
    </section>
  );
}

