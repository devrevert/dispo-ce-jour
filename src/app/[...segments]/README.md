<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../../docs/assets/readme-banner.svg" alt="DispoceJour.fr — bannière animée" width="100%" />
</p>

# Route dynamique multi-segments

Le dossier contient le point d’entrée `page.tsx` des URL boutique qui ne sont pas la page d’accueil ou l’API de santé.

## Fonctionnement technique

La page reçoit les segments et paramètres de recherche, puis vérifie qu’il s’agit d’une catégorie reconnue, d’un produit présent dans le catalogue statique ou d’une page autorisée. Elle transmet le chemin à `StorePages`. Les routes non reconnues appellent `notFound()`.

## Pour le propriétaire

Cette route alimente les URL produit, catalogue et information du prototype. Elle n’exécute pas de commande et ne lit pas les produits dans PostgreSQL. Les nouvelles pages métier nécessitent un développement et des données fiables avant d’être publiées.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../../docs/assets/readme-footer.svg" alt="DispoceJour.fr — pied de page animé" width="100%" />
</p>
