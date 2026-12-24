"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

interface Category {
  id: number;
  nom: string;
  actif: boolean;
}

interface Product {
  id: number;
  reference: string;
  designation: string;
  description: string | null;
  categorie_id: number | null;
  categorie: string | null;
  prix_ht: string | number;
  prix_ttc: string | number | null;
  taux_tva: string | number | null;
  stock: number;
  actif: boolean;
  image_url: string | null;
  image_alt: string | null;
  autoriser_reapprovisionnement: boolean;
  max_reapprovisionnement: number | null;
  est_populaire: boolean;
  est_nouveaute: boolean;
  est_destockage: boolean;
  est_bon_plan: boolean;
  prix_barre_ttc: string | number | null;
}

interface ProductForm {
  reference: string;
  designation: string;
  categorieId: string;
  description: string;
  prixTtc: string;
  prixBarreTtc: string;
  tauxTva: string;
  stock: string;
  imageUrl: string;
  imageAlt: string;
  autoriserReapprovisionnement: boolean;
  maxReapprovisionnement: string;
  estPopulaire: boolean;
  estNouveaute: boolean;
  estDestockage: boolean;
  estBonPlan: boolean;
}

const emptyForm: ProductForm = {
  reference: "",
  designation: "",
  categorieId: "",
  description: "",
  prixTtc: "",
  prixBarreTtc: "",
  tauxTva: "",
  stock: "0",
  imageUrl: "",
  imageAlt: "",
  autoriserReapprovisionnement: false,
  maxReapprovisionnement: "",
  estPopulaire: false,
  estNouveaute: false,
  estDestockage: false,
  estBonPlan: false,
};

const currency = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

