export interface Announcement {
  id: string;
  label: string;
  text: string;
  href: string;
  linkLabel: string;
}

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "promotions",
    label: "Promotions",
    text: "Prix réduits sur une sélection d’ampoules, de rallonges et de cadenas.",
    href: "/promotions",
    linkLabel: "Voir les promotions",
  },
  {
    id: "nouveautes",
    label: "Nouveautés",
    text: "Barillets connectés et ampoules LED intelligentes viennent d’arriver.",
    href: "/catalogue/eclairage",
    linkLabel: "Découvrir la famille",
  },
  {
    id: "livraison",
    label: "Bon à savoir",
    text: "Retrait en magasin ou livraison : les modalités sont précisées avant la commande.",
    href: "/livraison-retrait",
    linkLabel: "Livraison et retrait",
  },
];
