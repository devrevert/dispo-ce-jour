<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../../../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# Panier boutique

Dossier réservé à une future route dédiée du panier. Il est vide ; la page de démonstration actuelle est rendue par `StorePages.tsx`.

## Fonctionnement du panier actuel

Les lignes, quantités et informations du configurateur sont stockées dans `localStorage`. Les prix connus sont affichés comme total indicatif ; les suppléments non renseignés sont signalés. La validation ne crée pas de commande et aucun paiement n’est possible.

## Pour les développeurs

Pour passer en production, créer un panier serveur, revalider chaque identifiant, prix, quantité et disponibilité lors de la lecture et de la validation, puis intégrer paiement et commandes avec des contrôles de sécurité.

## Pour le propriétaire

Le panier ne réserve pas de stock et ne garantit ni tarif ni disponibilité.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../../../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
