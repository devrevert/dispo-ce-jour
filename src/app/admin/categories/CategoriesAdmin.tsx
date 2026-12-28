"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

interface Category {
  id: number;
  nom: string;
  slug: string;
  univers: "commun" | "pro" | "particulier";
  parent_id: number | null;
  parent: string | null;
  ordre_affichage: number;
  actif: boolean;
}

interface CategoryForm {
  nom: string;
  slug: string;
  univers: Category["univers"];
  parentId: string;
  ordre: string;
}

const emptyForm: CategoryForm = {
  nom: "",
  slug: "",
  univers: "commun",
  parentId: "",
  ordre: "0",
};

export function CategoriesAdmin() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<CategoryForm>(emptyForm);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/categories");
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Impossible de charger les catégories.");
      setCategories(result.categories);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Impossible de charger les catégories.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  function editCategory(category: Category) {
    setSelectedId(category.id);
    setForm({
      nom: category.nom,
      slug: category.slug,
      univers: category.univers,
      parentId: category.parent_id?.toString() ?? "",
      ordre: String(category.ordre_affichage),
    });
    setNotice("");
  }

  async function saveCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(selectedId ? `/api/admin/categories/${selectedId}` : "/api/admin/categories", {
        method: selectedId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "La catégorie n’a pas pu être enregistrée.");
      setForm(emptyForm);
      setSelectedId(null);
      setNotice(selectedId ? "Catégorie mise à jour." : "Catégorie créée.");
      await load();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "La catégorie n’a pas pu être enregistrée.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleCategory(category: Category) {
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/admin/categories/${category.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: category.nom,
          slug: category.slug,
          univers: category.univers,
          parentId: category.parent_id,
          ordre: category.ordre_affichage,
          actif: !category.actif,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "L’état de la catégorie n’a pas pu changer.");
      setNotice(category.actif ? "Catégorie désactivée." : "Catégorie réactivée.");
      await load();
    } catch (toggleError) {
      setError(toggleError instanceof Error ? toggleError.message : "L’état de la catégorie n’a pas pu changer.");
    }
  }

  return (
    <div className="admin-workspace">
      <form className="admin-form" onSubmit={saveCategory}>
        <h2>{selectedId ? "Modifier la catégorie" : "Ajouter une catégorie"}</h2>
        <div className="admin-form-grid">
          <label>Nom<input maxLength={120} onChange={(event) => setForm({ ...form, nom: event.target.value })} required value={form.nom} /></label>
          <label>Slug<input maxLength={120} onChange={(event) => setForm({ ...form, slug: event.target.value })} placeholder="généré depuis le nom" value={form.slug} /></label>
          <label>Catégorie
            <select onChange={(event) => setForm({ ...form, univers: event.target.value as Category["univers"] })} value={form.univers}>
              <option value="commun">Commun</option>
              <option value="pro">Professionnel</option>
              <option value="particulier">Particulier</option>
            </select>
          </label>
          <label>Catégorie parente
            <select onChange={(event) => setForm({ ...form, parentId: event.target.value })} value={form.parentId}>
              <option value="">Aucune</option>
              {categories.filter((category) => category.id !== selectedId).map((category) => (
                <option key={category.id} value={category.id}>{category.nom}</option>
              ))}
            </select>
          </label>
          <label>Ordre d’affichage<input onChange={(event) => setForm({ ...form, ordre: event.target.value })} step="1" type="number" value={form.ordre} /></label>
        </div>
        <div className="admin-actions">
          <button disabled={saving} type="submit">{saving ? "Enregistrement…" : selectedId ? "Enregistrer les modifications" : "Créer la catégorie"}</button>
          {selectedId && <button className="admin-secondary" onClick={() => { setSelectedId(null); setForm(emptyForm); }} type="button">Annuler</button>}
        </div>
        {notice && <p className="admin-notice" role="status">{notice}</p>}
        {error && <p className="admin-error" role="alert">{error}</p>}
      </form>
      <section className="admin-table-card">
        <h2>Catégories ({categories.length})</h2>
        {loading ? <p>Chargement…</p> : (
          <div className="admin-table-scroll">
            <table className="admin-table">
              <thead><tr><th>Nom</th><th>Slug</th><th>Catégorie</th><th>Parente</th><th>État</th><th>Actions</th></tr></thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id}>
                    <td>{category.nom}</td><td>{category.slug}</td><td>{category.univers}</td><td>{category.parent ?? "—"}</td>
                    <td>{category.actif ? "Active" : "Désactivée"}</td>
                    <td><div className="admin-row-actions">
                      <button className="admin-secondary" onClick={() => editCategory(category)} type="button">Modifier</button>
                      <button className="admin-secondary" onClick={() => void toggleCategory(category)} type="button">{category.actif ? "Désactiver" : "Réactiver"}</button>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
