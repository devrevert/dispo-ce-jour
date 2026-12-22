"use client";

import { useState, type FormEvent } from "react";

interface HeaderProps {
  onSearch?: (query: string) => void;
}

export function Header({ onSearch }: HeaderProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch?.(query.trim());
  };

  return (
    <header className="header" id="header">
      <a className="logo" href="#" aria-label="DispoceJour.fr, accueil">
        <svg viewBox="0 0 44 48" aria-hidden="true">
          <path d="M13 20V12a9 9 0 0 1 18 0v4" fill="none" stroke="#B8B8B8" strokeWidth="6"/>
          <rect x="4" y="20" width="36" height="26" fill="#FFC800" stroke="#000" strokeWidth="2"/>
          <polygon points="40,28 40,46 22,46" fill="#000"/>
        </svg>
        <span><b>Dispo<small>ce</small><i>Jour</i>.fr</b><em>Quincaillerie · Serrurerie · Électricité</em></span>
      </a>
      <form className="search" role="search" onSubmit={handleSubmit}>
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/></svg>
        <input
          type="search"
          placeholder="Je recherche ce qui est dispo ce jour …"
          aria-label="Rechercher un produit"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit">Chercher</button>
      </form>
      <div className="icons">
        <a href="#page-compte" aria-label="Favoris"><svg viewBox="0 0 24 24"><path d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.700-8 11-8 11z"/></svg></a>
        <a href="#page-compte" aria-label="Mon compte"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7"/></svg></a>
        <a href="#panier" aria-label="Panier"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg></a>
      </div>
    </header>
  );
}
