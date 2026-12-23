# DispoceJour.fr

Prototype de boutique en ligne pour du matériel électrique, de l’éclairage et de la quincaillerie-serrurerie. Le site est construit avec Next.js App Router, React et TypeScript. La référence de conception actuellement présente dans le dépôt est [`maquette/DispoceJour.fr — Site complet (PC et mobile).html`](<maquette/DispoceJour.fr — Site complet (PC et mobile).html>).

> **État du projet : prototype front-end.** Les pages, filtres et parcours de démonstration fonctionnent, mais le catalogue affiché est codé en dur. Il n’y a pas encore de stock réel, d’authentification, de paiement, de gestion de commande ni de back-office connecté. Les mentions « disponible » et les tarifs affichés ne constituent donc pas une promesse commerciale.

## Découvrir le site

Le parcours proposé est celui d’une boutique :

1. **Accueil** : présentation des deux univers, sélections de produits, avis, informations sur le site et bouton « Commencer » du filtre intelligent.
2. **Catalogue** : choix d’une famille, filtres par attribut et prix, résultats paginés. La recherche de l’en-tête cherche dans les noms, catégories et attributs du jeu de démonstration.
3. **Fiche produit** : descriptif, tarif indicatif, caractéristiques et, selon le produit, ajout au panier ou accès au configurateur.
4. **Recherche guidée** : l’accueil permet de choisir un univers, une famille, des attributs et une tranche de budget. Les options sont illustrées par les visuels locaux des catégories ; les résultats utilisent provisoirement un visuel de famille, explicitement signalé en attendant les photos produit officielles. Les attributs ont des pictogrammes. Le rayon Cylindres propose en plus le configurateur dédié.
5. **Espace client de démonstration** : favoris et panier sont conservés dans le stockage local du navigateur. Le panier mène aux pages `/commande` et `/commande/confirmation`, qui indiquent qu’aucun achat ni paiement réel n’est effectué. Le compte n’est pas connecté à un service d’authentification ; le suivi de commande n’enregistre ni ne transmet de numéro ou d’adresse e-mail.
6. **Informations** : conseils, services, contact, livraison, retours, conditions de vente, mentions légales, confidentialité et cookies. Les coordonnées et prestations s’inspirent des informations publiques de REVERT ; les champs juridiques manquants sont indiqués comme à compléter. Les CGV restent préparatoires tant que la vente en ligne n’est pas active.

Les catégories du catalogue sont Électricité (éclairage, appareillage, mesure, câbles, conduits et consommables) et Quincaillerie-Serrurerie (portes et fenêtres, serrures, cylindres, contrôle d’accès, portails, coffres, boîtes aux lettres et agencement).

## Tarifs et règles de prix

Les montants suivants proviennent des exemples statiques de [`src/lib/catalog.ts`](src/lib/catalog.ts). Ils sont exprimés en euros dans l’interface, sans règle de TVA, stock ni frais de livraison raccordée. Les prix barrés sont des valeurs de comparaison de démonstration, non des promotions vérifiées.

| Produit d’exemple | Prix affiché | Prix barré éventuel |
| --- | ---: | ---: |
| Cadenas haute sécurité à anse protégée 80 mm | 130,90 € | — |
| Barillet renforcé magnétique double entrée | 182,00 € | — |
| Barillet 30 × 30 avec 3 clés | 14,90 € | 29,90 € |
| Barillet connecté à empreinte | 149,00 € | — |
| Lot de 5 barillets 30 × 30 | 49,00 € | — |
| Ampoule LED connectée E27 6,8 W | 24,90 € | — |
| Pack de 4 ampoules LED E27 | 9,90 € | 14,90 € |
| Lot de 10 ampoules LED GLS E27 | 14,90 € | 29,90 € |
| Ampoule à filament ambrée E27 | 6,90 € | — |
| Disjoncteur différentiel 40 A type A | 39,90 € | — |
| Tableau électrique 3 rangées, 39 modules | 129,00 € | — |
| Poignée de porte inox sur plaque | 29,90 € | — |
| Boîte aux lettres normalisée anthracite | 59,90 € | — |
| Rallonge électrique 25 m 3G1,5 | 34,90 € | — |
| Détecteur de tension sans contact | 19,90 € | — |
| Coffre-fort à code 25 L | 89,00 € | 149,00 € |
| Enrouleur de chantier 25 m | 49,90 € | 89,90 € |
| Gaine ICTA Ø20, couronne de 100 m | 24,90 € | 39,90 € |
| Kit de visserie, 300 pièces | 12,90 € | — |
| Cadenas à code Bluetooth | 49,90 € | — |
| Lot de 4 cadenas haute sécurité | 39,90 € | 79,90 € |
| Poignées de porte noires, lot de 5 paires | 10,00 € | — |
| Prise étanche IP44, lot de 6 | 12,90 € | 24,90 € |
| Détecteur de tension à écran LCD | 29,90 € | — |
| Cadenas laiton 50 mm | 12,90 € | 16,90 € |
| Rallonge électrique 10 m 3G1,5 | 14,90 € | 19,90 € |
| Rallonge électrique 5 m | 7,90 € | — |

