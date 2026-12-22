"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useEffect } from "react";

interface HeaderProps {
  onSearch?: (query: string) => void;
}

export function Header({ onSearch }: HeaderProps) {
  const [query, setQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const updateCartCount = () => {
      setCartCount(Number(window.localStorage.getItem("dj-cart-count")) || 0);
    };
    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    window.addEventListener("dj-cart-update", updateCartCount);
    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("dj-cart-update", updateCartCount);
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const value = query.trim();
    if (onSearch) {
      onSearch(value);
    } else if (value) {
      router.push(`/recherche?q=${encodeURIComponent(value)}`);
    }
  };

  return (
    <header className="header" id="header">
      <Link className="logo" href="/" aria-label="DispoceJour.fr, accueil">
        <Image
          className="logo-image"
          src="/images/dispocejour-wordmark.png"
          alt=""
          width={768}
          height={768}
          priority
        />
      </Link>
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
      <div className="icons" aria-label="Mon espace">
        <Link href="/favoris" aria-label="Favoris"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z"/></svg></Link>
        <Link href="/panier" aria-label="Panier" data-n={cartCount || undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg></Link>
        <Link href="/compte" aria-label="Mon compte"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg></Link>
      </div>
    </header>
  );
}
