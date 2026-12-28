<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../../docs/assets/readme-banner.svg" alt="DispoceJour.fr — bannière animée" width="100%" />
</p>

# Groupe des pages boutique (`(shop)`)

Groupe App Router réservé à une future organisation des pages destinées aux clients. Les parenthèses ne figurent pas dans les URL.

## État actuel

Les sous-dossiers `catalogue`, `devis`, `panier` et `produit` sont vides. Les vues de démonstration sont actuellement rendues par `src/app/[...segments]/page.tsx` et `StorePages.tsx`.

## Pour les développeurs

Si les pages sont déplacées ici, créer des routes sans conflit avec la route catch-all, tester les chemins directs et gérer la source des données. Le groupe ne connecte pas automatiquement panier, commande ni base.

## Pour le propriétaire

Ce rangement est une intention d’architecture ; les pages de panier, produit et catalogue actuelles restent des prototypes.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../../docs/assets/readme-footer.svg" alt="DispoceJour.fr — pied de page animé" width="100%" />
</p>
