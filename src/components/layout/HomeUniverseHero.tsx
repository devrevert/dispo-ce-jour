import Image from "next/image";
import Link from "next/link";
import { STORE_UNIVERSES } from "@/lib/category-navigation";
import styles from "./HomeUniverseHero.module.css";

export function HomeUniverseHero() {
  const [electricity, locksmithing, fixings] = STORE_UNIVERSES;

  return (
    <section className={styles.hero} id="hero" aria-labelledby="universe-heading">
      <div className={styles.intro}>
        <p className={styles.eyebrow}>DispoceJour.fr</p>
        <h1 id="universe-heading">Choisissez votre univers</h1>
      </div>

      <div className={styles.primaryGrid}>
        {[electricity, locksmithing].map((universe) => (
          <Link className={styles.primaryCard} href={universe.href} key={universe.slug}>
            <Image
              src={universe.image}
              alt=""
              fill
              priority
              sizes="(max-width: 760px) 100vw, 50vw"
              className={styles.image}
            />
            <span className={styles.scrim} aria-hidden="true" />
            <span className={styles.cardContent}>
              <span className={styles.cardLabel}>Univers</span>
              <strong>{universe.label}</strong>
              <span className={styles.description}>{universe.description}</span>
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
