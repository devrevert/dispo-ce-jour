"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORY_NAVIGATION_GROUPS, getCategoryImage } from "@/lib/category-navigation";

type CategoryZone = (typeof CATEGORY_NAVIGATION_GROUPS)[number]["id"];

export function CategoryNavigation() {
  const [openZone, setOpenZone] = useState<CategoryZone | null>(null);
  const [mobileOpenZone, setMobileOpenZone] = useState<CategoryZone | null>("l");

  return (
    <section
      className={`hero category-navigation${openZone ? ` open-${openZone}` : ""}`}
      aria-label="Catégories"
      onMouseLeave={() => setOpenZone(null)}
    >
      {CATEGORY_NAVIGATION_GROUPS.map((group) => (
        <section
          className={`zone ${group.id}${openZone === group.id ? " is-open" : ""}${mobileOpenZone === group.id ? " mobile-open" : ""}`}
          key={group.id}
          onMouseEnter={() => setOpenZone(group.id)}
        >
          <h2 className="zt">
            <span className="desktop-zone-title">{group.title}</span>
            <button
              className="mobile-zone-toggle"
              type="button"
              aria-expanded={mobileOpenZone === group.id}
              aria-controls={`category-tiles-${group.id}`}
              onClick={() => setMobileOpenZone((current) => current === group.id ? null : group.id)}
            >
              {group.title}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
          </h2>
          <div className="tiles" id={`category-tiles-${group.id}`}>
            {group.tiles.map((tile) => {
              const slug = tile.href.split("/").pop() ?? "";
              const image = getCategoryImage(slug);
              return (
                <Link
                  className={`tile ${tile.cls}`}
                  href={tile.href}
                  key={tile.href}
                  scroll={false}
                  style={image ? { backgroundImage: `url("${image}")` } : undefined}
                >
                  <span className="name">{tile.label}</span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </section>
  );
}
