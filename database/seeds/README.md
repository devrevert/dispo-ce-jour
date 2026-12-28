<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# Données initiales (seeds)

Ce dossier est réservé aux scripts qui pourront peupler une base locale avec des marques, catégories et produits de test.

## État actuel

Aucun seed n’est implémenté. Les produits de démonstration actuellement visibles sont définis dans `src/lib/catalog.ts`, pas dans PostgreSQL. Les offres des onglets d’accueil ont en plus une source distincte dans `src/app/page.tsx`.

## Pour les développeurs

Lorsqu’un seed sera ajouté, il devra pouvoir être relancé sans créer de doublons, utiliser des références clairement marquées comme exemples et ne jamais contenir de données réelles de client ou de fournisseur. Documenter ici la commande d’exécution, les dépendances et la méthode de remise à zéro non destructive.

## Pour le propriétaire

Ce dossier ne permet pas encore de charger ou modifier le catalogue. Les prix affichés restent ceux des exemples codés dans le front-end.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
