import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { ProduitsAdmin } from "./ProduitsAdmin";

export default async function AdminProductsPage() {
  await requireAdmin();
  return (
    <main className="admin-page">
      <header className="admin-topbar">
        <Link className="admin-brand" href="/admin">← Back-office</Link>
      </header>
      <section className="admin-content">
        <p className="admin-eyebrow">Catalogue</p>
        <h1>Produits</h1>
        <p className="admin-lead">Gérez les références, les prix et les niveaux de stock.</p>
        <ProduitsAdmin />
      </section>
    </main>
  );
}
