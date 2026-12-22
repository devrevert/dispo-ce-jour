# API de l’application

Ce dossier réserve l’espace des endpoints HTTP Next.js. **Une seule API est actuellement implémentée :** `GET /api/health`.

Les sous-dossiers `categories/`, `commandes/`, `devis/` et `produits/` sont vides. Leur présence n’implique pas que des API de catalogue, de devis ou de commande soient disponibles.

## Pour les développeurs

Avant d’ajouter un endpoint métier, définir son contrat (méthode, schéma d’entrée/sortie, codes d’erreur), validation, authentification, autorisation, journalisation et tests. Ne jamais faire confiance aux montants envoyés par le navigateur. Utiliser des requêtes paramétrées et une transaction pour les écritures liées.

## Pour le propriétaire

L’API actuelle sert uniquement à vérifier que le service répond. Les futurs raccordements stock, commandes, paiements et back-office restent à concevoir et à sécuriser.
