<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# DispoceJour.fr

Boutique web de matériel électrique, éclairage et quincaillerie-serrurerie, construite avec Next.js App Router, React, TypeScript et PostgreSQL.

## État actuel

La base technique du catalogue administrable, des comptes clients et du suivi de commande est en place. Les produits publics viennent de PostgreSQL ; le site n’affiche aucun produit vendable tant qu’un export Revert n’a pas été importé. Le back-office permet de gérer les produits, catégories et l’état logistique des commandes. Les clients peuvent créer un compte, se connecter, consulter leur historique et gérer leurs adresses.

**La vente en ligne n’est pas activée.** Il n’y a pas encore de création de commande, d’encaissement ni de webhooks Stripe. L’interface de commande admin ne peut donc pas recevoir de nouvelles commandes. L’édition de pages textuelles est disponible ; la gestion de bannières et médias et les réglages de livraison/fiscalité restent à faire. Les valeurs estimées ne sont pas utilisées pour facturer. Aucune clé Stripe n’est requise ni utilisée à ce stade.

## Démarrage local

Prérequis : Node.js, npm et PostgreSQL local (Docker Compose est fourni).

1. Copier `.env.example` vers `.env.local` et définir les paramètres PostgreSQL locaux.
2. Démarrer PostgreSQL avec `npm run db:up`.
3. Appliquer les migrations : `npm run db:migrate`.
4. Créer le premier administrateur : `npm run admin:create` (terminal interactif).
5. Démarrer l’application : `npm run dev`.
6. Ouvrir `http://localhost:3000`, puis `/admin/connexion` pour l’administration.

Les données de la base résident dans un volume Docker persistant. Ne pas supprimer ce volume sans sauvegarde.

## Catalogue Revert

Déposer un export autorisé dans `data/imports/revert/catalogue.csv`. Les sources brutes sous `data/imports/revert/` sont exclues de Git.

Format UTF-8, séparateur `;`, en-têtes requis : `reference`, `designation`, `categorie_slug`, `prix_ttc`, `taux_tva`, `stock`. Les champs `description`, `image_url` et `image_alt` sont facultatifs. Les valeurs décimales françaises sont acceptées. L’import valide les données et applique les modifications du catalogue dans une transaction :

```bash
npm run catalogue:import
```

Le stock nul masque un article public, sauf si le réapprovisionnement est explicitement autorisé pour cet article dans le back-office. Les paramètres de réapprovisionnement et de mise en avant restent gérés par le back-office lors des imports suivants.

## Comptes et back-office

- `/admin/connexion` : connexion administrateur/gestionnaire.
- `/admin/produits` : références, catégories, prix TTC et TVA, visuels, stock, réapprovisionnement et mises en avant.
- `/admin/categories` : création, modification, activation et organisation des catégories.
- `/admin/commandes` : liste des commandes enregistrées et progression contrôlée de la préparation, de l’expédition et de la livraison. Le statut de paiement n’est pas modifiable manuellement.
- `/admin/contenu` : brouillons et publication de textes sur les pages d’information existantes.
- `/inscription`, `/compte`, `/espace-client` : création de compte, connexion, commandes et adresses enregistrées.

Les mots de passe sont hachés côté serveur et les sessions sont conservées sous forme de jeton haché en base. L’accès aux adresses est limité au compte propriétaire.

## Photos de catégories

Les 80 visuels WebP de `photo-v2.zip` sont dans `public/images/categories/` et `public/images/category-banners/`. Ils illustrent les univers, familles et sous-familles. Les 16 visuels WebP de `photo-v1.zip` servent de bannières secondaires. Les correspondances sont maintenues dans `src/lib/category-navigation.ts`; les règles de remplacement sont détaillées dans `public/images/README.md`. Les anciens `i1.jpg` à `i14.jpg` restent des visuels de repli.

## Fonctionnalités encore nécessaires avant la vente

- Importer et contrôler le catalogue Revert réel, ses prix TTC, taux de TVA, stocks et photos.
- Définir les destinations, modes et tarifs de livraison/retrait, et les règles fiscales applicables à chaque zone. Les destinations non configurées doivent rester bloquées.
- Configurer les règles fiscales et de livraison par destination, puis implémenter et tester le panier serveur, la création idempotente des commandes, le paiement Stripe en mode test et les webhooks signés.
- Ajouter la gestion des bannières et médias depuis le back-office.
- Valider les informations légales, CGV, retours, délais et coordonnées de l’éditeur avant publication.

Ne pas activer de paiement réel tant que ces règles et informations n’ont pas été confirmées par Revert. Le montant de 60 € précédemment évoqué est une estimation, pas un tarif de livraison.

## Vérification

```bash
npm run test:catalogue-import
npm run lint
npx tsc --noEmit
npm run build
```

## Architecture

- `src/app/` : routes publiques, espace client, administration et API.
- `src/components/` : navigation, pages boutique et configurateur.
- `src/lib/` : accès PostgreSQL, authentification, validation et catalogue.
- `database/migrations/` : schéma relationnel et évolutions versionnées.
- `scripts/` : migrations, création du premier administrateur et import du catalogue.
- `public/images/` : photos et autres ressources statiques.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
