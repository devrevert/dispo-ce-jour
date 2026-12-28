"use client";

import { useRouter } from "next/navigation";

export function SmartSearchBanner() {
  const router = useRouter();

  return (
    <section className="xfint" id="services" aria-label="Recherche intelligente">
      <div className="xfband">
        <div className="xfcopy">
          <p className="xfkicker">RECHERCHE INTELLIGENTE</p>
          <h2>Vous ne savez pas par où commencer&nbsp;?</h2>
          <p className="xfdesc">
            Choisissez votre catégorie, précisez votre besoin et laissez le guide vous orienter. Pas besoin de connaître la référence.
          </p>
        </div>
        <button className="xgo xfmagic" type="button" onClick={() => router.push("/recherche-guide")}>
          <span className="xfmagic-icon" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none">
              <circle cx="21" cy="21" r="12" />
              <path d="m30 30 10 10M21 15v12M15 21h12M35 7v7M31.5 10.5h7" />
            </svg>
          </span>
          <span className="xfmagic-copy">
            <strong>Trouver mon produit</strong>
            <small>Répondre à quelques questions</small>
          </span>
          <span className="xfmagic-arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
