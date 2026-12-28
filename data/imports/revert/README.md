<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# Imports du catalogue Revert

Déposer ici les exports de catalogue autorisés (CSV ou Excel), sans les mélanger au code, aux migrations SQL ou aux images du site.

## Règles de dépôt

- Les fichiers d’export bruts de ce dossier sont ignorés par Git : ils ne seront pas inclus dans les commits.
- Conserver l’export source intact ; utiliser une copie si un nettoyage est nécessaire.
- Ne pas y déposer de mots de passe, clés API, données clients ou informations de commande.
- Ne pas envoyer de clé ou de mot de passe dans la conversation. Un export de produits sans données personnelles suffit.

## Format accepté par l’import

Enregistrer une copie de l’export autorisé sous `catalogue.csv`, en CSV UTF-8 séparé par des points-virgules. Les colonnes attendues sont :

| Colonne | Obligatoire | Contenu |
| --- | --- | --- |
| `reference` | Oui | Référence article stable |
| `designation` | Oui | Nom affiché |
| `categorie_slug` | Oui | Slug d’une catégorie active, par exemple `eclairage` |
| `prix_ttc` | Oui | Prix TTC en euros |
| `taux_tva` | Oui | Taux de TVA en pourcentage |
| `stock` | Oui | Quantité entière disponible |
| `description` | Non | Description autorisée à être publiée |
| `image_url` | Non | URL HTTPS ou chemin local `/images/...` |
| `image_alt` | Non | Texte alternatif de l’image |

Si l’export Revert utilise d’autres colonnes, ne le renommer pas simplement : fournir un petit extrait anonymisé ou les en-têtes afin d’adapter le mapping avant l’import.

Lancer `npm run catalogue:import`. Le script valide tout le fichier et les catégories avant d’enregistrer les produits dans une transaction. Il crée les nouvelles références et met à jour les données provenant de l’export, sans écraser les réglages de mise en avant ni d’autorisation de réapprovisionnement définis dans le back-office.

Ne pas importer un fichier dont les colonnes ou les règles de prix ne sont pas comprises. Les articles sans stock seront masqués de la boutique, sauf si leur réapprovisionnement est explicitement autorisé dans le back-office.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
