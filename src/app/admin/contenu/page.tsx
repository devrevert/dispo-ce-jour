import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { ContenuAdmin } from "./ContenuAdmin";

export default async function AdminContentPage() {
  await requireAdmin();
  return (
    <main className="admin-page">
      <header className="admin-topbar">
        <Link className="admin-brand" href="/admin">← Back-office</Link>
      </header>
      <section className="admin-content">
        <p className="admin-eyebrow">Site</p>
        <h1>Contenu des pages</h1>
        <p className="admin-lead">Modifiez les pages d’information. Les brouillons ne sont pas visibles des visiteurs.</p>
        <ContenuAdmin />
      </section>
    </main>
  );
}
