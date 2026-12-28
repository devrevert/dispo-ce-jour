"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const PRIMARY_LINKS = [
  { href: "/catalogue", label: "Catalogue" },
  { href: "/catalogue/electricite", label: "Électricité" },
  { href: "/catalogue/quincaillerie-serrurerie", label: "Serrurerie" },
  { href: "/catalogue/visserie-consommables", label: "Visserie & Consommables" },
  { href: "/conseils", label: "Conseils et guides" },
  { href: "/services", label: "Services" },
] as const;

const MOBILE_BREAKPOINT = "(max-width: 860px)";

export function PrimaryNav() {
  const [menuClosed, setMenuClosed] = useState(true);
  const [menuCollapsed, setMenuCollapsed] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (window.matchMedia(MOBILE_BREAKPOINT).matches) {
        if (y > 120 && y > lastY) setMenuClosed(true);
        setMenuCollapsed(false);
      } else if (y > 120 && y > lastY) {
        setMenuCollapsed(true);
      } else if (y < lastY - 8 || y < 80) {
        setMenuCollapsed(false);
      }
      lastY = y;
    };
    const onResize = () => {
      if (window.matchMedia(MOBILE_BREAKPOINT).matches) setMenuCollapsed(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className={`menu ${menuClosed ? "is-closed" : "is-open"}${menuCollapsed ? " is-collapsed" : ""}`}>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuClosed ? "Ouvrir le menu" : "Fermer le menu"}
        aria-controls="primary-menu"
        aria-expanded={!menuClosed}
        onClick={() => setMenuClosed((closed) => !closed)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={menuClosed ? "M3 6h18M3 12h18M3 18h18" : "M6 6l12 12M18 6 6 18"} />
        </svg>
      </button>
      {!menuClosed && (
        <button className="menu-backdrop" type="button" aria-label="Fermer le menu" onClick={() => setMenuClosed(true)} />
      )}
      <nav id="primary-menu" aria-label="Navigation principale" onClick={() => setMenuClosed(true)}>
        {PRIMARY_LINKS.map((link) => (
          <Link href={link.href} key={link.href}>{link.label}</Link>
        ))}
      </nav>
    </div>
  );
}
