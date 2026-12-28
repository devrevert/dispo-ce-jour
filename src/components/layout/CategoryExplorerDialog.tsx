"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getCategoryImage, getSubcategoryImage } from "@/lib/category-navigation";
import styles from "./CategoryExplorerDialog.module.css";

export interface CategoryExplorerTile {
  label: string;
  href: string;
  children?: readonly CategoryExplorerTile[];
}

interface CategoryExplorerDialogProps {
  title: string;
  categoryHref: string;
  tiles: readonly CategoryExplorerTile[];
  onClose: () => void;
}

export function CategoryExplorerDialog({
  title,
  categoryHref,
  tiles,
  onClose,
}: CategoryExplorerDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [activeParent, setActiveParent] = useState<CategoryExplorerTile | null>(null);
  const visibleTiles = activeParent?.children ?? tiles;
  const visibleTitle = activeParent?.label ?? title;
  const familySlug = activeParent?.href.split("/").pop() ?? "";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    closeButtonRef.current?.focus();

    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  return (
    <dialog
      aria-labelledby="category-explorer-title"
      aria-modal="true"
      className={styles.dialog}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      ref={dialogRef}
    >
      <header className={styles.header}>
        <div>
          <button
            className={styles.back}
            onClick={() => activeParent ? setActiveParent(null) : onClose()}
            type="button"
          >
            ← {activeParent ? "Retour aux familles" : "Retour"}
          </button>
          <p className={styles.eyebrow}>Explorer la catégorie</p>
          <h2 id="category-explorer-title">{visibleTitle}</h2>
          <p className={styles.description}>
            {activeParent ? "Choisissez une sous-catégorie pour afficher ses articles." : "Choisissez la famille qui correspond à votre besoin."}
          </p>
        </div>
        <button
          aria-label="Fermer la fenêtre des catégories"
          className={styles.close}
          onClick={onClose}
          ref={closeButtonRef}
          type="button"
        >
          <span aria-hidden="true">×</span>
        </button>
      </header>

      <div className={styles.grid} aria-live="polite">
        {visibleTiles.map((tile) => {
          const slug = tile.href.split("/").pop() ?? "";
          const image = activeParent ? getSubcategoryImage(familySlug, slug) : getCategoryImage(slug);
          const content = (
            <>
              {image && <Image alt="" className={styles.image} fill sizes="(max-width: 680px) 50vw, 280px" src={image} />}
              <span aria-hidden="true" className={styles.scrim} />
              <span className={styles.label}>{tile.label}</span>
              <span aria-hidden="true" className={styles.arrow}>{tile.children?.length ? "↘" : "↗"}</span>
            </>
          );

          return tile.children?.length ? (
            <button className={styles.tile} key={tile.href} onClick={() => setActiveParent(tile)} type="button">
              {content}
            </button>
          ) : (
            <Link className={styles.tile} href={tile.href} key={tile.href} onClick={onClose}>
              {content}
            </Link>
          );
        })}
      </div>

      <footer className={styles.footer}>
        <Link className={styles.all} href={activeParent?.href ?? categoryHref} onClick={onClose}>
          {activeParent ? "Voir toute cette famille" : "Voir toute la catégorie"}
          <span aria-hidden="true">→</span>
        </Link>
      </footer>
    </dialog>
  );
}
