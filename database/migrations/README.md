<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# Migrations PostgreSQL

`006_visserie_catalogue.sql` ajoute l’univers Visserie & Consommables, déplace l’ancienne catégorie consommable sans réaffecter les produits et enregistre les redirections permanentes historiques.

## À quoi sert ce dossier

Il conserve les scripts versionnés qui définissent l’évolution du schéma SQL. La migration actuelle est `001_init_schema.sql`.

## Détail technique

La migration initiale crée fournisseurs, marques, catégories, produits, équipements électriques, luminaires/lampes, ampoules, promotions, lots et la table de liaison lots-produits. Elle utilise des clés étrangères, des suppressions en cascade ou une mise à `NULL` selon les relations, et des contraintes d’unicité sur certaines références.

Le script est idempotent au niveau des créations grâce à `CREATE TABLE IF NOT EXISTS`, mais il ne remplace pas un outil de migration : il n’enregistre pas la version appliquée et ne couvre pas les changements futurs de colonnes.

## Pour le propriétaire

Ces scripts modifient la structure de la base, pas le contenu affiché sur le site tant que l’application n’est pas reliée à PostgreSQL. Toute nouvelle migration doit être relue, sauvegardée et testée sur une base séparée avant déploiement.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
