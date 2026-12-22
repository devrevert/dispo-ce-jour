# Types TypeScript

`database.ts` définit les types de quelques entités prévues pour PostgreSQL : univers, fournisseur, marque, catégorie, produit et promotion.

## Pour les développeurs

Ces types aident à vérifier les données en compilation, mais ne valident pas les entrées HTTP au runtime. Le modèle n’est pas exhaustif : comparer chaque type à la migration et compléter les types en même temps que le schéma et les contrats API.

## Pour le propriétaire

Les types sont une aide technique interne ; ils ne forment ni un catalogue modifiable ni une interface de gestion.
