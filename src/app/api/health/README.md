<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../../../docs/assets/readme-banner.svg" alt="DispoceJour.fr — bannière animée" width="100%" />
</p>

# Contrôle de santé

`route.ts` expose `GET /api/health`. La réponse JSON contient `status: "ok"`, le nom du service et un horodatage UTC.

## Utilisation technique

Ce contrôle confirme que l’instance Next.js peut répondre. Il ne vérifie ni PostgreSQL, ni l’accès fournisseur, ni un service de paiement. Un superviseur ne doit donc pas interpréter `ok` comme une validation de l’ensemble de la chaîne commerciale.

## Pour le propriétaire

Cette URL est un indicateur technique, pas une page client ni un tableau de bord de ventes.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../../../docs/assets/readme-footer.svg" alt="DispoceJour.fr — pied de page animé" width="100%" />
</p>
