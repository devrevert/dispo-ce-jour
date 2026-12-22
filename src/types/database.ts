export type UniversCatalogue = "pro" | "particulier";

export interface Fournisseur {
  id: number;
  nom: string;
  code_fournisseur: string | null;
  email_contact: string | null;
  telephone: string | null;
}

export interface Marque {
  id: number;
  nom: string;
  slug: string;
}

export interface Categorie {
  id: number;
  nom: string;
  slug: string;
  univers: UniversCatalogue;
  ordre_affichage: number;
}

export interface Produit {
  id: number;
  reference: string;
  designation: string;
  categorie_id: number | null;
  marque_id: number | null;
  fournisseur_id: number | null;
  prix_ht: number;
  prix_barre_ht: number | null;
  stock_dispo: number;
  actif: boolean;
}

export interface Promotion {
  id: number;
  produit_id: number;
  remise_pct: number;
  date_debut: string;
  date_fin: string;
}
