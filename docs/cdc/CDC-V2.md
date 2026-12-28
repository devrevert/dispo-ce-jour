# Cahier des charges produit et technique — DispoceJour.fr V2

**Version :** 1.0 — **Statut :** proposition de cadrage à valider par le propriétaire du site  
**Périmètre :** refonte de l’expérience boutique, évolution du catalogue et assainissement technique à partir de la V1 existante.

> Les objectifs chiffrés ci-dessous sont des cibles de pilotage proposées, pas des résultats acquis. Les règles de prix, de stock, de livraison, de devis et de paiement restent à confirmer par le métier avant leur implémentation.

## 1. Objectifs de la V2 et positionnement

### Positionnement

DispoceJour.fr est une boutique de fournitures techniques pour professionnels et particuliers : électricité, serrurerie et, en V2, visserie, fixations et consommables transverses. La V2 doit rendre ces trois portes d’entrée immédiatement compréhensibles, faciliter la recherche d’une référence technique et préparer un parcours transactionnel fiable.

### Évolution depuis la V1

| Domaine | V1 constatée | Cible V2 |
|---|---|---|
| Catalogue | Deux univers, dont « Consommable » sous Électricité | Trois univers de premier niveau ; consommables déplacés avec visserie et fixations |
| Accueil | Entrées Électricité et Quincaillerie-Serrurerie | Hero asymétrique 2 + 1 : deux cartes métiers, puis une entrée transversale pleine largeur |
| Recherche | Recherche instantanée, pages de recherche et guide présents | Recherche multi-critères cohérente, tolérante et exploitable au clavier/mobile |
| Outils métier | `GuidedFinder` et `CylinderConfigurator` présents | Accès contextualisé, résultats explicables et transfert maîtrisé vers fiche/panier/devis |
| CSS | `src/app/globals.css` est volumineux (environ 220 Ko selon le cadrage fourni) | Styles découpés par tokens, composants et zones fonctionnelles, sans régression visuelle |
| Routes | Routes App Router et zones boutique/admin à clarifier | Frontières nettes, layouts dédiés et contrôle d’accès serveur sur chaque route admin |
| Commerce | Base relationnelle et socle de commandes présents ; panier V1 décrit comme local et indicatif | Règles de commande, paiement, devis et stock définies explicitement avant activation |

### Cibles de pilotage proposées

Établir les mesures V1 sur une période de référence avant de comparer. Cibles initiales à recalibrer après instrumentation :

- réduire de 15 % le taux de recherche sans résultat en 3 mois ;
- augmenter de 10 % le taux de clic vers une fiche depuis l’accueil/recherche ;
- augmenter de 8 % le taux d’ajout au panier depuis une fiche ;
- maintenir le taux de conversion sans hausse du taux d’erreur au checkout ;
- atteindre les seuils Core Web Vitals « bons » sur au moins 75 % des visites mobiles réelles ;
- suivre séparément les parcours du guide, du configurateur et des trois univers.

Événements minimum : `search_submitted`, `search_no_result`, `search_result_clicked`, `universe_clicked`, `guided_finder_started/completed`, `cylinder_config_started/completed`, `add_to_cart`, `quote_requested`, `checkout_started`, `purchase_completed`. Ne collecter aucune donnée personnelle dans les événements analytiques.

## 2. Design system et charte UI V2

### Tokens

| Token | Valeur | Usage |
|---|---|---|
| `--color-ink` | `#0D1117` | Texte fort, navigation, fonds sombres |
| `--color-black` | `#000000` | Contraste, surfaces d’accent |
| `--color-brand` | `#FFC107` | CTA primaire, repères, focus décoratif |
| `--color-metal` | `#9CA3AF` | Texte secondaire, bordures et pictogrammes |
| `--color-studio` | `#F4F5F7` | Fond photo des fiches et cartes produit |
| `--color-surface` | `#FFFFFF` | Surfaces de lecture |
| `--color-text` | `#17191D` | Texte principal sur surface claire |
| `--color-border` | `#D9DDE3` | Séparateurs et champs |

Contraste texte/fond conforme WCAG 2.2 AA. Le jaune n’est pas utilisé seul pour porter une information ni comme couleur de petit texte sur blanc. États focus visibles, erreurs expliquées en texte, commandes accessibles au clavier, cibles tactiles de 44 px minimum.

### Typographie et mise en page

