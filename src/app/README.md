# Routes Next.js (`src/app/`)

Ce dossier contient l’App Router, les métadonnées globales, le style commun, la page d’accueil, les routes dynamiques et l’API de santé.

## Parcours visibles

- `page.tsx` rend l’accueil et son bouton de filtre intelligent.
- `[...segments]/page.tsx` rend les catalogues, produits, panier, étapes de commande fictives, favoris, compte, configurateur et pages d’information.
- `api/health/route.ts` est l’unique endpoint API actif ; les dossiers API métier restent réservés.
- `layout.tsx` déclare la langue française, la police et les métadonnées.
- `globals.css` contient les styles partagés.

Les groupes `(admin)` et `(shop)` et plusieurs sous-répertoires sont des emplacements réservés qui ne contiennent pas de pages fonctionnelles ; ils n’ajoutent pas de routes au site à ce stade.

## Pour les développeurs

Next.js 15 est utilisé. Les paramètres des routes dynamiques sont des promesses dans les pages serveur. Garder les composants serveur lorsque l’interactivité n’est pas nécessaire ; placer les états et accès au navigateur dans des composants client dédiés. Toute route publique doit être autorisée explicitement ou renvoyer `notFound()`.

## Pour le propriétaire

Ce dossier définit les pages visibles, pas un panneau d’administration. Aucun changement de prix ou de commande n’est possible depuis le site actuellement.
