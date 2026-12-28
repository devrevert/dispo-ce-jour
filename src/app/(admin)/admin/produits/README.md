<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../../../../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# Administration des produits — prévue

Dossier réservé à la future gestion des produits. Il ne contient actuellement aucun écran ou service.

## Données à gérer

Référence, désignation, texte, catégorie, marque, fournisseur, caractéristiques, images, prix, prix de comparaison, stock, visibilité et statut. Le modèle SQL initial ne couvre pas encore tous les attributs et médias du catalogue.

## Pour les développeurs

Définir un modèle métier cohérent et une API autorisée avant de connecter le catalogue. Valider prix, références uniques, relations, suppression, stock et format des attributs. Conserver la source de vérité serveur.

## Pour le propriétaire

Les produits et prix visibles sont actuellement codés dans `src/lib/catalog.ts`; les offres de l’accueil ont des données séparées. Aucun CRUD, import ou publication par l’interface n’est disponible.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../../../../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