export function ProduitsAdmin() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [productResponse, categoryResponse] = await Promise.all([
        fetch("/api/admin/produits"),
        fetch("/api/admin/categories"),
      ]);
      const productData = await productResponse.json();
      const categoryData = await categoryResponse.json();
      if (!productResponse.ok || !categoryResponse.ok) {
        throw new Error(productData.error ?? categoryData.error ?? "Impossible de charger le catalogue.");
      }
      setProducts(productData.produits);
      setCategories(categoryData.categories);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Impossible de charger le catalogue.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  function editProduct(product: Product) {
    setSelectedId(product.id);
    setForm({
      reference: product.reference,
      designation: product.designation,
      categorieId: product.categorie_id?.toString() ?? "",
      description: product.description ?? "",
      prixTtc: product.prix_ttc === null ? "" : String(product.prix_ttc),
      prixBarreTtc: product.prix_barre_ttc === null ? "" : String(product.prix_barre_ttc),
      tauxTva: product.taux_tva === null ? "" : String(product.taux_tva),
      stock: String(product.stock),
      imageUrl: product.image_url ?? "",
      imageAlt: product.image_alt ?? "",
      autoriserReapprovisionnement: product.autoriser_reapprovisionnement,
      maxReapprovisionnement: product.max_reapprovisionnement?.toString() ?? "",
      estPopulaire: product.est_populaire,
      estNouveaute: product.est_nouveaute,
      estDestockage: product.est_destockage,
      estBonPlan: product.est_bon_plan,
    });
    setNotice("");
  }

  async function saveProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(selectedId ? `/api/admin/produits/${selectedId}` : "/api/admin/produits", {
        method: selectedId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, actif: true }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Le produit n’a pas pu être enregistré.");
      setForm(emptyForm);
      setSelectedId(null);
      setNotice(selectedId ? "Produit mis à jour." : "Produit créé.");
      await load();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Le produit n’a pas pu être enregistré.");
    } finally {
      setSaving(false);
    }
  }

  async function archiveProduct(product: Product) {
    if (!window.confirm(`Archiver « ${product.designation} » ?`)) return;
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/admin/produits/${product.id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Le produit n’a pas pu être archivé.");
      setNotice("Produit archivé.");
      if (selectedId === product.id) {
        setSelectedId(null);
        setForm(emptyForm);
      }
      await load();
    } catch (archiveError) {
      setError(archiveError instanceof Error ? archiveError.message : "Le produit n’a pas pu être archivé.");
    }
  }

  return (
    <div className="admin-workspace">
      <form className="admin-form" onSubmit={saveProduct}>
        <h2>{selectedId ? "Modifier le produit" : "Ajouter un produit"}</h2>
        <div className="admin-form-grid">
          <label>Référence<input maxLength={80} onChange={(event) => setForm({ ...form, reference: event.target.value })} required value={form.reference} /></label>
          <label>Désignation<input maxLength={255} onChange={(event) => setForm({ ...form, designation: event.target.value })} required value={form.designation} /></label>
          <label>Catégorie
            <select onChange={(event) => setForm({ ...form, categorieId: event.target.value })} value={form.categorieId}>
              <option value="">Sans catégorie</option>
              {categories.filter((category) => category.actif).map((category) => (
                <option key={category.id} value={category.id}>{category.nom}</option>
              ))}
            </select>
          </label>
          <label>Prix TTC (€)<input min="0" onChange={(event) => setForm({ ...form, prixTtc: event.target.value })} required step="0.01" type="number" value={form.prixTtc} /></label>
          <label>Prix de référence TTC (€)<input min="0" onChange={(event) => setForm({ ...form, prixBarreTtc: event.target.value })} step="0.01" type="number" value={form.prixBarreTtc} /></label>
          <label>TVA (%)<input min="0" max="100" onChange={(event) => setForm({ ...form, tauxTva: event.target.value })} required step="0.01" type="number" value={form.tauxTva} /></label>
          <label>Stock<input min="0" onChange={(event) => setForm({ ...form, stock: event.target.value })} required step="1" type="number" value={form.stock} /></label>
          <label className="admin-form-wide">URL de la photo (HTTPS ou image locale)
            <input maxLength={2048} onChange={(event) => setForm({ ...form, imageUrl: event.target.value })} placeholder="https://… ou /images/…" value={form.imageUrl} />
          </label>
          <label className="admin-form-wide">Texte alternatif de la photo
            <input maxLength={255} onChange={(event) => setForm({ ...form, imageAlt: event.target.value })} value={form.imageAlt} />
          </label>
          <label className="admin-checkbox"><input checked={form.estPopulaire} onChange={(event) => setForm({ ...form, estPopulaire: event.target.checked })} type="checkbox" /> Mettre en avant comme populaire</label>
          <label className="admin-checkbox"><input checked={form.estNouveaute} onChange={(event) => setForm({ ...form, estNouveaute: event.target.checked })} type="checkbox" /> Afficher comme nouveauté</label>
          <label className="admin-checkbox"><input checked={form.estDestockage} onChange={(event) => setForm({ ...form, estDestockage: event.target.checked })} type="checkbox" /> Afficher dans le déstockage</label>
          <label className="admin-checkbox"><input checked={form.estBonPlan} onChange={(event) => setForm({ ...form, estBonPlan: event.target.checked })} type="checkbox" /> Afficher dans les bons plans</label>
          <label className="admin-checkbox admin-form-wide">
            <input checked={form.autoriserReapprovisionnement} onChange={(event) => setForm({ ...form, autoriserReapprovisionnement: event.target.checked })} type="checkbox" />
            Autoriser les commandes de réapprovisionnement si le stock est nul
          </label>
          {form.autoriserReapprovisionnement && (
            <label>Quantité maximale à réapprovisionner (optionnelle)
              <input min="1" onChange={(event) => setForm({ ...form, maxReapprovisionnement: event.target.value })} step="1" type="number" value={form.maxReapprovisionnement} />
            </label>
          )}
          <label className="admin-form-wide">Description<textarea maxLength={10000} onChange={(event) => setForm({ ...form, description: event.target.value })} rows={3} value={form.description} /></label>
        </div>
        <div className="admin-actions">
          <button disabled={saving} type="submit">{saving ? "Enregistrement…" : selectedId ? "Enregistrer les modifications" : "Créer le produit"}</button>
          {selectedId && <button className="admin-secondary" onClick={() => { setSelectedId(null); setForm(emptyForm); }} type="button">Annuler</button>}
        </div>
        <p className="admin-hint">Le prix TTC est saisi ici ; le prix HT est calculé avec le taux de TVA. Renseignez un prix de référence uniquement s’il est justifié. Si le stock est nul, le produit est masqué sauf si le réapprovisionnement est explicitement autorisé.</p>
        {notice && <p className="admin-notice" role="status">{notice}</p>}
        {error && <p className="admin-error" role="alert">{error}</p>}
      </form>
      <section className="admin-table-card">
        <h2>Catalogue ({products.length})</h2>
        {loading ? <p>Chargement…</p> : (
          <div className="admin-table-scroll">
            <table className="admin-table">
              <thead><tr><th>Référence</th><th>Produit</th><th>Catégorie</th><th>Prix TTC</th><th>Stock</th><th>Disponibilité</th><th>État</th><th>Actions</th></tr></thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.reference}</td>
                    <td>{product.designation}</td>
                    <td>{product.categorie ?? "—"}</td>
                    <td>{currency.format(Number(product.prix_ttc))}</td>
                    <td>{product.stock}</td>
                    <td>{product.stock > 0 ? "En stock" : product.autoriser_reapprovisionnement ? "Sur commande" : "Masqué"}</td>
                    <td>{product.actif ? "Actif" : "Archivé"}</td>
                    <td>
                      <div className="admin-row-actions">
                        <button className="admin-secondary" onClick={() => editProduct(product)} type="button">Modifier</button>
                        {product.actif && <button className="admin-danger" onClick={() => void archiveProduct(product)} type="button">Archiver</button>}
                      </div>
                    </td>
                  </tr>
                ))}
                {!products.length && <tr><td colSpan={8}>Aucun produit dans la base.</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
