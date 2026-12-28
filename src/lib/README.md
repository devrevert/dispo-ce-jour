<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# Données et utilitaires

## Modules actifs

- `catalog.ts` : arborescence et textes par défaut des pages d’information ; les exemples de produits ne sont pas utilisés comme catalogue public.
- `category-navigation.ts` : univers, familles, liens de navigation et correspondances des photos v2 de catégories/sous-familles et des bannières v1. Le détail des fichiers est dans [`public/images/README.md`](../../public/images/README.md).
- `db.ts` : création paresseuse d’un pool PostgreSQL avec `DATABASE_URL`.
- `store-catalog.ts` : lecture et filtrage des produits publics depuis PostgreSQL.
- `auth.ts`, `password.ts`, `csrf.ts` : sessions, hachage des mots de passe et contrôles d’origine.
- `product-validation.ts`, `customer-address.ts`, `site-content.ts` : validation des données du catalogue, des adresses et des pages éditoriales.
- `utils.ts` : utilitaire de composition de classes CSS.

## Pour les développeurs

Le catalogue public utilise les produits actifs de PostgreSQL via `store-catalog.ts`. `catalog.ts` fournit encore les textes par défaut des pages et l’arborescence utilisée pour la navigation. Le back-office peut remplacer le texte des pages d’information en base ; un brouillon non publié n’est pas montré aux visiteurs.

## Pour le propriétaire

Les textes d’information publiés peuvent être gérés depuis `/admin/contenu`. Les pages non publiées utilisent leur texte par défaut. Les produits vendables sont administrés/importés en base ; aucun prix d’exemple statique n’est exposé comme produit public.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
