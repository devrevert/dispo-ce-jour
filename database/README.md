# Base de données

Ce dossier contient le schéma PostgreSQL prévu pour le futur catalogue administrable. Il ne contient pour l’instant qu’une migration initiale et un dossier vide réservé aux données de départ.

## Pour découvrir le projet

Le modèle décrit fournisseurs, marques, catégories, produits, propriétés de matériel électrique et d’éclairage, promotions et lots. Il prépare la gestion centralisée des références et des prix, mais les pages visibles du site utilisent encore des exemples TypeScript statiques : la base n’alimente pas la boutique.

## Pour les développeurs

- `migrations/001_init_schema.sql` crée les tables et relations initiales.
- `seeds/` est réservé aux scripts de données de démonstration ; aucun seed n’est fourni.
- `src/lib/db.ts` construit un pool `pg` à partir de `DATABASE_URL`, mais aucun repository ou endpoint métier ne l’appelle actuellement.
- `src/types/database.ts` fournit les types TypeScript de quelques entités. Vérifier leur correspondance au schéma avant d’écrire des requêtes.
- Aucun outil de migration, transaction d’installation ou script de seed n’est déclaré dans `package.json`. Appliquer le SQL manuellement sur une base locale de test après sauvegarde ; ne pas le lancer sur une base de production sans procédure validée.

Le schéma n’inclut pas encore comptes, rôles, adresses, commandes, lignes de commande, devis, paiements, livraison, retours, inventaire par dépôt ou valeurs d’attribut génériques.

## Pour le propriétaire

La migration est une fondation technique, pas un back-office. Elle ne fournit ni écran de saisie, ni import fournisseur, ni synchronisation des stocks et des prix. Les prix SQL sont nommés `prix_ht`; les tarifs du prototype affichés dans le navigateur ne proviennent pas de ces colonnes. Les règles de prix, TVA, promotion et disponibilité doivent être décidées avant la connexion de la boutique.
