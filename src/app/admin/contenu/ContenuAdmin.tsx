"use client";

import { useCallback, useEffect, useState } from "react";
import { EDITABLE_SITE_PAGES } from "@/lib/site-content-contract";

interface SitePage {
  slug: string;
  titre: string;
  contenu: {
    notice: string | null;
    paragraphs: string[];
  };
  publie: boolean;
}

const PAGE_TITLES = Object.fromEntries(EDITABLE_SITE_PAGES.map((page) => [page.slug, page.label]));

export function ContenuAdmin() {
  const [pages, setPages] = useState<SitePage[]>([]);
  const [selectedSlug, setSelectedSlug] = useState<string>(EDITABLE_SITE_PAGES[0].slug);
  const [titre, setTitre] = useState<string>(PAGE_TITLES[EDITABLE_SITE_PAGES[0].slug]);
  const [notice, setNotice] = useState("");
  const [paragraphs, setParagraphs] = useState("");
  const [publie, setPublie] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadPages = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/pages");
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Impossible de charger le contenu.");
      setPages(result.pages);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Impossible de charger le contenu.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPages();
  }, [loadPages]);

  useEffect(() => {
    const page = pages.find((item) => item.slug === selectedSlug);
    setTitre(page?.titre ?? PAGE_TITLES[selectedSlug] ?? "");
    setNotice(page?.contenu.notice ?? "");
    setParagraphs(page?.contenu.paragraphs.join("\n\n") ?? "");
    setPublie(page?.publie ?? false);
  }, [pages, selectedSlug]);

  async function savePage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const body = {
        slug: selectedSlug,
        titre,
        contenu: {
          notice: notice.trim() || null,
          paragraphs: paragraphs.split(/\r?\n\s*\r?\n/).map((paragraph) => paragraph.trim()).filter(Boolean),
        },
        publie,
      };
      const response = await fetch("/api/admin/pages", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "La page n’a pas pu être enregistrée.");
      setMessage(publie ? "Page enregistrée et publiée." : "Brouillon enregistré ; le texte public reste inchangé.");
      await loadPages();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "La page n’a pas pu être enregistrée.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="admin-form" onSubmit={savePage}>
      <div className="admin-form-grid">
        <label>Page
          <select onChange={(event) => { setSelectedSlug(event.target.value); setMessage(""); setError(""); }} value={selectedSlug}>
            {EDITABLE_SITE_PAGES.map((page) => <option key={page.slug} value={page.slug}>{page.label}</option>)}
          </select>
        </label>
        <label>Titre public<input maxLength={255} onChange={(event) => setTitre(event.target.value)} required value={titre} /></label>
        <label className="admin-form-wide">Notice facultative<input maxLength={1000} onChange={(event) => setNotice(event.target.value)} value={notice} /></label>
        <label className="admin-form-wide">Paragraphes (séparer par une ligne vide)
          <textarea maxLength={20000} onChange={(event) => setParagraphs(event.target.value)} rows={14} value={paragraphs} />
        </label>
        <label className="admin-checkbox"><input checked={publie} onChange={(event) => setPublie(event.target.checked)} type="checkbox" /> Publier ce contenu</label>
      </div>
      <p className="admin-hint">Le contenu publié remplace les textes par défaut sur la page choisie. Le texte est affiché sans HTML ni script.</p>
      <div className="admin-actions">
        <button disabled={saving || loading} type="submit">{saving ? "Enregistrement…" : "Enregistrer"}</button>
        {loading && <span>Chargement des brouillons…</span>}
      </div>
      {message && <p className="admin-notice" role="status">{message}</p>}
      {error && <p className="admin-error" role="alert">{error}</p>}
    </form>
  );
}
