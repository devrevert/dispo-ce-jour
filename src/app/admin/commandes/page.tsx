import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { CommandesAdmin } from "./CommandesAdmin";

export default async function AdminOrdersPage() {
  await requireAdmin();
  return (
    <main className="admin-page">
      <header className="admin-topbar">
        <Link className="admin-brand" href="/admin">← Back-office</Link>
      </header>
      <section className="admin-content">
        <p className="admin-eyebrow">Ventes</p>
        <h1>Commandes</h1>
        <p className="admin-lead">Consultez les commandes et suivez leur préparation, expédition et livraison.</p>
        <CommandesAdmin />
      </section>
    </main>
  );
}
