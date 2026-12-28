ALTER TABLE categories DROP CONSTRAINT IF EXISTS categories_univers_check;
ALTER TABLE categories
  ADD CONSTRAINT categories_univers_check
  CHECK (univers IN ('commun', 'pro', 'particulier'));

INSERT INTO categories (nom, slug, univers, ordre_affichage)
VALUES
  ('Électricité', 'electricite', 'commun', 0),
  ('Quincaillerie - Serrurerie', 'quincaillerie-serrurerie', 'commun', 1)
ON CONFLICT (slug) DO UPDATE SET
  nom = EXCLUDED.nom,
  univers = EXCLUDED.univers,
  ordre_affichage = EXCLUDED.ordre_affichage;

INSERT INTO categories (nom, slug, univers, parent_id, ordre_affichage)
SELECT category.nom, category.slug, 'commun', parent.id, category.ordre
FROM (VALUES
  ('Éclairage', 'eclairage', 'electricite', 0),
  ('Appareillage et tableaux électriques', 'appareillage', 'electricite', 1),
  ('Mesure et détection', 'mesure', 'electricite', 2),
  ('Câbles, rallonges et multiprises', 'cables', 'electricite', 3),
  ('Conduits et cheminement', 'conduits', 'electricite', 4),
  ('Consommable', 'consommable', 'electricite', 5),
  ('Équipements de portes et fenêtres', 'portes-fenetres', 'quincaillerie-serrurerie', 0),
  ('Serrures et verrous', 'serrures', 'quincaillerie-serrurerie', 1),
  ('Cylindres', 'cylindres', 'quincaillerie-serrurerie', 2),
  ('Contrôles d’accès et protection', 'controle-acces', 'quincaillerie-serrurerie', 3),
  ('Portails, garage et ferrures', 'portails', 'quincaillerie-serrurerie', 4),
  ('Coffres et armoires à clés', 'coffres', 'quincaillerie-serrurerie', 5),
  ('Boîtes aux lettres', 'boites-lettres', 'quincaillerie-serrurerie', 6),
  ('Agencement et ameublement', 'agencement', 'quincaillerie-serrurerie', 7)
) AS category(nom, slug, parent_slug, ordre)
JOIN categories parent ON parent.slug = category.parent_slug
ON CONFLICT (slug) DO UPDATE SET
  nom = EXCLUDED.nom,
  univers = EXCLUDED.univers,
  parent_id = EXCLUDED.parent_id,
  ordre_affichage = EXCLUDED.ordre_affichage;
