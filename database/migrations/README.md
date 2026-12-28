<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../docs/assets/readme-banner.svg" alt="DispoceJour.fr — bannière animée" width="100%" />
</p>

# Migrations PostgreSQL

## À quoi sert ce dossier

Il conserve les scripts versionnés qui définissent l’évolution du schéma SQL. La migration actuelle est `001_init_schema.sql`.

## Détail technique

La migration initiale crée fournisseurs, marques, catégories, produits, équipements électriques, luminaires/lampes, ampoules, promotions, lots et la table de liaison lots-produits. Elle utilise des clés étrangères, des suppressions en cascade ou une mise à `NULL` selon les relations, et des contraintes d’unicité sur certaines références.

Le script est idempotent au niveau des créations grâce à `CREATE TABLE IF NOT EXISTS`, mais il ne remplace pas un outil de migration : il n’enregistre pas la version appliquée et ne couvre pas les changements futurs de colonnes.

## Pour le propriétaire

Ces scripts modifient la structure de la base, pas le contenu affiché sur le site tant que l’application n’est pas reliée à PostgreSQL. Toute nouvelle migration doit être relue, sauvegardée et testée sur une base séparée avant déploiement.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../docs/assets/readme-footer.svg" alt="DispoceJour.fr — pied de page animé" width="100%" />
</p>