- Conserver la police de marque déjà configurée si elle est licenciée et servie localement ; sinon utiliser une sans-serif système. Définir une échelle responsive documentée (titres, texte, légendes) et limiter à deux graisses principales.
- Conteneur éditorial maximum proposé : 1280 px, gouttières 24–40 px desktop et 16 px mobile. Utiliser une grille 12 colonnes desktop, 6 tablette, 4 mobile ; espacement sur base 4/8 px.
- Formulaires, boutons, cartes, badges de stock, fil d’Ariane, filtres, pagination, états vide/chargement/erreur et tableaux admin doivent être des composants partagés.
- Photos produit : surface studio `#F4F5F7`, objet détouré ou cadré de façon homogène, ratio constant, zoom sur fiche, texte alternatif descriptif. Ne pas ajouter de fond incrusté si l’image source est déjà détourée. Les photos de catégories restent distinctes des visuels produit.

### Stratégie CSS

1. Relever les sélecteurs, collisions, styles morts et dépendances de `globals.css` avant déplacement ; produire des captures de référence des pages clés.
2. Créer `src/styles/tokens.css`, `src/styles/base.css` et des feuilles co-localisées aux zones ou composants (par exemple `home.module.css`, `product.module.css`, `admin.module.css`). Garder dans `globals.css` uniquement reset, tokens importés et styles globaux nécessaires.
3. Migrer par parcours, supprimer les règles mortes après vérification, conserver une convention de nommage et bannir les styles globaux accidentels sur `button`, `section` et `a`.
4. Vérifier les thèmes clair/sombre uniquement là où le produit les prend en charge ; ne pas supposer que le thème GitHub gouverne le site.

## 3. Architecture de l’information et nouveau catalogue

### Univers et familles

Les univers de premier niveau sont des catégories distinctes, `parent_id IS NULL`, identifiées par des slugs stables. Le libellé public de l’univers serrurerie peut être « Serrurerie » ; préserver les libellés existants là où ils portent une information métier jusqu’à validation éditoriale.

| Univers | Familles V2 |
|---|---|
| Électricité (`electricite`) | Appareillage et tableau électrique ; Câble et rallonge ; Conduit ; Éclairage ; Mesure et détection |
| Serrurerie (`serrurerie`, slug cible à arbitrer) | Agencement et ameublement ; Boîte aux lettres ; Coffre et boîte à clés ; Contrôle d’accès ; Cylindre ; Équipement porte/fenêtre ; Portail ; Verrou/serrure/cadenas |
| Visserie & Consommables (`visserie-consommables`) | Visserie et fixations ; Adhésifs isolants ; Piles et batteries ; Protection EPI ; Raccordement ; Rubans et attaches |

Le choix entre « Visserie & Consommables » et « Visserie & Autres » est éditorial ; le présent document utilise « Visserie & Consommables ». Les sous-familles exactes, attributs filtrables et affectations de produits sont à inventorier depuis le catalogue importé avant migration. Les six sous-familles listées dans le besoin sont le périmètre minimal connu, pas une liste réputée exhaustive.

La catégorie générique V1 `consommable` devient `consommables` sous le nouvel univers et reste visible pendant la migration afin que les produits existants sans affectation de sous-famille confirmée ne disparaissent pas. Après rapprochement avec l’export catalogue, les produits pourront être affectés aux familles précises sans déduction depuis leur seul nom.

### Règles de nommage et URL

- Slugs minuscules, ASCII, séparés par des tirets, uniques et stables ; libellés français accentués conservés dans le contenu.
- Conserver les URL déjà publiées des univers Électricité et Serrurerie ; pour le nouvel univers, utiliser `/catalogue/visserie-consommables/{famille}` et, si une sous-famille est nécessaire, `/catalogue/visserie-consommables/consommables/{sous-famille}`.
- Une seule URL canonique par contenu, `rel=canonical`, sitemap sans anciennes URL, fil d’Ariane cohérent et liens internes mis à jour.
- Ne pas réutiliser un slug d’une catégorie supprimée pour un sens différent.

### Plan de migration SQL `006`

Créer `database/migrations/006_visserie_catalogue.sql`, transactionnelle et relançable, avec sauvegarde préalable et contrôle des préconditions :

