<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# Routes Next.js (`src/app/`)

Ce dossier contient l’App Router, les métadonnées globales, le style commun, les routes publiques, l’espace client, le back-office et les API.

## Parcours visibles

- `page.tsx` rend l’accueil et son bouton de filtre intelligent.
- `[...segments]/page.tsx` rend les pages boutique et les textes éditoriaux publiés depuis PostgreSQL.
- `admin/` fournit les écrans catalogue, catégories, commandes et contenu.
- `espace-client/`, `compte/` et `inscription/` gèrent le compte client, les adresses et l’historique des commandes.
- `api/` expose les endpoints de santé, catalogue, authentification, adresses et administration.
- `layout.tsx` déclare la langue française, la police et les métadonnées.
- `globals.css` contient les styles partagés.

Les groupes `(admin)` et `(shop)` contiennent de la documentation et des emplacements de rangement ; les routes actuellement actives se trouvent sous `admin/` et `[...segments]/`.

## Pour les développeurs

Next.js 15 est utilisé. Les paramètres des routes dynamiques sont des promesses dans les pages serveur. Garder les composants serveur lorsque l’interactivité n’est pas nécessaire ; placer les états et accès au navigateur dans des composants client dédiés. Toute route publique doit être autorisée explicitement ou renvoyer `notFound()`.

## Pour le propriétaire

Les ventes en ligne ne sont pas encore actives : le panier reste local et aucune commande ou paiement n’est créé depuis le site. Les écrans de commande du back-office ne peuvent traiter que les commandes enregistrées par un système externe ou une future intégration.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
