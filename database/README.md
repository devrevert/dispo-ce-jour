<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# Base de données

PostgreSQL alimente le catalogue public, le back-office produits/catégories et les espaces client. Le schéma contient également des tables pour les futures commandes, paiements, contenus et journaux d’administration ; leur présence ne signifie pas que les parcours correspondants sont activés.

## Démarrage local

1. Copier `.env.example` vers `.env.local` et configurer PostgreSQL.
2. Démarrer Docker Compose avec `npm run db:up`.
3. Appliquer les migrations avec `npm run db:migrate`.
4. Créer le premier administrateur avec `npm run admin:create` depuis un terminal interactif.

Le volume Docker conserve les données entre les redémarrages. Ne pas le supprimer sans sauvegarde.

## Migrations et scripts

- `migrations/001_init_schema.sql` crée le schéma initial du catalogue.
- `migrations/002_commerce.sql` ajoute utilisateurs, sessions, adresses, commandes, paiements, stock et tables de contenu.
- `migrations/003_auth_rate_limit.sql` ajoute la limitation des tentatives de connexion.
- `migrations/004_seed_categories.sql` ajoute les principales familles du catalogue.
- `migrations/005_product_availability.sql` ajoute visuels, réapprovisionnement et sélections d’accueil.
- `scripts/migrate.mjs` applique les migrations numérotées une fois chacune, avec verrou et transaction.
- `scripts/create-admin.mjs` crée un administrateur ; le mot de passe est saisi sans affichage et haché avec scrypt.
- `scripts/import-revert-catalog.mjs` importe un CSV validé depuis `data/imports/revert/` dans une transaction.
- `src/lib/db.ts` construit le pool `pg` à partir de `DATABASE_URL`.

Les informations source du catalogue sous `data/imports/revert/` sont exclues de Git. Le catalogue public reste vide tant qu’aucun export Revert n’a été importé.

## État fonctionnel

Les comptes clients, sessions, adresses et historique des commandes enregistrées sont accessibles. Le back-office expose les commandes existantes, permet uniquement les transitions logistiques autorisées et permet d’éditer le texte des pages d’information. Aucune commande n’est encore créée par la boutique et le paiement Stripe/webhook n’est pas branché. Les bannières/médias et réglages de livraison/fiscalité ne sont pas encore gérés. Les règles par destination doivent être confirmées avant d’activer les paiements.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