1. Ajouter le nouvel univers racine dans `categories` (slug stable `visserie-consommables`) et garantir que sa hiérarchie n’est pas confondue avec la colonne `univers`, qui sert actuellement aux valeurs `commun/pro/particulier`.
2. Trouver la catégorie consommable par son slug et déplacer sa catégorie/familles/sous-familles sous le nouvel univers, en conservant les identifiants autant que possible pour préserver `produits.categorie_id`.
3. Créer ou réconcilier la famille `visserie-fixations` à partir de la sous-famille existante `visseries-fixations`. Déplacer les sous-familles consommables restantes sous le nouvel univers, préserver leur slug si possible et réconcilier les doublons par mapping explicite.
4. Mettre à jour les ordres d’affichage, descriptions, images et attributs de navigation. Ne pas changer le stock, les prix, les références ni la visibilité des produits dans cette migration.
5. Insérer les redirections permanentes dans une table dédiée (`url_redirects`: `source_path` unique, `target_path`, `status_code` limité à 301, timestamps) ou dans le mécanisme de redirects existant après inventaire. Ajouter au minimum une règle couvrant `/catalogue/consommable` et ses descendants, y compris les anciennes formes `/electricite/consommable/...` si elles ont été publiées. Cibles explicites par ancien sous-slug ; pas de redirection globale vers une page sans rapport.
6. Contrôler les produits sans catégorie, doublons de slugs, parents incohérents, routes et images manquantes avant `COMMIT`. Journaliser le nombre d’éléments déplacés.

Déploiement : sauvegarde DB → migration compatible → déploiement applicatif qui lit les trois univers → purge/revalidation du cache → vérification des redirections, sitemap et liens. Préparer un script de rollback documenté avant production ; ne jamais supprimer les anciens enregistrements avant validation des associations et redirections.

### Images de catégories

La V1 contient notamment `public/images/categories/electricite/famille/consommable/...` et la sous-famille `visseries-fixations.webp`. Cible proposée :

```text
public/images/categories/
  electricite/{electricite.webp,famille/...}
  serrurerie/{serrurerie.webp,famille/...}
  visserie-consommables/
    visserie-consommables.webp
    famille/visserie-fixations/{visserie-fixations.webp,sous-famille/...}
    famille/consommables/{consommables.webp,sous-famille/adhesifs-isolants.webp,piles-batteries.webp,protection-epi.webp,raccordement.webp,rubans-attaches.webp}
```

Réutiliser les fichiers sources existants en les déplaçant ou en les copiant selon la stratégie de compatibilité. Durant la transition, conserver les anciens chemins si des contenus ou intégrations les référencent. Vérifier `src/lib/category-navigation.ts`, `src/lib/catalog.ts`, `StorePages.tsx`, les seeds et l’importateur : aucune navigation ne doit garder une catégorie codée en dur sous Électricité.

## 4. Accueil et Hero 2 + 1

### Wireframe desktop

1. En-tête : logo officiel, recherche centrale avec suggestions, accès compte, panier/devis ; navigation compacte vers les trois univers.
2. Hero dans le premier écran : titre et sous-titre éditoriaux existants validés par le métier, puis deux cartes de même poids en grille 50/50 (Électricité, Serrurerie). Image réelle de catégorie, voile de contraste local, titre, phrase d’aide validée, CTA « Explorer … ».
3. Sous les deux cartes, dans le flux direct et sans carrousel : bandeau pleine largeur « Visserie & Consommables », fond clair studio, accent jaune fin, texte court, CTA visible. Cette entrée est secondaire par sa hauteur, jamais par son accessibilité.
4. Après le hero : preuve de service uniquement avec faits confirmés (livraison, stock, accompagnement), sélections catalogue, accès au GuidedFinder, mise en avant configurateur cylindre, contenus conseils, puis footer.

Les cartes principales ont hauteur minimale 320 px à large écran, aspect ratio proche de 1.4:1 et recadrage cohérent. Le bandeau inférieur a une hauteur de 120–160 px, texte à gauche et CTA à droite. Pas d’information essentielle uniquement dans l’image.

### Wireframe mobile

En-tête compact avec recherche accessible immédiatement. Empiler Électricité puis Serrurerie en cartes d’au moins 180 px, puis le bandeau Visserie & Consommables dans la première séquence de scroll. Chaque carte conserve un CTA contrasté et une zone cliquable claire ; pas de hover requis. À 320 px de largeur, titres et boutons ne se chevauchent pas. Éviter les CTA fixes qui masquent le contenu.

