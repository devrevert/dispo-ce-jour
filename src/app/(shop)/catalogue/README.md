# Routes boutique du catalogue — prévues

Emplacement prévu pour des pages de catalogue structurées dans le groupe `(shop)`. Aucune page ne s’y trouve encore.

## Comportement existant ailleurs

Le catalogue accessible actuellement est rendu par la route catch-all et `src/components/pages/StorePages.tsx`. Les catégories, attributs, prix et produits sont des exemples statiques de `src/lib/catalog.ts`.

## Pour les développeurs

Lors d’un déplacement, conserver les facettes dynamiques, le filtre de prix, l’état vide, les pages de résultats et les routes produit. Vérifier qu’il n’y a pas de collision avec `[...segments]`.

## Pour le propriétaire

Ce dossier n’ajoute pas de catalogue distinct ni de gestion de stock.
