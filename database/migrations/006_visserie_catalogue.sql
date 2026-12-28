-- V2 catalogue: create a dedicated universe for fixings and consumables.
-- Product rows and their current category IDs are preserved.

CREATE TABLE IF NOT EXISTS url_redirects (
  id BIGSERIAL PRIMARY KEY,
  source_path TEXT NOT NULL UNIQUE,
  target_path TEXT NOT NULL,
  status_code SMALLINT NOT NULL DEFAULT 301 CHECK (status_code = 301),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (source_path LIKE '/%' AND target_path LIKE '/%'),
  CHECK (source_path <> target_path)
);

CREATE INDEX IF NOT EXISTS url_redirects_target_idx ON url_redirects (target_path);

INSERT INTO categories (nom, slug, univers, ordre_affichage, actif)
VALUES ('Visserie & Consommables', 'visserie-consommables', 'commun', 2, TRUE)
ON CONFLICT (slug) DO UPDATE SET
  nom = EXCLUDED.nom,
  univers = EXCLUDED.univers,
  ordre_affichage = EXCLUDED.ordre_affichage,
  actif = TRUE;

-- Remove the old family from Electrical before attaching it to the new root.
UPDATE categories
SET ordre_affichage = 0
WHERE slug = 'electricite';

UPDATE categories
SET nom = 'Consommables',
    slug = 'consommables',
    parent_id = (SELECT id FROM categories WHERE slug = 'visserie-consommables'),
    ordre_affichage = 1,
    actif = TRUE,
    updated_at = NOW()
WHERE slug = 'consommable';

INSERT INTO categories (nom, slug, univers, parent_id, ordre_affichage, actif)
SELECT family.nom, family.slug, 'commun', parent.id, family.ordre, TRUE
FROM (VALUES
  ('Visserie et fixations', 'visserie-fixations', 0),
  ('Adhésifs isolants', 'adhesifs-isolants', 2),
  ('Piles et batteries', 'piles-batteries', 3),
  ('Protection EPI', 'protection-epi', 4),
  ('Raccordement', 'raccordement', 5),
  ('Rubans et attaches', 'rubans-attaches', 6)
) AS family(nom, slug, ordre)
JOIN categories parent ON parent.slug = 'visserie-consommables'
ON CONFLICT (slug) DO UPDATE SET
  nom = EXCLUDED.nom,
  univers = EXCLUDED.univers,
  parent_id = EXCLUDED.parent_id,
  ordre_affichage = EXCLUDED.ordre_affichage,
  actif = TRUE,
  updated_at = NOW();

-- Explicit historical entry points. Nested historical paths are resolved by the
-- application route so each existing child can land on its corresponding family.
INSERT INTO url_redirects (source_path, target_path)
VALUES
  ('/catalogue/consommable', '/catalogue/visserie-consommables/consommables'),
  ('/electricite/consommable', '/catalogue/visserie-consommables/consommables'),
  ('/catalogue/electricite/consommable', '/catalogue/visserie-consommables/consommables'),
  ('/electricite/consommable/adhesifs-et-isolants', '/catalogue/visserie-consommables/adhesifs-isolants'),
  ('/electricite/consommable/piles-et-batteries', '/catalogue/visserie-consommables/piles-batteries'),
  ('/electricite/consommable/protection-et-epi', '/catalogue/visserie-consommables/protection-epi'),
  ('/electricite/consommable/raccordement', '/catalogue/visserie-consommables/raccordement'),
  ('/electricite/consommable/rubans-et-attaches', '/catalogue/visserie-consommables/rubans-attaches'),
  ('/electricite/consommable/visserie-et-petites-fixations', '/catalogue/visserie-consommables/visserie-fixations'),
  ('/catalogue/consommable/adhesifs-et-isolants', '/catalogue/visserie-consommables/adhesifs-isolants'),
  ('/catalogue/consommable/piles-et-batteries', '/catalogue/visserie-consommables/piles-batteries'),
  ('/catalogue/consommable/protection-et-epi', '/catalogue/visserie-consommables/protection-epi'),
  ('/catalogue/consommable/raccordement', '/catalogue/visserie-consommables/raccordement'),
  ('/catalogue/consommable/rubans-et-attaches', '/catalogue/visserie-consommables/rubans-attaches'),
  ('/catalogue/consommable/visserie-et-petites-fixations', '/catalogue/visserie-consommables/visserie-fixations')
ON CONFLICT (source_path) DO UPDATE SET
  target_path = EXCLUDED.target_path,
  status_code = 301;
