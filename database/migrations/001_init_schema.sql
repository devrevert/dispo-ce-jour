-- Schéma initial DispoceJour.fr (PostgreSQL)

CREATE TABLE IF NOT EXISTS fournisseurs (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(150) NOT NULL,
  code_fournisseur VARCHAR(50) UNIQUE,
  email_contact VARCHAR(180),
  telephone VARCHAR(40),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS marques (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(120) NOT NULL UNIQUE,
  slug VARCHAR(120) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(120) NOT NULL,
  slug VARCHAR(120) NOT NULL UNIQUE,
  univers VARCHAR(30) NOT NULL CHECK (univers IN ('pro', 'particulier')),
  ordre_affichage INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS produits (
  id SERIAL PRIMARY KEY,
  reference VARCHAR(80) NOT NULL UNIQUE,
  designation VARCHAR(255) NOT NULL,
  categorie_id INT REFERENCES categories(id) ON DELETE SET NULL,
  marque_id INT REFERENCES marques(id) ON DELETE SET NULL,
  fournisseur_id INT REFERENCES fournisseurs(id) ON DELETE SET NULL,
  prix_ht NUMERIC(10, 2) NOT NULL DEFAULT 0,
  prix_barre_ht NUMERIC(10, 2),
  stock_dispo INT NOT NULL DEFAULT 0,
  actif BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS equipements_electriques (
  produit_id INT PRIMARY KEY REFERENCES produits(id) ON DELETE CASCADE,
  tension_v INT,
  intensite_a NUMERIC(6, 2),
  indice_protection VARCHAR(20),
  norme VARCHAR(60)
);

CREATE TABLE IF NOT EXISTS luminaires_lampes (
  produit_id INT PRIMARY KEY REFERENCES produits(id) ON DELETE CASCADE,
  culot VARCHAR(40),
  flux_lumineux_lm INT,
  temperature_couleur_k INT,
  usage_exterieur BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS ampoules (
  produit_id INT PRIMARY KEY REFERENCES produits(id) ON DELETE CASCADE,
  technologie VARCHAR(40),
  puissance_w NUMERIC(6, 2),
  culot VARCHAR(40),
  dimmable BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS promotions (
  id SERIAL PRIMARY KEY,
  produit_id INT NOT NULL REFERENCES produits(id) ON DELETE CASCADE,
  remise_pct NUMERIC(5, 2) NOT NULL,
  date_debut TIMESTAMPTZ NOT NULL,
  date_fin TIMESTAMPTZ NOT NULL
);

CREATE TABLE IF NOT EXISTS lots (
  id SERIAL PRIMARY KEY,
  code_lot VARCHAR(80) NOT NULL UNIQUE,
  libelle VARCHAR(200) NOT NULL,
  remise_globale_pct NUMERIC(5, 2) NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS lot_produits (
  lot_id INT NOT NULL REFERENCES lots(id) ON DELETE CASCADE,
  produit_id INT NOT NULL REFERENCES produits(id) ON DELETE CASCADE,
  quantite INT NOT NULL DEFAULT 1,
  PRIMARY KEY (lot_id, produit_id)
);
