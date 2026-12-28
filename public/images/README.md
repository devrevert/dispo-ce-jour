<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# Images du site

## Logos

- `dispocejour-logo-sans-contour.png` : emblème officiel jaune et noir de l’en-tête et du pied de page.
- `dispocejour-wordmark.png` : filigrane discret du pied de page.
- `dispocejour-logo-monochrome.png` : variante monochrome de l’emblème.

## Photos des catégories

Les photos des catégories proviennent de deux lots fournis pour le site et sont intégrées au dépôt au format WebP :

- `categories/` contient les 80 visuels du lot `photo-v2.zip`, organisés par univers, famille, puis sous-famille.
- `category-banners/` contient les 16 visuels du lot `photo-v1.zip`, utilisés comme décor des bannières de pages catalogue.
- `i1.jpg` à `i14.jpg` sont d’anciens visuels conservés pour compatibilité ou repli ; les nouvelles correspondances utilisent les images WebP.

Les slugs et chemins associés sont centralisés dans [`src/lib/category-navigation.ts`](../../src/lib/category-navigation.ts) :

| Identifiant | Photo de catégorie v2 | Bannière v1 |
| --- | --- | --- |
| `electricite` | `categories/electricite/electricite.webp` | `category-banners/electricite/electricite.webp` |
| `eclairage` | `categories/electricite/famille/eclairage/eclairage.webp` | `category-banners/electricite/eclairage/eclairage.webp` |
| `appareillage` | `categories/electricite/famille/appareillage-tableau-electrique/appareillage-tableau-electrique.webp` | `category-banners/electricite/appareillage-tableau-electrique/appareillage-tableau-electrique.webp` |
| `mesure` | `categories/electricite/famille/mesure-detection/mesure-detection.webp` | `category-banners/electricite/mesure-detection/mesure-detection.webp` |
| `cables` | `categories/electricite/famille/cable-rallonge/cable-rallonge.webp` | `category-banners/electricite/cable-rallonge/cable-rallonge.webp` |
| `conduits` | `categories/electricite/famille/conduit/conduit.webp` | `category-banners/electricite/conduit/conduit.webp` |
| `consommable` | `categories/electricite/famille/consommable/consommable.webp` | `category-banners/electricite/consommable/consommable.webp` |
| `quincaillerie-serrurerie` | `categories/serrurerie/serrurerie.webp` | `category-banners/serrurerie/serrurerie.webp` |
| `portes-fenetres` | `categories/serrurerie/famille/equipement-porte-fenetre/equipement-porte-fenetre.webp` | `category-banners/serrurerie/equipement-porte-fenetre/equipement-porte-fenetre.webp` |
| `serrures` | `categories/serrurerie/famille/verrou-serrure-cadena/verrou-serrure-cadena.webp` | `category-banners/serrurerie/verrou-serrure-cadena/verrou-serrure-cadena.webp` |
| `cylindres` | `categories/serrurerie/famille/cylindre/cylindre.webp` | `category-banners/serrurerie/cylindre/cylindre.webp` |
| `controle-acces` | `categories/serrurerie/famille/controle-acces/controle-acces.webp` | `category-banners/serrurerie/controle-acces/controle-acces.webp` |
| `portails` | `categories/serrurerie/famille/portail/portail.webp` | `category-banners/serrurerie/portail/portail.webp` |
| `coffres` | `categories/serrurerie/famille/coffre-boite-cle/coffre-boite-cle.webp` | `category-banners/serrurerie/coffre-boite-cle/coffre-boite-cle.webp` |
| `boites-lettres` | `categories/serrurerie/famille/boite-lettre/boite-lettre.webp` | `category-banners/serrurerie/boite-lettre/boite-lettre.webp` |
| `agencement` | `categories/serrurerie/famille/agencement-ameublement/agencement-ameublement.webp` | `category-banners/serrurerie/agencement-ameublement/agencement-ameublement.webp` |

Les visuels de sous-familles sont répertoriés dans `SUBCATEGORY_IMAGES` dans le même module. Le chemin public est construit sous `categories/<univers>/famille/<famille>/sous-famille/`. L’identifiant utilisé par le catalogue doit correspondre à la clé de la table ; si un fichier est renommé ou déplacé, mettre à jour la correspondance en même temps.

### Où sont affichées les images ?

- `CategoryNavigation.tsx` utilise les images v2 dans les tuiles de navigation.
- `GuidedFinder.tsx` illustre les choix de catégorie du guide.
- `StorePages.tsx` utilise les images v2 pour les catégories et sous-familles, et les images v1 pour les bannières de catalogue.

Les anciennes photos `i1.jpg` à `i14.jpg` correspondent aux familles suivantes : éclairage, appareillage et tableaux électriques, mesure et détection, câbles et rallonges, conduits, consommables, équipements de portes et fenêtres, serrures, cylindres, contrôle d’accès, portails, coffres, boîtes aux lettres et agencement.

## Univers Visserie & Consommables (V2)

Les visuels de consommables existants sont conservés à leur emplacement V1 pour les références historiques. Des copies sous l’univers V2 sont utilisées par la nouvelle navigation :

```text
categories/visserie-consommables/visserie-consommables.webp
categories/visserie-consommables/famille/visserie-fixations/visserie-fixations.webp
categories/visserie-consommables/famille/adhesifs-isolants/adhesifs-isolants.webp
categories/visserie-consommables/famille/piles-batteries/piles-batteries.webp
categories/visserie-consommables/famille/protection-epi/protection-epi.webp
categories/visserie-consommables/famille/raccordement/raccordement.webp
categories/visserie-consommables/famille/rubans-attaches/rubans-attaches.webp
category-banners/visserie-consommables/visserie-consommables.webp
```

Ces fichiers reprennent les visuels de catégorie déjà présents en V1 ; aucun visuel produit ou message de disponibilité n’est créé à partir de ces images.

## Pour les développeurs et le propriétaire

Tous les fichiers de ce dossier sont publics, servis à partir de `/images/` et versionnés avec le code. Pour ajouter une image de catégorie, la placer dans le dossier correspondant, ajouter ou modifier sa clé dans `category-navigation.ts`, puis vérifier les pages de navigation et de catalogue sur ordinateur et mobile.

Les photos de catégories illustrent des familles de produits ; elles ne sont pas des visuels contractuels d’articles. Les cartes produit peuvent utiliser d’autres illustrations. Pour une photo produit, utiliser un fichier autorisé lié explicitement à la référence concernée et fournir un texte alternatif adapté. Aucun import média ni écran de gestion d’images n’est disponible.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
