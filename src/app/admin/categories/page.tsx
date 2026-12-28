import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { CategoriesAdmin } from "./CategoriesAdmin";

export default async function AdminCategoriesPage() {
  await requireAdmin();
  return (
    <main className="admin-page">
      <header className="admin-topbar">
        <Link className="admin-brand" href="/admin">← Back-office</Link>
      </header>
      <section className="admin-content">
        <p className="admin-eyebrow">Catalogue</p>
        <h1>Catégories</h1>
        <p className="admin-lead">Organisez les familles visibles dans le catalogue.</p>
        <CategoriesAdmin />
      </section>
    </main>
  );
}