Les cartes promotionnelles de l’accueil contiennent aussi quelques exemples séparés du catalogue principal. Leur prix peut donc différer de celui d’une fiche : modifier ou publier un tarif exige aujourd’hui de vérifier les deux sources.

### Configurateur de cylindres

Les trois prix de base du configurateur sont définis dans [`src/components/pages/CylinderConfigurator.tsx`](src/components/pages/CylinderConfigurator.tsx) :

| Modèle de démonstration | Prix de base |
| --- | ---: |
| ABUS Bravus MX Magnet, niveau 3 | 182,00 € |
| Barillet standard, niveau 1 | 14,90 € |
| Barillet connecté à empreinte, niveau 4 | 149,00 € |

Le prix indicatif est le prix du modèle multiplié par la quantité. Longueurs non standard, finition autre que laiton, options, clés supplémentaires, gravure, même clé, commande sur numéro, organigramme et cylindres spéciaux affichent **« suppléments à confirmer »** : le prototype ne leur attribue pas de montant arbitraire.

Les délais affichés sont eux aussi indicatifs et codés dans le configurateur : 10 à 15 jours pour une dimension courante hors besoin spécial ; 8 à 10 jours ouvrés pour certaines configurations non standard ou spéciales ; 25 à 30 jours ouvrés pour les demandes classées longues (notamment s’entrouvrants, organigramme, sur numéro ou gravure). Ils ne sont pas calculés depuis un stock fournisseur.

## Fonctionnement actuel

- **Filtres** : les facettes d’attributs sont dérivées des caractéristiques présentes sur les produits de la famille ; les rayons comportant des produits proposent aussi trois tranches de prix. Le bouton d’effacement réinitialise les filtres.
- **Navigation du catalogue** : le panneau des catégories reste au-dessus des pages de boutique ordinaires. Un clic sur une catégorie ou une sous-famille amène à la liste du catalogue ; remonter la page permet de retrouver le panneau. Les tunnels du filtre intelligent et du configurateur de cylindre en sont exemptés.
- **Résultats** : affichage de huit produits par page dans le catalogue. La recherche peut aussi retrouver une valeur d’attribut.
- **Panier et favoris** : stockage local du navigateur sous `dj-cart`, `dj-cart-count` et `dj-favorites`. Les données ne suivent pas le client sur un autre appareil et ne sont pas enregistrées sur un serveur.
- **Validation** : le panier permet de modifier les quantités et retirer un article. Les pages de commande sont une démonstration ; le paiement, la livraison et la création d’une commande réelle ne sont pas raccordés.
- **Compte / suivi** : formulaires de présentation uniquement ; aucune session, vérification de mot de passe ou interrogation de commandes n’est exécutée.
- **Base PostgreSQL** : une migration et des types existent, et une fabrique de pool PostgreSQL lit `DATABASE_URL`. Les pages boutique ne lisent ni n’écrivent actuellement ces tables.
- **API** : seule la route de santé `GET /api/health` est implémentée.

## Démarrer et vérifier (développeurs)

Prérequis : Node.js et npm. Les versions exactes des dépendances figurent dans [`package.json`](package.json) et [`package-lock.json`](package-lock.json).

```bash
npm install
npm run dev
```

Ouvrir `http://localhost:3000`. Pour vérifier le projet :

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

En développement, Next.js écrit dans `.next-dev`; le build et le serveur de production utilisent `.next`. Aucune migration automatique ni fichier `.env.example` n’est fourni. `DATABASE_URL` n’est nécessaire que si du code appelle ultérieurement le helper PostgreSQL ; la boutique actuelle fonctionne sur ses données locales de démonstration.

### Routes principales

