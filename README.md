<p align="center">
  <a href="assets/header-banner.svg">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/header-banner-dark.gif" />
      <source media="(prefers-color-scheme: light)" srcset="assets/header-banner-light.gif" />
      <img src="assets/header-banner-light.gif" alt="DispoceJour.fr" width="100%" />
    </picture>
  </a>
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Montserrat&weight=700&size=20&duration=3200&pause=1600&color=FFC107&center=true&vCenter=true&width=1000&height=42&lines=Boutique%20web%20de%20mat%C3%A9riel%20%C3%A9lectrique%2C%20visserie%20et%20quincaillerie-serrurerie" alt="" />
</p>

<p align="center">
  <a href="#architecture"><img src="https://img.shields.io/badge/Next.js-App_Router-0D1117?style=for-the-badge&logo=nextdotjs&logoColor=FACC15" alt="Next.js — App Router" /></a>
  <a href="#architecture"><img src="https://img.shields.io/badge/Stack-TypeScript-FFC107?style=for-the-badge&logo=typescript&logoColor=000000" alt="TypeScript" /></a>
  <a href="#architecture"><img src="https://img.shields.io/badge/Database-PostgreSQL-9CA3AF?style=for-the-badge&logo=postgresql&logoColor=0D1117" alt="PostgreSQL" /></a>
</p>

# DispoceJour.fr

Boutique web de matériel électrique, éclairage et quincaillerie-serrurerie, construite avec Next.js App Router, React, TypeScript et PostgreSQL.

---

## État actuel

La base technique du catalogue administrable, des comptes clients et du suivi de commande est en place. Les produits publics viennent de PostgreSQL ; le site n’affiche aucun produit vendable tant qu’un export Revert n’a pas été importé. Le back-office permet de gérer les produits, catégories et l’état logistique des commandes. Les clients peuvent créer un compte, se connecter, consulter leur historique et gérer leurs adresses.

**La vente en ligne n’est pas activée.** Il n’y a pas encore de création de commande, d’encaissement ni de webhooks Stripe. L’interface de commande admin ne peut donc pas recevoir de nouvelles commandes. L’édition de pages textuelles est disponible ; la gestion de bannières et médias et les réglages de livraison/fiscalité restent à faire. Les valeurs estimées ne sont pas utilisées pour facturer. Aucune clé Stripe n’est requise ni utilisée à ce stade.

---

## Comptes et back-office

- `/admin/connexion` : connexion administrateur/gestionnaire.
- `/admin/produits` : références, catégories, prix TTC et TVA, visuels, stock, réapprovisionnement et mises en avant.
- `/admin/categories` : création, modification, activation et organisation des catégories.
- `/admin/commandes` : liste des commandes enregistrées et progression contrôlée de la préparation, de l’expédition et de la livraison. Le statut de paiement n’est pas modifiable manuellement.
- `/admin/contenu` : brouillons et publication de textes sur les pages d’information existantes.
- `/inscription`, `/compte`, `/espace-client` : création de compte, connexion, commandes et adresses enregistrées.

Les mots de passe sont hachés côté serveur et les sessions sont conservées sous forme de jeton haché en base. L’accès aux adresses est limité au compte propriétaire.

---

## Photos de catégories

Les 80 visuels WebP de `photo-v2.zip` sont dans `public/images/categories/` et `public/images/category-banners/`. Ils illustrent les univers, familles et sous-familles. Les 16 visuels WebP de `photo-v1.zip` servent de bannières secondaires. Les correspondances sont maintenues dans `src/lib/category-navigation.ts`; les règles de remplacement sont détaillées dans `public/images/README.md`. Les anciens `i1.jpg` à `i14.jpg` restent des visuels de repli.

---

<details>
  <summary>Démarrage local</summary>

Prérequis : Node.js, npm et PostgreSQL local (Docker Compose est fourni).

1. Copier `.env.example` vers `.env.local` et définir les paramètres PostgreSQL locaux.
2. Démarrer PostgreSQL avec `npm run db:up`.
3. Appliquer les migrations : `npm run db:migrate`.
4. Créer le premier administrateur : `npm run admin:create` (terminal interactif).
5. Démarrer l’application : `npm run dev`.
6. Ouvrir `http://localhost:3000`, puis `/admin/connexion` pour l’administration.

