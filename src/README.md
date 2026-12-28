<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# Code source (`src/`)

Le code de l’application se répartit entre les routes Next.js (`app/`), les composants React (`components/`), les utilitaires et données (`lib/`) et les types (`types/`).

## Pour découvrir le produit

Les composants construisent l’accueil, l’en-tête, le pied de page, les catalogues, les pages d’information et le configurateur de cylindre. Les fonctions décrites sont celles du prototype et utilisent principalement des exemples statiques.

## Pour les développeurs

- Les pages interactives qui lisent le navigateur portent `"use client"`.
- `lib/catalog.ts` contient les produits, attributs, catégories et textes d’information de démonstration ; `lib/category-navigation.ts` définit les liens et visuels partagés de navigation par catégorie.
- `lib/db.ts` prépare un pool PostgreSQL, mais les routes de la boutique ne l’utilisent pas.
- `types/database.ts` décrit partiellement le schéma SQL.
- Les prix de présentation ne sont pas encore chargés depuis la base ni un service métier.

Consulter le README de chaque sous-dossier avant de modifier son domaine. Vérifier `npx tsc --noEmit`, `npm run lint` et `npm run build` après les changements.

## Pour le propriétaire

Le code source est aujourd’hui le seul moyen de changer les produits, tarifs et contenus. Aucun écran de gestion n’est disponible ; les propositions de back-office sont décrites dans le README racine.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