### Micro-interactions et états

- Survol desktop : image zoomée très légèrement (1.02 maximum), élévation/bordure douce et flèche déplacée de quelques pixels ; transition 160–220 ms, jamais de flash jaune plein écran.
- Focus clavier reprend un contour net AA ; active/pressed donne un retour visuel immédiat. Les cartes sont des liens sémantiques et non des `div` cliquables.
- Respect de `prefers-reduced-motion`; désactiver zoom et transitions non essentielles dans ce mode.
- États image manquante, chargement, erreur et contenu absent prévus. Aucun faux compteur, avis, disponibilité ou argument commercial.

### Enchaînement jusqu’au footer

Après le Hero : (1) recherche ou sélections de produits publiés, (2) univers/familles populaires selon données disponibles, (3) encart GuidedFinder, (4) encart configurateur cylindre dans le contexte serrurerie, (5) conseils/FAQ éditorialisés, (6) footer avec navigation univers, liens légaux et contact réellement configurés. N’afficher que des sections alimentées et validées ; une section vide est retirée plutôt que maquillée par des données inventées.

## 5. Parcours clés et évolutions fonctionnelles

### Recherche multi-critères

- Recherche référence, désignation, marque, univers, famille, sous-famille et attributs pertinents (dimensions, matière, diamètre, tension, indice, compatibilité selon famille).
- Suggestions après délai court avec annulation de requêtes précédentes, mise en évidence du terme, navigation clavier (`↑`, `↓`, `Entrée`, `Échap`) et bouton « Voir tous les résultats ».
- Tolérer accents, casse, espaces et variantes de séparateurs. Ne pas élargir silencieusement une recherche technique avec des correspondances approximatives trompeuses.
- Filtres avec compte de résultats, tri explicite, URL partageable et état vide proposant terme proche ou univers pertinent.
- L’API valide et borne la longueur, les filtres et la pagination ; indexer les champs réellement consultés. Éviter `SELECT *` et les requêtes N+1.

### GuidedFinder et CylinderConfigurator

- `GuidedFinder` devient une entrée d’aide secondaire claire (« Je ne sais pas quelle référence choisir »), contextualisée depuis accueil, univers et états sans résultat. Chaque question explique son utilité ; retour arrière conserve les choix. Rendu clavier/lecteur d’écran, progression, sortie, résultat avec critères retenus et alternatives.
- `CylinderConfigurator` reste contextualisé aux cylindres. Contrôles de saisie par étape, résumé éditable, unités explicites, avertissement de mesure et compatibilités confirmées depuis les données fournisseur.
- Aucun montant ou délai estimé ne devient une promesse commerciale sans calcul serveur validé. Pour l’instant, le document V1 indique que les suppléments peuvent être à confirmer et que le panier indicatif ne constitue ni commande ni réservation.
- Transfert vers produit/panier/devis avec configuration sérialisée et validée côté serveur ; enregistrer la version de configuration et les choix pour pouvoir reproduire une demande.

### Panier, devis et compte professionnel

- Clarifier avant développement : parcours achat direct, devis, ou les deux ; paiement accepté, transport, seuils, TVA, frais, durée de validité et politique de réservation.
- Le serveur recalcule prix, TVA, disponibilité, frais et totaux au checkout ; le navigateur ne fait qu’afficher un aperçu. Une commande doit figer un snapshot de référence, désignation, prix, taxe, quantité et adresses.
- Panier persistant entre visite anonyme et compte, fusion sans perte, quantités validées, disponibilité et erreurs de prix visibles avant confirmation.
- Espace pro proposé : raison sociale, SIRET/TVA si requis, adresses, contacts, historique, duplicata de commande, demandes de devis et rôles de collaborateurs. Validation, règles de compte, paiement différé et tarifs pro sont à définir par le métier ; ne pas les déduire du simple rôle « client » existant.
- Devis avec statut, version, lignes et configuration, date de validité, identité demandeur et réponse administrateur ; confirmation explicite si une conversion devis → commande est permise.

### Disponibilité

La migration 005 fournit déjà des marqueurs de réapprovisionnement et de mise en avant, mais pas à elle seule une intégration d’inventaire en temps réel. Définir la source de vérité, la fréquence, les emplacements, les états (disponible, faible stock, sur commande, indisponible), la marge de sécurité et la politique de réservation. Ne jamais présenter `stock_dispo` comme temps réel tant que le flux fournisseur/ERP et son horodatage ne le garantissent pas.

