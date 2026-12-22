"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

interface ProduitDemo {
  id: number;
  nom: string;
  categorie: string;
  univers: "pro" | "particulier";
  prix: number;
  prixBarre?: number;
  badge?: string;
  dispo: string;
}

const TILES_PRO = [
  { label: "Appareillage", cls: "i1", href: "#catalogue" },
  { label: "Câbles & gaines", cls: "i2", href: "#catalogue" },
  { label: "Tableaux", cls: "i3", href: "#catalogue" },
  { label: "Éclairage pro", cls: "i4", href: "#catalogue" },
  { label: "Sécurité", cls: "i5", href: "#catalogue" },
  { label: "Outillage", cls: "i6", href: "#catalogue" },
  { label: "Réseaux", cls: "i7", href: "#catalogue" },
];

const TILES_PART = [
  { label: "Lampes", cls: "i8", href: "#catalogue" },
  { label: "Ampoules LED", cls: "i9", href: "#catalogue" },
  { label: "Suspensions", cls: "i10", href: "#catalogue" },
  { label: "Extérieur", cls: "i11", href: "#catalogue" },
  { label: "Prises & USB", cls: "i12", href: "#catalogue" },
  { label: "Domotique", cls: "i13", href: "#catalogue" },
  { label: "Accessoires", cls: "i2", href: "#catalogue" },
];

const PRODUITS_DEMO: ProduitDemo[] = [
  {
    id: 1,
    nom: "Disjoncteur PH/N 16A courbe C",
    categorie: "Tableaux",
    univers: "pro",
    prix: 24.9,
    prixBarre: 31.5,
    badge: "-20%",
    dispo: "En stock agence",
  },
  {
    id: 2,
    nom: "Couronne R2V 3G2.5mm² — 100m",
    categorie: "Câbles & gaines",
    univers: "pro",
    prix: 149.0,
    dispo: "Disponible aujourd'hui",
  },
  {
    id: 3,
    nom: "Ampoule LED E27 12W 2700K (lot de 3)",
    categorie: "Ampoules LED",
    univers: "particulier",
    prix: 14.5,
    prixBarre: 19.9,
    badge: "PROMO",
    dispo: "En stock",
  },
  {
    id: 4,
    nom: "Lampe de bureau articulée métal",
    categorie: "Lampes",
    univers: "particulier",
    prix: 49.0,
    dispo: "Retrait 2h",
  },
];

const MARQUES = [
  "Legrand",
  "Schneider Electric",
  "Hager",
  "Philips Lighting",
  "Osram",
  "Nexans",
];

export default function HomePage() {
  const [openZone, setOpenZone] = useState<"l" | "r" | null>(null);
  const [menuCollapsed, setMenuCollapsed] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [universFilter, setUniversFilter] = useState<"tous" | "pro" | "particulier">("tous");

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 120 && y > lastY) {
        setMenuCollapsed(true);
      } else if (y < lastY - 8 || y < 80) {
        setMenuCollapsed(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const produitsFiltres = PRODUITS_DEMO.filter((p) => {
    const matchUnivers = universFilter === "tous" || p.univers === universFilter;
    const matchSearch =
      !searchTerm ||
      p.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.categorie.toLowerCase().includes(searchTerm.toLowerCase());
    return matchUnivers && matchSearch;
  });

  const heroClass = [
    "hero",
    openZone === "l" ? "open-l" : "",
    openZone === "r" ? "open-r" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <Header onSearch={setSearchTerm} />

      <div className={heroClass} onMouseLeave={() => setOpenZone(null)}>
        <section
          className={`zone l ${openZone === "l" ? "is-open" : ""}`}
          onMouseEnter={() => setOpenZone("l")}
        >
          <h1 className="zt">Univers Pro</h1>
          <div className="tiles">
            {TILES_PRO.map((t) => (
              <a
                key={t.label}
                href={t.href}
                className={`tile ${t.cls}`}
                onClick={() => setUniversFilter("pro")}
              >
                <span className="name">{t.label}</span>
              </a>
            ))}
            <a
              href="#catalogue"
              className="tile all"
              onClick={() => setUniversFilter("pro")}
            >
              <span className="name">Tout le catalogue Pro</span>
            </a>
          </div>
        </section>

        <section
          className={`zone r ${openZone === "r" ? "is-open" : ""}`}
          onMouseEnter={() => setOpenZone("r")}
        >
          <h2 className="zt">Particuliers</h2>
          <div className="tiles">
            {TILES_PART.map((t) => (
              <a
                key={t.label}
                href={t.href}
                className={`tile ${t.cls}`}
                onClick={() => setUniversFilter("particulier")}
              >
                <span className="name">{t.label}</span>
              </a>
            ))}
            <a
              href="#catalogue"
              className="tile all"
              onClick={() => setUniversFilter("particulier")}
            >
              <span className="name">Tout l&apos;éclairage &amp; déco</span>
            </a>
          </div>
        </section>
      </div>

      <div className={`menu ${menuCollapsed ? "is-collapsed" : ""}`}>
        <nav aria-label="Navigation principale">
          <a href="#catalogue" onClick={() => setUniversFilter("tous")}>
            Tous les produits
          </a>
          <a href="#catalogue" onClick={() => setUniversFilter("pro")}>
            Électricité Pro
          </a>
          <a href="#catalogue" onClick={() => setUniversFilter("particulier")}>
            Lampes &amp; Ampoules
          </a>
          <a href="#marques">Marques</a>
          <a href="#promotions" className="promo">
            Promotions
          </a>
        </nav>
      </div>

      <main>
        <section id="marques">
          <h2>Marques référencées</h2>
          <div className="tags">
            {MARQUES.map((m, idx) => (
              <span key={m} className={`tag ${idx % 2 === 1 ? "serr" : ""}`}>
                {m}
              </span>
            ))}
          </div>
        </section>

        <section id="catalogue">
          <h2>Disponibles aujourd&apos;hui</h2>
          <div className="grid">
            {produitsFiltres.map((p) => (
              <article key={p.id} className="card">
                {p.badge && <span className="badge">{p.badge}</span>}
                <div className="ph">{p.categorie}</div>
                <h3>{p.nom}</h3>
                <div className="prix">
                  {p.prix.toFixed(2)} €
                  {p.prixBarre && <s>{p.prixBarre.toFixed(2)} €</s>}
                </div>
                <div className="dispo">{p.dispo}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="promotions">
          <h2>Offres &amp; lots</h2>
          <div className="grid">
            {PRODUITS_DEMO.filter((p) => p.badge).map((p) => (
              <article key={`promo-${p.id}`} className="card">
                <span className="badge">{p.badge}</span>
                <div className="ph">Lot / Promotion</div>
                <h3>{p.nom}</h3>
                <div className="prix">{p.prix.toFixed(2)} €</div>
                <div className="dispo">{p.dispo}</div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
