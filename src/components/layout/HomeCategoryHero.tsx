import Image from "next/image";
import Link from "next/link";
import { STORE_CATEGORIES } from "@/lib/category-navigation";
import styles from "./HomeCategoryHero.module.css";

export function HomeCategoryHero() {
  const [electricity, locksmithing, fixings] = STORE_CATEGORIES;

  return (
    <section className={styles.hero} id="hero" aria-labelledby="categories-heading">
      <div className={styles.intro}>
        <p className={styles.eyebrow}>DispoceJour.fr</p>
        <h1 id="categories-heading">Choisissez votre catégorie</h1>
      </div>

      <div className={styles.primaryGrid}>
        {[electricity, locksmithing].map((category) => (
          <Link className={styles.primaryCard} href={category.href} key={category.slug}>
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
          </Link>
        ))}
      </div>

      <Link className={styles.secondaryCard} href={fixings.href}>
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
      </Link>
    </section>
  );
}