## 6. Évolutions techniques, données et sécurité

### App Router

Auditer les routes concrètes avant réorganisation : le dépôt contient des routes `src/app/(shop)` et `src/app/(admin)` documentées, ainsi que des routes sous `src/app/admin` et une route catch-all `src/app/[...segments]`. Les Route Groups ne créent pas de segment URL : les deux arborescences `admin` doivent être consolidées pour éviter doublons et comportements ambigus.

Structure cible indicative :

```text
src/app/
  (shop)/ ...
  (admin)/admin/...       # une seule implémentation des pages admin
  api/(shop)/...
  api/(admin)/...
  layout.tsx
  globals.css             # base minimale uniquement
src/components/{catalog,layout,product,search}/
src/features/{guided-finder,cylinder-configurator,cart}/
src/lib/{auth,db,seo,validation}/
src/styles/{tokens,base}.css
```

Les groupes API sont indicatifs : les endpoints finaux ne doivent pas changer sans compatibilité client documentée. Ne pas déplacer les composants métier uniquement pour obtenir cette arborescence ; conserver une frontière claire et migrer par étapes.

### Base de données et données catalogue

- Ajouter la migration `006` décrite plus haut après inventaire du schéma réel et des slugs importés.
- Modéliser l’univers par relation parent/enfant (ou colonne dédiée après migration explicite). La colonne `categories.univers` actuelle est contrainte à `commun/pro/particulier` dans la migration 004 ; ne pas la remplacer implicitement par les noms de métiers.
- Normaliser les attributs de filtre progressivement : JSONB peut rester pour les attributs variables mais requêtes fréquentes doivent disposer d’index GIN/colonnes typées selon mesures. Unités et valeurs normalisées par famille.
- Contraintes et index sur slugs, parents, catégorie, référence, disponibilité, prix et chemins de redirection. Migrations additives d’abord, backfill, validation, puis retrait différé des structures obsolètes.
- Import catalogue idempotent : rapport d’erreurs, mapping de catégories, simulation avant écriture, journal de lots, aucune perte silencieuse d’images ou de références.

### SEO et images

- Redirections 301 testées avec conservation des requêtes utiles, sitemap actualisé, canonical, métadonnées uniques et données structurées Product/Breadcrumb uniquement quand les champs sont fiables.
- Next/Image avec tailles adaptées, `sizes`, dimensions pour limiter CLS, formats WebP/AVIF selon support et image source conservée. Ne pas convertir à perte les assets texte/logo ; gérer les domaines distants par allowlist.
- Charger les images hero prioritaires avec priorité adéquate ; lazy-load les images sous la ligne de flottaison. Ne pas précharger toutes les images de catégories.

### Performance et sécurité

- Mesurer LCP, INP, CLS terrain et synthétiques ; réduire le JS client, préférer rendu serveur pour contenu stable, cache explicite avec invalidation après mutation admin/catalogue.
- Chaque mutation exige authentification/autorisation côté serveur, validation de schéma, contrôle d’origine/CSRF sur session cookie, cookies `HttpOnly`, `Secure`, `SameSite` adaptés et requêtes SQL paramétrées.
- Étendre le rate limiting distribué aux endpoints sensibles (auth, recherche coûteuse, devis, mutations), avec seuils configurables, réponses 429 et journal sans secret/adresse brute. Le socle `003_auth_rate_limit.sql` et les contrôles d’origine existants sont à réutiliser.
- Vérifier RBAC admin/gestionnaire/client, refus par défaut, prévention IDOR, rotation/révocation de session, expiration, mots de passe hachés avec algorithme robuste, secrets uniquement en variables serveur.
- Stocker les paiements chez un PSP ; ne jamais stocker de données carte. Vérifier signature et idempotence des webhooks, transitions de statut côté serveur et journaliser les événements métier.
- Ne pas exposer email, SIRET ou adresses dans les logs analytiques ; durée de conservation et droits d’accès définis avec le responsable métier.

## 7. Roadmap, MVP V2 et recette

### Phases proposées

