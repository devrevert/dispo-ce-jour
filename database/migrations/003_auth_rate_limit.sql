CREATE TABLE IF NOT EXISTS tentatives_connexion (
  cle_hash CHAR(64) PRIMARY KEY,
  echecs SMALLINT NOT NULL DEFAULT 0 CHECK (echecs >= 0),
  bloque_jusqua TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS tentatives_connexion_updated_idx
  ON tentatives_connexion (updated_at);
