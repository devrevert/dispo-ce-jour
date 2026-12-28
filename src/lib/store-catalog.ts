import "server-only";
import { getDbPool } from "@/lib/db";
import type { StoreProduct } from "@/lib/catalog";

interface PublicProductRow {
  id: number;
  reference: string;
  designation: string;
  description: string | null;
  categorie: string;
  prix_ttc: string | number;
  prix_barre_ttc: string | number | null;
  attributs: Record<string, unknown>;
  image_url: string | null;
  image_alt: string | null;
  stock_dispo: number;
  autoriser_reapprovisionnement: boolean;
  max_reapprovisionnement: number | null;
  est_populaire: boolean;
  est_nouveaute: boolean;
  est_destockage: boolean;
  est_bon_plan: boolean;
}

function mapProduct(row: PublicProductRow): StoreProduct {
  const attributes = Object.fromEntries(
    Object.entries(row.attributs ?? {}).filter((entry): entry is [string, string] => typeof entry[1] === "string"),
  );

  return {
    id: row.id,
    reference: row.reference,
    category: row.categorie,
    name: row.designation,
    price: Number(row.prix_ttc),
    ...(row.prix_barre_ttc === null ? {} : { oldPrice: Number(row.prix_barre_ttc) }),
    description: row.description ?? "",
    features: Object.values(attributes),
    attributes,
    ...(row.image_url ? { imageUrl: row.image_url, imageAlt: row.image_alt ?? row.designation } : {}),
    availability: row.stock_dispo > 0 ? "in_stock" : "on_order",
    maxOrderQuantity: row.stock_dispo > 0 ? null : row.max_reapprovisionnement,
    isPopular: row.est_populaire,
    isNew: row.est_nouveaute,
    isClearance: row.est_destockage,
    isGoodDeal: row.est_bon_plan,
  };
}

const SELECT_PUBLIC_PRODUCTS = `
  SELECT p.id, p.reference, p.designation, p.description, c.slug AS categorie,
         p.prix_ttc, p.prix_barre_ttc, p.attributs,
         COALESCE(p.image_url, image.url) AS image_url,
         COALESCE(p.image_alt, image.texte_alternatif) AS image_alt,
         p.stock_dispo, p.autoriser_reapprovisionnement, p.max_reapprovisionnement,
         p.est_populaire, p.est_nouveaute, p.est_destockage, p.est_bon_plan
  FROM produits p
  JOIN categories c ON c.id = p.categorie_id
  LEFT JOIN LATERAL (
    SELECT url, texte_alternatif
    FROM images_produit
    WHERE produit_id = p.id
    ORDER BY ordre_affichage, id
    LIMIT 1
  ) image ON TRUE
  WHERE p.actif = TRUE
    AND c.actif = TRUE
    AND p.prix_ttc IS NOT NULL
    AND p.taux_tva IS NOT NULL
    AND (p.stock_dispo > 0 OR p.autoriser_reapprovisionnement = TRUE)
`;

export async function getPublicProducts(): Promise<StoreProduct[]> {
  const result = await getDbPool().query<PublicProductRow>(
    `${SELECT_PUBLIC_PRODUCTS}
     ORDER BY p.est_populaire DESC, p.est_nouveaute DESC, p.designation, p.id
     LIMIT 2000`,
  );
  return result.rows.map(mapProduct);
}

export async function getPublicProduct(id: number): Promise<StoreProduct | null> {
  const result = await getDbPool().query<PublicProductRow>(
    `${SELECT_PUBLIC_PRODUCTS} AND p.id = $1`,
    [id],
  );
  return result.rows[0] ? mapProduct(result.rows[0]) : null;
}
