# DispoceJour.fr — cahier des charges V2 ultime

**État :** cadrage produit et technique exploitable, avec limites de l’implémentation actuelle consignées ci-dessous.  
**Périmètre :** boutique publique, découverte et recherche produit, panier de démonstration, back-office et préparation du commerce réel.

## 1. Résultat recherché

DispoceJour doit permettre à un client qui connaît sa référence de la retrouver immédiatement, et à un client qui connaît seulement son besoin d’arriver au bon produit sans devoir comprendre toute l’arborescence. Les trois portes d’entrée restent **Électricité**, **Serrurerie** et **Visserie & Consommables**. Le panier, les guides et le configurateur doivent réduire les détours, tout en séparant nettement une simulation d’une vente réelle.

### Mesure du résultat

Les mesures suivantes sont des cibles à établir après instrumentation et comparaison avec une période de référence, pas des performances déjà constatées :

- baisse du taux de recherche sans résultat et du temps médian jusqu’à la fiche pertinente ;
- hausse du taux de clic résultat → fiche et fiche → ajout panier ;
- baisse du nombre d’étapes et des abandons entre panier et validation ;
- suivi séparé des recherches par référence, filtres, guide, configurateur et navigation ;
- Core Web Vitals dans la tranche « bonne » pour au moins 75 % des visites réelles.

Ne collecter ni e-mail, ni adresse, ni texte de recherche nominatif dans les événements analytiques.

## 2. Audit de l’existant et décisions UX

| Constat dans le projet | Décision V2 | Pourquoi cela aide le client |
|---|---|---|
| Le hero expose les trois catégories mais le catalogue réel dépend de PostgreSQL. Sans base accessible, le visiteur pouvait arriver sur un écran d’erreur technique. | Charger les produits côté serveur et rendre l’accueil/catalogue utilisables avec un état d’indisponibilité compréhensible. | Évite une erreur framework et distingue un incident de données d’un site entier hors service. |
| La recherche et les pages de catégories n’aident pas assez à comparer des références techniques. Les filtres ne permettaient qu’un choix par attribut. | Filtres multi-sélection, compte par valeur et filtres actifs amovibles ; privilégier des attributs propres à la famille. | Le client peut garder plusieurs critères de la même famille et voit comment le résultat change. |
| La page de catégorie ajoute un passage avant le produit lorsque les sous-familles sont nombreuses. | Afficher les sous-familles au-dessus des produits, garder les résultats et filtres sur la même page et autoriser un accès direct par menu. | Réduit les allers-retours entre rayons et liste de produits. |
| La fiche doit rassurer sans preuve fabriquée : références, prix, disponibilité, options et image produit sont des données de décision. | Montrer référence et disponibilité issues de la base ; ne jamais remplacer silencieusement une vraie image produit par une photo de catégorie. | Aide à valider qu’on a choisi le bon matériel et évite une représentation trompeuse. |
| Le bouton de validation n’était pas un achat réel et renvoyait vers un contact. | En attendant les règles commerciales, proposer une simulation avec récapitulatif et confirmation explicite « aucun achat enregistré ». | Permet de tester le parcours sans laisser croire qu’une commande ou un paiement a eu lieu. |
| Le footer était une liste de liens sans hiérarchie ni accès direct aux outils de choix. | Organiser les liens par catégories, accompagnement, compte et informations ; exposer guide et configurateur. | Le pied de page devient une voie de reprise utile pour les clients qui n’ont pas trouvé leur chemin. |
| Le schéma couvre produits et attributs JSON, mais pas de modèle dédié de déclinaisons, ni de flux fournisseur connecté identifié. | Ne pas inventer de références, prix, images, variantes, avis, stock temps réel ou délais. Étendre le modèle et importer un export fournisseur validé avant publication large. | Une gamme factice peut créer une erreur de compatibilité, de prix ou d’achat ; la complétude doit venir d’une source vérifiable. |
| L’administration existe déjà pour produits, catégories, commandes et contenu ; la liste des commandes n’est alimentée par aucun checkout public. | Garder les contrôles d’accès serveur, ajouter variantes/stock fournisseur et workflows après validation du modèle métier. | Le back-office doit piloter les mêmes données fiables que la boutique, sans exposer de faux états. |

