<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# Composants de mise en page

## `Header.tsx` et `CategoryNavigation.tsx`

En-tête partagé avec logo, recherche, liens vers favoris, panier et compte. La recherche envoie le visiteur vers `/recherche?q=...`. Le compteur du panier lit le stockage local et écoute les événements du navigateur ; il ne reflète pas une commande serveur.

`CategoryNavigation.tsx` affiche les deux univers et leurs familles sur les pages boutique ordinaires, avec les photos v2 définies dans `src/lib/category-navigation.ts`. Les liens vers les familles font défiler jusqu’aux résultats ; les tunnels du guide et du configurateur de cylindre n’affichent pas cette navigation. Le détail des lots photo et des chemins est dans [`public/images/README.md`](../../../public/images/README.md).

## `Footer.tsx`

Pied de page avec le logo officiel monochrome, le filigrane DispoceJour à droite et les liens de navigation Catalogue, Aide et Informations.

## Pour les développeurs

Ces composants sont communs aux pages ; les modifications du header ou footer ont donc un effet global. Les icônes et liens doivent rester accessibles au clavier et être vérifiés sur mobile.

## Pour le propriétaire

Les pages d’information peuvent être éditées et publiées depuis `/admin/contenu`. Les mentions légales et textes de vente restent à vérifier par REVERT. Le compte client permet la gestion des adresses et l’historique des commandes ; le panier est local et ne permet pas encore d’acheter.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
