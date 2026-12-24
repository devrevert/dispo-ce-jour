-- Core commerce tables. Existing catalogue rows and prototype data are preserved.

CREATE TABLE IF NOT EXISTS utilisateurs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(320) NOT NULL,
  nom VARCHAR(180) NOT NULL,
  mot_de_passe_hash TEXT NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'client'
    CHECK (role IN ('admin', 'gestionnaire', 'client')),
  actif BOOLEAN NOT NULL DEFAULT TRUE,
  email_verifie_le TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS utilisateurs_email_lower_unique
  ON utilisateurs (LOWER(email));

CREATE TABLE IF NOT EXISTS sessions_utilisateur (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  utilisateur_id UUID NOT NULL REFERENCES utilisateurs(id) ON DELETE CASCADE,
  jeton_hash BYTEA NOT NULL UNIQUE,
  expire_le TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS sessions_utilisateur_expiration_idx
  ON sessions_utilisateur (expire_le);

ALTER TABLE categories
  ADD COLUMN IF NOT EXISTS parent_id INT REFERENCES categories(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS description TEXT,
  ADD COLUMN IF NOT EXISTS actif BOOLEAN NOT NULL DEFAULT TRUE,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

ALTER TABLE produits
  ADD COLUMN IF NOT EXISTS slug VARCHAR(180),
  ADD COLUMN IF NOT EXISTS description TEXT,
  ADD COLUMN IF NOT EXISTS prix_ttc NUMERIC(10, 2),
  ADD COLUMN IF NOT EXISTS taux_tva NUMERIC(5, 2)
    CHECK (taux_tva IS NULL OR (taux_tva >= 0 AND taux_tva <= 100)),
  ADD COLUMN IF NOT EXISTS image_url TEXT,
  ADD COLUMN IF NOT EXISTS attributs JSONB NOT NULL DEFAULT '{}'::JSONB,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

CREATE UNIQUE INDEX IF NOT EXISTS produits_slug_unique
  ON produits (slug)
  WHERE slug IS NOT NULL;

CREATE TABLE IF NOT EXISTS images_produit (
  id BIGSERIAL PRIMARY KEY,
  produit_id INT NOT NULL REFERENCES produits(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  texte_alternatif VARCHAR(255),
  ordre_affichage INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS images_produit_ordre_idx
  ON images_produit (produit_id, ordre_affichage);

CREATE TABLE IF NOT EXISTS adresses_client (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  utilisateur_id UUID NOT NULL REFERENCES utilisateurs(id) ON DELETE CASCADE,
  nom VARCHAR(180) NOT NULL,
  adresse_1 VARCHAR(255) NOT NULL,
  adresse_2 VARCHAR(255),
  code_postal VARCHAR(20) NOT NULL,
  ville VARCHAR(120) NOT NULL,
  pays CHAR(2) NOT NULL DEFAULT 'FR',
  telephone VARCHAR(40),
  est_facturation BOOLEAN NOT NULL DEFAULT FALSE,
  est_livraison BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS adresses_client_utilisateur_idx
  ON adresses_client (utilisateur_id);

CREATE TABLE IF NOT EXISTS commandes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  numero VARCHAR(32) NOT NULL UNIQUE,
  utilisateur_id UUID REFERENCES utilisateurs(id) ON DELETE SET NULL,
  email_client VARCHAR(320) NOT NULL,
  statut VARCHAR(24) NOT NULL DEFAULT 'en_attente_paiement'
    CHECK (statut IN (
      'en_attente_paiement', 'payee', 'en_preparation', 'expediee',
      'livree', 'annulee', 'remboursee'
    )),
  devise CHAR(3) NOT NULL DEFAULT 'EUR',
  sous_total_ht NUMERIC(12, 2) NOT NULL CHECK (sous_total_ht >= 0),
  montant_tva NUMERIC(12, 2) NOT NULL CHECK (montant_tva >= 0),
  livraison_ttc NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (livraison_ttc >= 0),
  total_ttc NUMERIC(12, 2) NOT NULL CHECK (total_ttc >= 0),
  adresse_facturation JSONB NOT NULL,
  adresse_livraison JSONB NOT NULL,
  note_client TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS commandes_utilisateur_date_idx
  ON commandes (utilisateur_id, created_at DESC);

CREATE INDEX IF NOT EXISTS commandes_statut_date_idx
  ON commandes (statut, created_at DESC);

CREATE TABLE IF NOT EXISTS lignes_commande (
  id BIGSERIAL PRIMARY KEY,
  commande_id UUID NOT NULL REFERENCES commandes(id) ON DELETE CASCADE,
  produit_id INT REFERENCES produits(id) ON DELETE SET NULL,
  reference VARCHAR(80) NOT NULL,
  designation VARCHAR(255) NOT NULL,
  quantite INT NOT NULL CHECK (quantite > 0),
  prix_unitaire_ht NUMERIC(10, 2) NOT NULL CHECK (prix_unitaire_ht >= 0),
  taux_tva NUMERIC(5, 2) NOT NULL CHECK (taux_tva >= 0 AND taux_tva <= 100),
  total_ligne_ttc NUMERIC(12, 2) NOT NULL CHECK (total_ligne_ttc >= 0)
);

CREATE INDEX IF NOT EXISTS lignes_commande_commande_idx
  ON lignes_commande (commande_id);

CREATE TABLE IF NOT EXISTS paiements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  commande_id UUID NOT NULL REFERENCES commandes(id) ON DELETE RESTRICT,
  fournisseur VARCHAR(24) NOT NULL DEFAULT 'stripe' CHECK (fournisseur = 'stripe'),
  stripe_checkout_session_id VARCHAR(255) UNIQUE,
  stripe_payment_intent_id VARCHAR(255) UNIQUE,
  statut VARCHAR(24) NOT NULL DEFAULT 'en_attente'
    CHECK (statut IN ('en_attente', 'reussi', 'echoue', 'rembourse')),
  montant NUMERIC(12, 2) NOT NULL CHECK (montant >= 0),
  devise CHAR(3) NOT NULL DEFAULT 'EUR',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS paiements_commande_idx ON paiements (commande_id);

CREATE TABLE IF NOT EXISTS evenements_stripe (
  id VARCHAR(255) PRIMARY KEY,
  type VARCHAR(120) NOT NULL,
  traite_le TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS mouvements_stock (
  id BIGSERIAL PRIMARY KEY,
  produit_id INT NOT NULL REFERENCES produits(id) ON DELETE RESTRICT,
  commande_id UUID REFERENCES commandes(id) ON DELETE SET NULL,
  utilisateur_id UUID REFERENCES utilisateurs(id) ON DELETE SET NULL,
  variation INT NOT NULL CHECK (variation <> 0),
  motif VARCHAR(32) NOT NULL
    CHECK (motif IN ('ajustement', 'commande', 'annulation', 'retour', 'reception')),
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS mouvements_stock_produit_date_idx
  ON mouvements_stock (produit_id, created_at DESC);

CREATE TABLE IF NOT EXISTS pages_site (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(180) NOT NULL UNIQUE,
  titre VARCHAR(255) NOT NULL,
  contenu JSONB NOT NULL DEFAULT '{}'::JSONB,
  publie BOOLEAN NOT NULL DEFAULT FALSE,
  publie_le TIMESTAMPTZ,
  updated_by UUID REFERENCES utilisateurs(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS parametres_site (
  cle VARCHAR(120) PRIMARY KEY,
  valeur JSONB NOT NULL,
  updated_by UUID REFERENCES utilisateurs(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS journal_administration (
  id BIGSERIAL PRIMARY KEY,
  utilisateur_id UUID REFERENCES utilisateurs(id) ON DELETE SET NULL,
  action VARCHAR(80) NOT NULL,
  entite VARCHAR(80) NOT NULL,
  entite_id TEXT,
  details JSONB NOT NULL DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS journal_administration_date_idx
  ON journal_administration (created_at DESC);