Les décisions de filtres combinables, valeurs de filtres visibles, pages de listing scannables et checkout invité simplifié suivent les recommandations de recherche de [Baymard sur les pages de liste et filtres](https://baymard.com/blog/product-listing-page-plp-ux) et de [Baymard sur le checkout](https://baymard.com/blog/checkout-flow-ux-optimization). La recherche visible, la navigation de catégories et l’usage de filtres adaptés au contexte sont cohérents avec [NN/g sur les pages e-commerce d’accueil, catégorie et liste](https://www.nngroup.com/articles/ecommerce-homepages-listing-pages/) et [NN/g sur les pages produit](https://www.nngroup.com/articles/ecommerce-product-pages/). Ces références orientent la conception ; elles ne remplacent pas un test avec les clients DispoceJour.

## 3. Positionnement et règles de confiance

- Fournitures techniques pour l’électricité, la serrurerie, la visserie et les consommables.
- Priorité à la recherche par référence exacte, puis à la navigation guidée par besoin.
- Pas de promesse de livraison, stock, retour, service, prix pro, avis ou garantie sans source métier validée.
- Toute donnée manquante porte un état clair : « non renseigné », « à confirmer » ou « service indisponible » selon son sens réel.
- Le prototype de commande ne collecte ni n’envoie les données du formulaire et ne crée ni commande ni paiement.

## 4. Design system

| Élément | Règle |
|---|---|
| Couleurs | Encre `#0D1117`, noir `#000000`, jaune `#FFC107`, métal `#9CA3AF`, surface studio `#F4F5F7`, blanc. Le jaune n’est pas utilisé seul pour du petit texte sur blanc. |
| Formes | Angles carrés par défaut, cohérents avec la demande de marque ; ne pas ajouter d’arrondis décoratifs. |
| Typographie | Sans-serif lisible, une échelle responsive documentée, deux graisses principales ; titres et boutons explicites. |
| Grille | Contenu max proposé 1280 px ; gouttières 16 px mobile, 24–40 px desktop ; espacement multiple de 4/8 px. |
| Interaction | Cibles tactiles ≥44 px, focus clavier visible, états chargement/vide/erreur, animation réduite si `prefers-reduced-motion`. |
| Photos | Ratio homogène par type de carte. Image de catégorie pour catégorie, image officielle/source autorisée pour le produit. Alt utile, zoom fiche si plusieurs images disponibles. |
| CSS | Migrer progressivement `globals.css` en tokens et feuilles co-localisées, supprimer les règles mortes uniquement après vérification visuelle et garder les styles globaux pour reset/base. |

## 5. Catalogue et données

### Arborescence cible

- **Électricité** : appareillage/tableau, câble/rallonge, conduit/cheminement, éclairage, mesure/détection. Retirer la famille consommable de cet univers.
- **Serrurerie** : agencement/ameublement, boîtes aux lettres, coffres/boîtes à clés, contrôle d’accès, cylindres, équipements porte/fenêtre, portail, verrou/serrure/cadenas.
- **Visserie & Consommables** : visserie/fixations, adhésifs isolants, piles/batteries, protection EPI, raccordement, rubans/attaches. Les sous-familles exactes sont celles présentes dans le catalogue importé et validé.

La migration 006 réorganise la taxonomie et ajoute les redirections connues. Avant lancement, vérifier avec la base réelle ses préconditions, ses mappings et son rollback. Les anciennes URL `/electricite/consommable/...` doivent rediriger en 301 vers la famille correspondante ; toute route historique supplémentaire est extraite des logs/sitemap et ajoutée explicitement. Les slugs sont stables, minuscules et sans accents.

### Modèle produit à compléter

À réaliser après réception du fichier source du distributeur/fabricant :

1. Import staging avec référence fournisseur, référence fabricant, code EAN si fourni, catégorie, prix HT/TTC, taux de TVA, unité/conditionnement, attributs normalisés, image et droits d’utilisation, état de stock horodaté.
2. Rapport de rejets : références dupliquées, catégories non reconnues, attributs non conformes, unités ou TVA manquantes, prix incohérents et images invalides.
3. Modèle de déclinaisons : produit parent, SKU/référence variante unique, attributs dimension/couleur/matière, prix, image, stock/source de stock et statut de publication. Les variantes ne doivent pas être simulées à partir de noms.
4. Import relançable et idempotent, aperçu avant publication et journal des modifications admin.
5. Publication produit uniquement si les données nécessaires à son parcours d’achat sont validées.

L’objectif « un article réel pour chaque catégorie et sous-catégorie » est une règle de couverture d’import, pas une permission d’inventer. Le rapport d’import doit afficher chaque branche vide. Les visuels manquants doivent venir de fichiers fournis ou d’une source dont la licence autorise leur usage commercial ; conserver URL de provenance, licence et date de vérification.

## 6. Parcours et écrans

### Accueil

1. En-tête compact avec logo officiel, recherche large (référence, désignation, marque, attribut), compte et panier.
2. Deux cartes principales Électricité/Serrurerie au-dessus du pli, visuels lisibles, intitulé, sous-texte utile et zone cliquable entière.
3. Bandeau de catégorie pleine largeur Visserie & Consommables immédiatement après, visible sans interaction et accessible depuis la navigation.
4. Sélections de produits uniquement si elles sont nourries par de vrais produits publiés. Pas de carrousel automatique.
5. Entrée « Aidez-moi à choisir » pour GuidedFinder et entrée contextuelle au configurateur cylindre.
6. Conseils utiles seulement si les contenus existent et sont validés.

### Recherche et listing

- Recherche au clavier et tactile, tolérance à la casse/accents, références prioritaires, suggestions avec type de résultat identifié et navigation clavier.
- Résultats avec nombre total, tri explicite, cartes image/référence/prix/disponibilité et état sans résultat donnant des voies de sortie utiles.
- Filtres multiples dans un même groupe (OU), groupes combinés entre eux (ET), compte par valeur, puces appliquées retirables, effacement total et filtres propres à la famille.
- État des filtres représentable dans l’URL, pour partage/rechargement ; pagination ou « charger plus » stable, retour navigateur conservant les critères.
- Sur mobile, panneau de filtres accessible par un bouton visible et compteur de filtres actifs.

### Fiche produit

- Nom descriptif, référence, images autorisées, prix avec base fiscale cohérente, conditionnement, attributs et unité.
- Choix de variante avant ajout si plusieurs SKU existent ; quantité limitée par règle serveur ; disponibilité qualifiée et date de mise à jour si connue.
- Action principale unique et retour d’ajout de panier non ambigu. Produits complémentaires seulement s’ils sont éditorialement reliés.
- Produit introuvable/inactif : page claire et lien vers catégorie/recherche, sans fallback vers un autre article.

### Guide, configurateur, panier et achat

- GuidedFinder : questions métier courtes, retour sans perte, progression, résultat lié aux attributs catalogués et alternatives explicables.
- CylinderConfigurator : unités explicites, mesure récapitulée et modifiable, compatibilité issue des données produit, prix/suppléments clairement indicatifs jusqu’à validation.
- Panier : anonyme, persistant selon la règle validée, quantité éditable, suppression immédiate, prix et disponibilité revalidés côté serveur pour tout checkout réel.
- Checkout réel futur : invité d’abord, compte proposé sans bloquer, champs minimum, adresse de facturation préremplie depuis livraison, coûts et délais confirmés avant paiement, résumé final, idempotence et page de confirmation liée à une commande serveur.
- Prototype actuel : simulation sans POST, sans conservation de champs, sans confirmation d’achat réelle. Une mention visible évite la confusion.

### Pied de page

Quatre blocs : **Catalogue** (trois catégories), **Choisir/être aidé** (recherche guidée, configurateur), **Compte et suivi** (liens réellement actifs), **Informations** (contact et pages légales publiées). Ajouter les coordonnées et promesses commerciales seulement après validation. Le logo et une phrase courte rappellent l’offre ; aucun badge de confiance non vérifié.

## 7. Back-office

Les écrans produits, catégories, commandes et contenu déjà présents restent protégés côté serveur par `requireAdmin` et par l’authentification des API. Cible fonctionnelle :

- tableau produit : recherche, filtres actif/inactif, catégorie, stock, prix, édition, archivage et import staging ;
- éditeur variantes : SKU, attributs, prix, unité, média et stock par variante ; journal des changements ;
- catégories : arbre lisible, déplacement contrôlé, slug unique, aperçu de couverture produit et signalement des familles vides ;
- commandes : visibles seulement quand elles sont créées par un checkout serveur, statut autorisé, lignes figées, adresse, événements et historique ;
- contenu : brouillon, aperçu, publication et historique ;
- rôle `gestionnaire`/`admin` avec permissions opérationnelles définies avant mise en production ; journal des actions sensibles ;
- jamais présenter une commande importée ou créée par simulation comme commande payée.

## 8. Architecture et sécurité

- Une seule implémentation de chaque route admin sous une frontière dédiée ; inspecter routes concrètes avant déplacement, car les Route Groups n’ajoutent pas de segment URL.
- Remplacer progressivement la catch-all par routes typées catalogue, produit, panier, commande et pages CMS, sans doublons de chemins ; garder redirections explicites.
- Requêtes paramétrées, validation serveur pour toute écriture, contrôle d’origine/CSRF, rate limiting partagé, RBAC, cookies HttpOnly/SameSite, secrets hors client.
- Prix, TVA, frais, limites de quantité et stock recalculés côté serveur ; transactions et contraintes BDD ; clés d’idempotence pour création commande/paiement.
- Images optimisées, tailles responsive, lazy-load hors écran, priorité seulement sur les visuels réellement LCP ; formats WebP/AVIF selon pipeline.
- Objectifs Core Web Vitals mesurés sur trafic réel ; ne pas considérer un build local comme mesure de performance terrain.

## 9. Plan de livraison

| Phase | Livrable | Critère de sortie |
|---|---|---|
| 0 — Sources | Accès base, export catalogue fournisseur, conditions commerciales et inventaire des routes | Chaque champ métier a une source et un responsable identifié. |
| 1 — Socle | Routes uniques, migration catalogue/redirects testée sur copie, erreurs DB propres, tokens et structure CSS | Routes directes répondent, migration/rollback vérifiés, pas d’overlay d’erreur sur indisponibilité DB. |
| 2 — Trouver | Recherche exacte et par besoin, facettes multi-choix, URL partageable, listing/fiche fiables | Parcours par référence et parcours sans référence terminent sur produit pertinent avec critères conservés. |
| 3 — Catalogue | Import staging, couverture des feuilles, variantes, médias tracés | Pas de SKU publié sans référence et données de vente valides ; rapport de couverture complet. |
| 4 — Acheter | Panier serveur, devis si requis, règles livraison/TVA, paiement sandbox puis réel, emails | Totaux serveur cohérents, double clic idempotent, aucun stock négatif, notification confirmée. |
| 5 — Admin | Variantes, imports, commandes réelles, droits détaillés et audit | Les opérations sensibles sont testées sous chaque rôle ; erreurs récupérables. |
| 6 — Optimiser | Mesure parcours et tests avec clients, itérations sur points de friction | Baseline et décisions d’optimisation documentées, accessibilité et CWV contrôlés. |

## 10. Recette des parcours

1. **Référence connue** : rechercher une référence valide → résultat exact en premier → ouvrir fiche → vérifier image/référence/variante/prix/disponibilité → ajouter → contrôler quantité et ligne panier.
2. **Besoin sans référence** : choisir Électricité → ouvrir GuidedFinder → répondre/retourner → vérifier la pertinence des résultats → ouvrir la fiche sans perdre le contexte.
3. **Fixation** : ouvrir Visserie & Consommables → filtrer plusieurs tailles/matières → vérifier compte et puces → retirer un critère → comparer les fiches.
4. **Cylindre** : lancer configurateur → saisir mesures → modifier une étape → vérifier résumé → transférer une demande sans transformer une estimation en prix ferme.
5. **Simulation panier** : modifier quantité → poursuivre → renseigner les champs requis → simuler → constater l’absence d’ordre serveur, d’e-mail et de paiement.
6. **Admin** : sans session obtenir redirection/login ; rôles autorisés peuvent éditer une donnée test ; mauvais CSRF/ref ou catégorie donnent une erreur lisible sans mutation partielle.
7. **Résilience** : base hors ligne, produit supprimé, image cassée, localStorage invalide, zéro résultat et mobile étroit ; aucune stack trace ou donnée interne côté visiteur.

Un test automatisé de parcours et une session d’observation avec des clients réels sont des livrables distincts. Les vérifications locales de lint/types/routes ne démontrent pas à elles seules la facilité d’usage.

## 11. TODO avant toute vente réelle

- [ ] Démarrer/rendre accessible PostgreSQL et valider migrations 001–006 avec sauvegarde et rollback.
- [ ] Fournir un export produit complet et autorisé, et résoudre catégories, SKU, variantes, unités, prix, TVA, images et droits.
- [ ] Confirmer modalités B2C/B2B, devis, livraison/retrait, retours, garanties, moyens de paiement et textes légaux.
- [ ] Ajouter endpoints serveur panier/commande, calculs fiables, stock réservé, limites, idempotence et politiques de conservation.
- [ ] Configurer passerelle sandbox/réelle, signature de webhook, réconciliation et remboursement.
- [ ] Configurer e-mails transactionnels, suivi, erreurs/retry et support.
- [ ] Tester rôles admin/gestionnaire et protections CSRF/rate-limit ; ajouter tests automatisés de régression.
- [ ] Parcours réels sur mobile, clavier et lecteur d’écran ; corriger les blocages avant lancement.

## 12. État de cette itération

Les filtres de listing acceptent maintenant plusieurs valeurs par groupe et montrent des comptes par valeur ainsi que des filtres appliqués retirables. Le parcours de commande est un prototype de formulaire/récapitulatif qui s’arrête sur une confirmation de simulation. L’accueil charge les données côté serveur et reste rendu sans overlay Next.js si la base ne répond pas. Le back-office est protégé mais son contenu opérationnel exige une base accessible.

Docker Desktop et PostgreSQL ont pu être démarrés ; la migration 006 a été appliquée. L’inspection de la base montre 23 entrées de catégories et zéro produit, donc l’import du catalogue réel, la couverture de chaque sous-catégorie, le test admin connecté et le paiement de bout en bout restent à faire après réception d’un export produit autorisé et des règles commerciales.
