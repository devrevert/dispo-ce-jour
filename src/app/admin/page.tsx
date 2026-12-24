import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { Deconnexion } from "./Deconnexion";

const adminSections = [
  { href: "/admin/produits", title: "Produits", description: "Créer, modifier et archiver les articles.", available: true },
  { href: "/admin/categories", title: "Catégories", description: "Organiser les rayons du catalogue.", available: true },
  { href: "/admin/commandes", title: "Commandes", description: "Suivre la préparation, l’expédition et la livraison.", available: true },
  { href: "/admin/contenu", title: "Contenu du site", description: "Gérer les pages d’information publiées.", available: true },
];

export default async function AdminDashboardPage() {
  const user = await requireAdmin();

  return (
    <main className="admin-page">
      <header className="admin-topbar">
        <Link className="admin-brand" href="/">DispoceJour.fr</Link>
        <div className="admin-user">
          <span>{user.nom}</span>
          <Deconnexion />
        </div>
      </header>
      <section className="admin-content">
        <p className="admin-eyebrow">Administration</p>
        <h1>Bonjour {user.nom}</h1>
        <p className="admin-lead">Gérez le catalogue et les opérations de la boutique.</p>
        <div className="admin-cards">
          {adminSections.map((section) => {
            const content = (
              <>
                <h2>{section.title}</h2>
                <p>{section.description}</p>
                <span>{section.available ? "Ouvrir →" : "À venir"}</span>
              </>
            );
            return section.available && section.href
              ? <Link className="admin-card" href={section.href} key={section.title}>{content}</Link>
              : <article className="admin-card coming-soon" key={section.title}>{content}</article>;
          })}
        </div>
      </section>
    </main>
  );
}
