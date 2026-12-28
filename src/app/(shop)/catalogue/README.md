<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../../../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# Routes boutique du catalogue — prévues

Emplacement prévu pour des pages de catalogue structurées dans le groupe `(shop)`. Aucune page ne s’y trouve encore.

## Comportement existant ailleurs

Le catalogue accessible actuellement est rendu par la route catch-all et `src/components/pages/StorePages.tsx`. Les catégories, attributs, prix et produits sont des exemples statiques de `src/lib/catalog.ts`. Dans les pages boutique ordinaires, le panneau des catégories reste au-dessus des résultats : sélectionner une catégorie ou une sous-famille fait défiler jusqu’au catalogue, et le visiteur remonte la page pour retrouver ce panneau. Les tunnels du guide et du configurateur de cylindre en sont exemptés.

## Pour les développeurs

Lors d’un déplacement, conserver les facettes dynamiques, le filtre de prix, l’état vide, les pages de résultats et les routes produit. Vérifier qu’il n’y a pas de collision avec `[...segments]`.

## Pour le propriétaire

Ce dossier n’ajoute pas de catalogue distinct ni de gestion de stock.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../../../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
