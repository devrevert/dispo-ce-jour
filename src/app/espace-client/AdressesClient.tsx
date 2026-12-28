"use client";

import { FormEvent, useState } from "react";

export interface CustomerAddress {
  id: string;
  nom: string;
  adresse_1: string;
  adresse_2: string | null;
  code_postal: string;
  ville: string;
  pays: string;
  telephone: string | null;
  est_facturation: boolean;
  est_livraison: boolean;
}

interface AddressForm {
  nom: string;
  adresse1: string;
  adresse2: string;
  codePostal: string;
  ville: string;
  pays: string;
  telephone: string;
  estFacturation: boolean;
  estLivraison: boolean;
}

const emptyForm: AddressForm = {
  nom: "",
  adresse1: "",
  adresse2: "",
  codePostal: "",
  ville: "",
  pays: "FR",
  telephone: "",
  estFacturation: true,
  estLivraison: true,
};

function toForm(address: CustomerAddress): AddressForm {
  return {
    nom: address.nom,
    adresse1: address.adresse_1,
    adresse2: address.adresse_2 ?? "",
    codePostal: address.code_postal,
    ville: address.ville,
    pays: address.pays,
    telephone: address.telephone ?? "",
    estFacturation: address.est_facturation,
    estLivraison: address.est_livraison,
  };
}

export function AdressesClient({ initialAddresses }: { initialAddresses: CustomerAddress[] }) {
  const [addresses, setAddresses] = useState(initialAddresses);
  const [form, setForm] = useState(emptyForm);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadAddresses() {
    const response = await fetch("/api/clients/adresses");
    const result = await response.json();
    if (!response.ok) throw new Error(result.error ?? "Impossible de charger les adresses.");
    setAddresses(result.adresses);
  }

  async function saveAddress(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(selectedId ? `/api/clients/adresses/${selectedId}` : "/api/clients/adresses", {
        method: selectedId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "L’adresse n’a pas pu être enregistrée.");
      setForm(emptyForm);
      setSelectedId(null);
      setNotice(selectedId ? "Adresse mise à jour." : "Adresse ajoutée.");
      await loadAddresses();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "L’adresse n’a pas pu être enregistrée.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteAddress(address: CustomerAddress) {
    if (!window.confirm(`Supprimer l’adresse de ${address.nom} ?`)) return;
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/clients/adresses/${address.id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "L’adresse n’a pas pu être supprimée.");
      if (selectedId === address.id) {
        setSelectedId(null);
        setForm(emptyForm);
      }
      setNotice("Adresse supprimée.");
      await loadAddresses();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "L’adresse n’a pas pu être supprimée.");
    }
  }

  function updateForm<K extends keyof AddressForm>(key: K, value: AddressForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="customer-addresses">
      <section className="admin-table-card">
        <h2>Mes adresses ({addresses.length})</h2>
        {addresses.length === 0 ? <p>Aucune adresse enregistrée.</p> : (
          <div className="customer-address-list">
            {addresses.map((address) => (
              <article className="customer-address-card" key={address.id}>
                <strong>{address.nom}</strong>
                <span>{address.adresse_1}</span>
                {address.adresse_2 && <span>{address.adresse_2}</span>}
                <span>{address.code_postal} {address.ville} · {address.pays}</span>
                {address.telephone && <span>{address.telephone}</span>}
                <span className="customer-address-tags">
                  {address.est_facturation && "Facturation"}
                  {address.est_facturation && address.est_livraison && " · "}
                  {address.est_livraison && "Livraison"}
                </span>
                <div className="admin-row-actions">
                  <button className="admin-secondary" onClick={() => { setSelectedId(address.id); setForm(toForm(address)); setNotice(""); }} type="button">Modifier</button>
                  <button className="admin-danger" onClick={() => void deleteAddress(address)} type="button">Supprimer</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <form className="admin-form" onSubmit={saveAddress}>
        <h2>{selectedId ? "Modifier une adresse" : "Ajouter une adresse"}</h2>
        <div className="admin-form-grid">
          <label>Nom du destinataire<input autoComplete="name" maxLength={180} onChange={(event) => updateForm("nom", event.target.value)} required value={form.nom} /></label>
          <label>Téléphone<input autoComplete="tel" maxLength={40} onChange={(event) => updateForm("telephone", event.target.value)} value={form.telephone} /></label>
          <label className="admin-form-wide">Adresse<input autoComplete="address-line1" maxLength={255} onChange={(event) => updateForm("adresse1", event.target.value)} required value={form.adresse1} /></label>
          <label className="admin-form-wide">Complément<input autoComplete="address-line2" maxLength={255} onChange={(event) => updateForm("adresse2", event.target.value)} value={form.adresse2} /></label>
          <label>Code postal<input autoComplete="postal-code" maxLength={20} onChange={(event) => updateForm("codePostal", event.target.value)} required value={form.codePostal} /></label>
          <label>Ville<input autoComplete="address-level2" maxLength={120} onChange={(event) => updateForm("ville", event.target.value)} required value={form.ville} /></label>
          <label>Code pays (ISO 3166-1 alpha-2)<input autoComplete="country" maxLength={2} onChange={(event) => updateForm("pays", event.target.value.toUpperCase())} required value={form.pays} /></label>
          <label className="admin-checkbox"><input checked={form.estFacturation} onChange={(event) => updateForm("estFacturation", event.target.checked)} type="checkbox" /> Adresse de facturation</label>
          <label className="admin-checkbox"><input checked={form.estLivraison} onChange={(event) => updateForm("estLivraison", event.target.checked)} type="checkbox" /> Adresse de livraison</label>
        </div>
        <div className="admin-actions">
          <button disabled={saving} type="submit">{saving ? "Enregistrement…" : selectedId ? "Enregistrer les modifications" : "Ajouter l’adresse"}</button>
          {selectedId && <button className="admin-secondary" onClick={() => { setSelectedId(null); setForm(emptyForm); }} type="button">Annuler</button>}
        </div>
        {notice && <p className="admin-notice" role="status">{notice}</p>}
        {error && <p className="admin-error" role="alert">{error}</p>}
      </form>
    </div>
  );
}
