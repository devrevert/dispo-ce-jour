<!-- DISPOCEJOUR-README-BANNER -->
<p align="center">
  <img src="../../../../docs/assets/readme-logo-anime.svg" alt="Logo officiel DispoceJour.fr animé" width="160" />
</p>

# Contrôle de santé

`route.ts` expose `GET /api/health`. La réponse JSON contient `status: "ok"`, le nom du service et un horodatage UTC.

## Utilisation technique

Ce contrôle confirme que l’instance Next.js peut répondre. Il ne vérifie ni PostgreSQL, ni l’accès fournisseur, ni un service de paiement. Un superviseur ne doit donc pas interpréter `ok` comme une validation de l’ensemble de la chaîne commerciale.

## Pour le propriétaire

Cette URL est un indicateur technique, pas une page client ni un tableau de bord de ventes.

<!-- DISPOCEJOUR-README-FOOTER -->
<p align="center">
  <img src="../../../../public/images/dispocejour-logo-sans-contour.png" alt="Logo officiel DispoceJour.fr" width="88" />
</p>
