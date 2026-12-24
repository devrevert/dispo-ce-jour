# Composants de pages boutique

## Composants présents

- `StorePages.tsx` : rendu client du catalogue, filtres, détails produit, panier local, favoris et pages informatives.
- `GuidedFinder.tsx` : recherche guidée par univers, famille, caractéristiques et budget, illustrée par les photos de catégories.
- `CylinderConfigurator.tsx` : parcours de configuration d’un cylindre ; options et suppléments ne constituent pas un devis.

## Données et limites

Le catalogue public est chargé depuis PostgreSQL côté serveur puis transmis aux composants. Le panier et les favoris restent stockés dans `localStorage` ; le configurateur ajoute des lignes indicatives au panier. Ce panier n’est pas une commande, ne réserve pas de stock et ne doit pas être utilisé pour calculer un paiement.

Le parcours d’achat reste désactivé. Les prix, frais, disponibilité et zones fiscales doivent être vérifiés par Revert avant tout encaissement.