| URL | Contenu actuel |
| --- | --- |
| `/` | Accueil et filtre intelligent |
| `/catalogue`, `/catalogue/tout` | Catalogue général |
| `/catalogue/electricite`, `/catalogue/quincaillerie-serrurerie` | Univers et familles |
| `/catalogue/<famille>` | Produits, sous-familles et filtres de la famille |
| `/catalogue/<famille>/<sous-famille>` | Produits filtrés pour une sous-famille |
| `/catalogue/destockage`, `/promotions` | Produits avec prix barré |
| `/produit/<id>` | Fiche d’un produit de démonstration |
| `/configurateur-cylindre` | Parcours de configuration en neuf étapes |
| `/recherche-guide?category=<slug>` | Guide ouvert sur une famille précise |
| `/recherche?q=...` | Recherche dans les exemples de catalogue |
| `/panier`, `/favoris`, `/compte` | Pages de démonstration locales |
| `/commande`, `/commande/confirmation` | Étapes fictives de commande ; aucun achat ni paiement réel |
| `/conseils`, `/services`, `/contact` | Pages d’information |
| `/suivi-commande`, `/livraison-retrait`, `/retours-garanties` | Informations ; le suivi n’est pas connecté |
| `/conditions-generales-vente`, `/mentions-legales`, `/confidentialite`, `/cookies` | Textes préparatoires, informations légales à compléter ou valider |
| `/api/health` | Indicateur technique de santé |

Les pages d’administration et certaines API souhaitées ne sont pas encore créées. Les dossiers réservés sous `src/app/(admin)`, `src/app/(shop)` et les dossiers métier sous `src/app/api` ne sont pas des fonctionnalités navigables ; seule l’API `api/health` est active.

## Repères pour le propriétaire et le responsable du site

### Ce que le prototype permet de présenter

- Les univers, familles, exemples de produits, caractéristiques et parcours d’achat envisagé.
- La recherche guidée, les filtres, les favoris, le panier local et le configurateur de cylindres.
- Les rubriques de service et les pages légales à compléter.

### Ce qui peut être modifié aujourd’hui

Il n’existe pas d’écran d’administration. Les exemples de produits, attributs et tarifs du catalogue sont dans `src/lib/catalog.ts`; les onglets et exemples promotionnels de l’accueil sont dans `src/app/page.tsx`; les étapes, modèles, prix de base et délais du configurateur sont dans `src/components/pages/CylinderConfigurator.tsx`; les textes d’information sont dans `src/lib/catalog.ts`. Toute modification nécessite donc une intervention de développement, une vérification, puis un nouveau déploiement.

### Fonctions à prévoir dans un futur back-office

Les emplacements sous `src/app/(admin)/admin/` préservent une organisation possible, mais aucun écran ne fonctionne encore. Le besoin métier à cadrer pourra inclure :

- création, modification, activation et archivage de produits, avec références, catégories, marques, fournisseurs, descriptions, visuels et documents ;
- gestion des attributs par famille, des filtres, des valeurs autorisées et de leur ordre d’affichage ;
- gestion contrôlée des prix de vente, prix barrés, dates de promotion, lots, taxes et devises ;
- import et synchronisation de stock, disponibilité, délais, seuils et fournisseurs ;
- préparation des commandes, devis, retours, livraison et notifications, après raccordement à des services réels ;
- configuration des options de cylindres, règles de compatibilité, suppléments et délais, avec validation commerciale avant publication ;
- gestion des contenus d’accueil, bannières, conseils et mentions légales ;
- comptes du personnel, rôles et permissions, journal des changements, exports et indicateurs d’activité.

Les tarifs, conditions de vente, disponibilité, délais, garanties, modalités de retour et mentions légales doivent être fournis et validés par l’entreprise avant toute mise en production. Ce README ne vaut ni tarif officiel ni conseil juridique.

## Organisation des dossiers

Chaque dossier destiné à être conservé dans GitHub possède son propre README :

- [`database/`](database/README.md) : schéma relationnel et données de départ prévues.
- [`docs/`](docs/README.md) : documentation de projet et cahier des charges.
- [`maquette/`](maquette/README.md) : référence HTML visuelle et fonctionnelle.
- [`public/`](public/README.md) : fichiers statiques servis par le site.
- [`src/`](src/README.md) : code de l’application.
- [`AGENTS.md`](AGENTS.md) : consignes de travail pour les assistants et agents de code.

Les dossiers `.git`, `node_modules`, `.next` et `.next-dev` ne reçoivent pas de README : ce sont des métadonnées Git, des dépendances installées ou des sorties générées, non des sources à publier comme documentation fonctionnelle.
