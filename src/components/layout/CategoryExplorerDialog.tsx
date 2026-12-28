"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { getCategoryImage } from "@/lib/category-navigation";
import styles from "./CategoryExplorerDialog.module.css";

export interface CategoryExplorerTile {
  label: string;
  href: string;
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
          <p className={styles.eyebrow}>Explorer la catégorie</p>
          <h2 id="category-explorer-title">{title}</h2>
          <p className={styles.description}>Choisissez la sous-catégorie qui correspond à votre besoin.</p>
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

      <div className={styles.grid}>
        {tiles.map((tile) => {
          const image = getCategoryImage(tile.href.split("/").pop() ?? "");
          return (
            <Link className={styles.tile} href={tile.href} key={tile.href} onClick={onClose}>
              {image && <Image alt="" className={styles.image} fill sizes="(max-width: 680px) 50vw, 280px" src={image} />}
              <span aria-hidden="true" className={styles.scrim} />
              <span className={styles.label}>{tile.label}</span>
              <span aria-hidden="true" className={styles.arrow}>↗</span>
            </Link>
          );
        })}
      </div>

      <footer className={styles.footer}>
        <Link className={styles.all} href={categoryHref} onClick={onClose}>
          Voir toute la catégorie
          <span aria-hidden="true">→</span>
        </Link>
      </footer>
    </dialog>
  );
}
