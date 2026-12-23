# Composants de pages boutique

## Composants présents

- `StorePages.tsx` : rendu des catégories, filtres, cartes et détails produit, panier, favoris, compte et pages d’information.
- `GuidedFinder.tsx` : guide d’accueil par univers, famille, caractéristiques et budget, illustré par des visuels de catégories et des pictogrammes d’attributs. Les images de produits sont provisoires et signalées comme telles.
- `CylinderConfigurator.tsx` : parcours de configuration d’un cylindre en neuf étapes.

## Pour les développeurs

Ces composants sont côté client et partagent les données de `src/lib/catalog.ts`. Le panier et les favoris sont conservés dans `localStorage`; le configurateur transmet des lignes à `StorePages`, qui les ajoute au panier local. Les filtres sont calculés à partir des attributs des produits; les résultats du catalogue sont affichés huit par page.

Ne pas traiter le panier comme un ordre de paiement. La validation ouvre des pages de démonstration (`/commande` puis `/commande/confirmation`) : aucune commande réelle ni aucun paiement ne sont transmis. Vérifier les validations du configurateur et le statut des suppléments avant toute évolution métier.

## Pour le propriétaire

Ces écrans montrent l’expérience client envisagée. Ils ne garantissent ni le stock, ni le tarif final, ni un délai de livraison. Les références et prix sont des exemples modifiables par un développeur, pas par un utilisateur d’administration.
