<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../../../../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# Administration des commandes

L’interface active est dans `src/app/admin/commandes/` (et non dans ce dossier de documentation réservé).

## Fonctionnement présent

Le personnel autorisé peut consulter les 100 commandes les plus récentes, leurs lignes, le total, l’adresse de livraison et l’état. Seules les transitions `payee` → `en_preparation` → `expediee` → `livree` sont permises et journalisées. L’interface ne permet pas de déclarer un paiement réussi, annuler ou rembourser une transaction.

## Limites

La boutique ne crée pas encore de commande réelle et ne déclenche aucun paiement ; l’écran restera vide jusqu’à l’implémentation du checkout. Annulation, remboursement, notifications et suivi transporteur nécessitent des règles métier et des intégrations supplémentaires.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../../../../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
