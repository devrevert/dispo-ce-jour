# Administration des catégories — prévue

Emplacement réservé aux futurs écrans de création et d’organisation des catégories. Aucun écran n’est actif.

## Besoins possibles

Définir nom, slug, univers, catégorie parente, ordre, visibilité, filtres et attributs autorisés. Les suppressions devront protéger les produits et URL associés.

## Pour les développeurs

Aligner l’interface sur le modèle `categories` de la migration. Prévoir validation des slugs et des relations, historisation et tests des routes.

## Pour le propriétaire

La liste actuelle des catégories se modifie dans `src/lib/catalog.ts`. Ce dossier ne propose pas encore de gestion depuis un navigateur.
