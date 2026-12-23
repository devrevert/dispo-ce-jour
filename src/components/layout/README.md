# Composants de mise en page

## `Header.tsx` et `CategoryNavigation.tsx`

En-tête partagé avec logo, recherche, liens vers favoris, panier et compte. La recherche envoie le visiteur vers `/recherche?q=...`. Le compteur du panier lit le stockage local et écoute les événements du navigateur ; il ne reflète pas une commande serveur.

`CategoryNavigation.tsx` affiche les deux univers et leurs familles sur les pages boutique ordinaires. Les liens vers les familles font défiler jusqu’aux résultats ; les tunnels du guide et du configurateur de cylindre n’affichent pas cette navigation.

## `Footer.tsx`

Pied de page avec le logo officiel monochrome, le filigrane DispoceJour à droite et les liens de navigation Catalogue, Aide et Informations.

## Pour les développeurs

Ces composants sont communs aux pages ; les modifications du header ou footer ont donc un effet global. Les icônes et liens doivent rester accessibles au clavier et être vérifiés sur mobile.

## Pour le propriétaire

Les liens du footer mènent aux pages actuellement disponibles, dont plusieurs textes doivent encore être complétés ou validés. Les liens de compte et panier ouvrent des écrans de démonstration.
