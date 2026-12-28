<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# API de l’application

Les handlers HTTP Next.js exposent les fonctions de santé, catalogue public, comptes client et back-office catalogue. Les commandes et paiements ne sont pas encore disponibles.

## Endpoints présents

- `GET /api/health` : santé technique.
- `GET /api/produits` : produits actifs et publiables, avec règles de visibilité du stock.
- `/api/clients/session` : connexion et déconnexion du client.
- `POST /api/clients/inscription` : création de compte.
- `/api/clients/adresses` et `/api/clients/adresses/[id]` : lecture et gestion des adresses du compte connecté.
- `/api/admin/session` : session du personnel.
- `/api/admin/produits` et `/api/admin/produits/[id]` : gestion des produits.
- `/api/admin/categories` et `/api/admin/categories/[id]` : gestion des catégories.
- `GET /api/admin/commandes` : liste des commandes récentes pour le personnel.
- `PATCH /api/admin/commandes/[id]` : progression logistique contrôlée d’une commande payée.
- `GET /api/admin/pages` et `PUT /api/admin/pages` : édition des pages d’information autorisées.

Les routes d’écriture vérifient l’origine de la requête et l’identité/autorisation côté serveur. Les identifiants d’adresse sont toujours associés à l’utilisateur connecté. Les transitions logistiques sont vérifiées en transaction et journalisées ; l’API ne permet pas de forcer le paiement d’une commande. Les montants transmis par le navigateur ne doivent jamais servir de source de vérité pour une commande.

## Fonctionnalités à venir

Aucune API de création de commande, devis, paiement, webhook Stripe ou média n’est opérationnelle. Avant leur ajout, définir validation, autorisation, idempotence, journalisation, limites de débit et tests. Les ventes restent désactivées tant que les règles de livraison et de fiscalité ne sont pas approuvées.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
