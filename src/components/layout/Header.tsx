"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

interface HeaderProps {
  onSearch?: (query: string) => void;
}

export function Header({ onSearch }: HeaderProps) {
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState<"auto" | "light" | "dark">("auto");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch?.(query.trim());
  };

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <header className="header">
      <Link href="/" className="logo" aria-label="DispoceJour.fr Accueil">
        <svg viewBox="0 0 44 48" aria-hidden="true">
          <rect x="4" y="4" width="36" height="40" rx="6" fill="#FFC800" />
          <path
            d="M25 10L14 26h9l-2 12 11-16h-9l2-12z"
            fill="#0C1012"
          />
        </svg>
        <span>
          <b>
            Dispo<small>ce</small><i>Jour</i>
          </b>
          <em>Stock &amp; matériel en direct</em>
        </span>
      </Link>

      <form className="search" onSubmit={handleSubmit} role="search">
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            onSearch?.(e.target.value);
          }}
          placeholder="Référence, câble, disjoncteur, LED..."
          aria-label="Rechercher un produit"
        />
        <button type="submit">Chercher</button>
      </form>

      <div className="icons">
        <button
          type="button"
          onClick={toggleTheme}
          title="Basculer thème clair/sombre"
          aria-label="Basculer thème clair/sombre"
          style={{
            background: "transparent",
            border: 0,
            cursor: "pointer",
            width: 46,
            height: 46,
            display: "grid",
            placeItems: "center",
            borderRadius: 12,
            color: "#FFC800",
            fontWeight: 900,
          }}
        >
          {theme === "dark" ? "☀" : "☾"}
        </button>
        <Link href="#catalogue" aria-label="Catalogue">
          <svg viewBox="0 0 24 24">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
        </Link>
        <Link href="#promotions" aria-label="Promotions">
          <svg viewBox="0 0 24 24">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
            <circle cx="7" cy="7" r="1.5" />
          </svg>
        </Link>
      </div>
    </header>
  );
}