### Accès temporaire depuis le réseau local

Dans un terminal PowerShell **non administrateur**, lancer `npm run dev:lan -- on`. Windows demande une autorisation administrateur uniquement pour créer une règle pare-feu temporaire. Le serveur Next.js reste lancé avec les droits de l’utilisateur et écoute sur l’adresse IPv4 privée affichée par la commande. Les appareils du même sous-réseau privé peuvent alors ouvrir `http://ADRESSE-LAN:3000`. Si Windows ne peut pas ouvrir l’UAC, lancer la commande `firewall-on` affichée dans une fenêtre PowerShell administrateur, puis relancer `on` dans le terminal normal.

Pour fermer l’accès et arrêter le serveur, lancer `npm run dev:lan -- off`. Vérifier l’état avec `npm run dev:lan -- status`. Si l’UAC ne s’ouvre pas pour retirer la règle, exécuter `npm run dev:lan -- firewall-off` dans une fenêtre PowerShell administrateur. La règle entrante est limitée au profil Windows **Privé**, à l’adresse LAN du PC et au sous-réseau local ; ne pas passer le réseau Windows en profil privé sur un Wi-Fi public.

Les données de la base résident dans un volume Docker persistant. Ne pas supprimer ce volume sans sauvegarde.
</details>

<details>
  <summary>Catalogue Revert</summary>

Déposer un export autorisé dans `data/imports/revert/catalogue.csv`. Les sources brutes sous `data/imports/revert/` sont exclues de Git.

Format UTF-8, séparateur `;`, en-têtes requis : `reference`, `designation`, `categorie_slug`, `prix_ttc`, `taux_tva`, `stock`. Les champs `description`, `image_url` et `image_alt` sont facultatifs. Les valeurs décimales françaises sont acceptées. L’import valide les données et applique les modifications du catalogue dans une transaction :

```bash
npm run catalogue:import
```

Le stock nul masque un article public, sauf si le réapprovisionnement est explicitement autorisé pour cet article dans le back-office. Les paramètres de réapprovisionnement et de mise en avant restent gérés par le back-office lors des imports suivants.
</details>

---

<details>
  <summary>Fonctionnalités encore nécessaires avant la vente</summary>

- Importer et contrôler le catalogue Revert réel, ses prix TTC, taux de TVA, stocks et photos.
- Définir les destinations, modes et tarifs de livraison/retrait, et les règles fiscales applicables à chaque zone. Les destinations non configurées doivent rester bloquées.
- Configurer les règles fiscales et de livraison par destination, puis implémenter et tester le panier serveur, la création idempotente des commandes, le paiement Stripe en mode test et les webhooks signés.
- Ajouter la gestion des bannières et médias depuis le back-office.
- Valider les informations légales, CGV, retours, délais et coordonnées de l’éditeur avant publication.

Ne pas activer de paiement réel tant que ces règles et informations n’ont pas été confirmées par Revert. Le montant de 60 € précédemment évoqué est une estimation, pas un tarif de livraison.
</details>

<details>
  <summary>Vérification</summary>

```bash
npm run test:catalogue-import
npm run lint
npx tsc --noEmit
npm run build
```
</details>

---

## Architecture

<table>
  <tbody>
    <tr><td><code>src/app/</code></td><td>routes publiques, espace client, administration et API.</td></tr>
    <tr><td><code>src/components/</code></td><td>navigation, pages boutique et configurateur.</td></tr>
    <tr><td><code>src/lib/</code></td><td>accès PostgreSQL, authentification, validation et catalogue.</td></tr>
    <tr><td><code>database/migrations/</code></td><td>schéma relationnel et évolutions versionnées.</td></tr>
    <tr><td><code>scripts/</code></td><td>migrations, création du premier administrateur et import du catalogue.</td></tr>
    <tr><td><code>public/images/</code></td><td>photos et autres ressources statiques.</td></tr>
  </tbody>
</table>

<p align="center">
  <a href="https://dispocejour.fr">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/1000018185.png" />
      <source media="(prefers-color-scheme: light)" srcset="assets/1000018184.png" />
      <img src="assets/1000018184.png" width="96" alt="DispoceJour.fr" />
    </picture>
  </a>
</p>
