"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORY_NAVIGATION_GROUPS_V2, getCategoryImage } from "@/lib/category-navigation";
import styles from "./CategoryNavigation.module.css";

type CategoryZone = (typeof CATEGORY_NAVIGATION_GROUPS_V2)[number]["id"];

export function CategoryNavigation() {
  const [mobileOpenZone, setMobileOpenZone] = useState<CategoryZone | null>("l");

  return (
    <nav className={styles.navigation} aria-label="Parcourir les catégories">
      {CATEGORY_NAVIGATION_GROUPS_V2.map((group) => (
        <section className={styles.group} key={group.id}>
          <div className={styles.heading}>
            <h2>{group.title}</h2>
            <button
              className={styles.toggle}
              type="button"
              aria-expanded={mobileOpenZone === group.id}
              aria-controls={`category-tiles-${group.id}`}
              onClick={() => setMobileOpenZone((current) => current === group.id ? null : group.id)}
            >
              {mobileOpenZone === group.id ? "Réduire" : "Voir les familles"}
            </button>
          </div>
          <div className={`${styles.tiles}${mobileOpenZone === group.id ? ` ${styles.expanded}` : ""}`} id={`category-tiles-${group.id}`}>
            {group.tiles.map((tile) => {
              const slug = tile.href.split("/").pop() ?? "";
              const image = getCategoryImage(slug);
              return (
                <Link
                  className={styles.tile}
                  href={tile.href}
                  key={tile.href}
                  style={image ? { backgroundImage: `linear-gradient(0deg, #0d1117d9, #0d111729), url("${image}")` } : undefined}
                >
                  {tile.label}
                  <span aria-hidden="true">→</span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </nav>
  );
}