| Phase | Priorité | Livrables | Sortie de phase |
|---|---|---|---|
| 0 — Cadrage & audit | Bloquant | Inventaire routes, données, slugs, photos, flux stock/prix, baseline UX/perf, règles métier manquantes | Arborescence validée, règles commerce arbitrées, mapping catalogue signé |
| 1 — Socle & catalogue | MVP | Tokens/composants, assainissement CSS par tranches, migration 006, mapping catégories/images, redirects | Données cohérentes, routes canoniques et anciennes URLs vérifiées |
| 2 — Accueil & découverte | MVP | Hero 2+1 responsive, navigation 3 univers, recherche multi-critères, états accessibles | Parcours accueil→catégorie→produit utilisable mobile/clavier |
| 3 — Outils & conversion | MVP | Intégration Guide/configurateur, fiche, panier et devis selon règles validées, disponibilité clairement qualifiée | Totaux et statuts calculés/validés côté serveur, aucun faux stock |
| 4 — Espace client & back-office | MVP | Gestion compte/adresses, commandes/devis, gestion catalogue et permissions consolidées | RBAC et parcours métier de bout en bout validés |
| 5 — Optimisation V2.1 | Après lancement | Filtres enrichis, compte pro avancé, favoris/alertes, recommandations si données disponibles, optimisation conversion | Basée sur télémétrie et retours, sans dégrader performance |

L’ordre des phases 3 et 4 peut changer après décision du modèle commercial. Paiement en ligne, tarification pro, stock multi-entrepôt et intégration ERP sont hors MVP tant que leurs règles et fournisseurs ne sont pas explicitement confirmés.

### Checklist de recette

**Catalogue et SEO**

- [ ] Chaque produit conserve référence, prix, stock et catégorie après migration ; totaux avant/après documentés.
- [ ] Trois univers affichés dans navigation, accueil, recherche et administration ; consommable absent des familles Électricité.
- [ ] Six familles transverses minimales accessibles, sous-familles et images résolues, aucun lien mort.
- [ ] Anciennes URL `/electricite/consommable/...` et formes `/catalogue/consommable/...` redirigent en 301 vers la bonne cible ; pas de boucle ni chaîne inutile.
- [ ] Sitemap, canonical, fil d’Ariane et métadonnées correspondent aux nouvelles URLs.

**UX et accessibilité**

- [ ] Desktop : deux cartes principales côte à côte et bandeau transversal pleine largeur sous elles, sans chevauchement en 1280/1024 px.
- [ ] Mobile 320/375/430 px : pile logique, CTA visibles, recherche utilisable, pas de débordement horizontal.
- [ ] Hover/focus/active, navigation clavier, lecteur d’écran, contrastes AA et réduction de mouvement vérifiés.
- [ ] Recherche gère accents, référence, aucun résultat, chargement, erreur, annulation et pagination.
- [ ] Guide/configurateur conservent les réponses au retour arrière et annoncent progression/erreurs.

**Commerce et sécurité**

- [ ] Prix, taxes, quantités, disponibilité et total recalculés côté serveur ; modification client falsifiée refusée.
- [ ] Panier anonyme et compte, devis et statuts suivent les règles écrites ; aucune configuration indicative n’est présentée comme commande ferme.
- [ ] Contrôle d’accès vérifié pour client, gestionnaire et administrateur, y compris accès direct aux API.
- [ ] CSRF/origine, rate limit, validation, erreurs non bavardes, idempotence webhook et audit admin vérifiés.

**Technique et performance**

- [ ] Pas d’erreur console/runtime, d’asset absent, de requête N+1 ou de régression de navigation.
- [ ] Images dimensionnées, formats optimisés, CLS maîtrisé ; mesures CWV consignées par type d’appareil.
- [ ] Routes admin dupliquées consolidées et routes publiques historiques documentées.
- [ ] Migrations applicables sur copie représentative, relançabilité/rollback documentés et sauvegarde restaurable.

## Décisions métier à obtenir avant engagement de réalisation

1. Libellé final et slug canonique de l’univers serrurerie ; arbitrage « Visserie & Consommables » ou « Visserie & Autres ».
2. Liste exhaustive et mapping des catégories, sous-catégories, produits et références importées.
3. Modèle de vente : prix TTC/HT visibles selon audience, TVA, paiement, devis, livraison, retours, réservation et tarification pro.
4. Source et SLA de disponibilité (ERP/fournisseur), définition du stock affichable et gestion des ruptures.
5. Mesure initiale et outil analytique approuvé, seuils KPI définitifs et règles de conservation des données.
