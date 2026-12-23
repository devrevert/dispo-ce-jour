# Données et utilitaires

## Modules actifs

- `catalog.ts` : catégories, produits de démonstration, attributs, descriptifs, caractéristiques et textes de pages d’information.
- `category-navigation.ts` : univers, familles, liens de navigation et correspondances avec les visuels locaux.
- `db.ts` : création paresseuse d’un pool PostgreSQL avec `DATABASE_URL`.
- `utils.ts` : utilitaire de composition de classes CSS.

## Pour les développeurs

Les pages de boutique consomment `catalog.ts` ; `db.ts` n’est pas encore relié aux routes. Lorsqu’un service métier sera branché, déplacer la lecture des données vers une couche d’accès explicite, traiter les erreurs, valider les données et garder des types alignés avec le schéma SQL.

## Pour le propriétaire

Les contenus et tarifs de `catalog.ts` sont des exemples de prototype. Leur modification passe par un changement de code et un déploiement. Il n’existe aucun écran d’import ou d’administration.
