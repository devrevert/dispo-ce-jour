<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# Route dynamique multi-segments

Le dossier contient le point d’entrée `page.tsx` des URL boutique qui ne sont pas la page d’accueil ou l’API de santé.

## Fonctionnement technique

La page reçoit les segments et paramètres de recherche, puis vérifie qu’il s’agit d’une catégorie reconnue, d’un produit présent dans le catalogue statique ou d’une page autorisée. Elle transmet le chemin à `StorePages`. Les routes non reconnues appellent `notFound()`.

## Pour le propriétaire

Cette route alimente les URL produit, catalogue et information du prototype. Elle n’exécute pas de commande et ne lit pas les produits dans PostgreSQL. Les nouvelles pages métier nécessitent un développement et des données fiables avant d’être publiées.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
