import { NextRequest, NextResponse } from "next/server";
import { getApiAdmin } from "@/lib/auth";
import { isSameOrigin } from "@/lib/csrf";
import { getDbPool } from "@/lib/db";
import { parseProductBody } from "@/lib/product-validation";

export async function GET() {
  if (!await getApiAdmin()) return NextResponse.json({ error: "Authentification requise." }, { status: 401 });

  try {
    const result = await getDbPool().query(
      `SELECT p.id, p.reference, p.designation, p.description, p.categorie_id,
              c.nom AS categorie, p.prix_ht, p.prix_ttc, p.taux_tva,
              p.stock_dispo AS stock, p.actif, p.image_url, p.image_alt,
              p.autoriser_reapprovisionnement, p.max_reapprovisionnement,
              p.est_populaire, p.est_nouveaute, p.est_destockage, p.est_bon_plan,
              p.prix_barre_ttc
       FROM produits p
       LEFT JOIN categories c ON c.id = p.categorie_id
       ORDER BY p.designation, p.id`,
    );
    return NextResponse.json({ produits: result.rows });
  } catch (error) {
    console.error("Impossible de charger les produits du back-office.", error);
    return NextResponse.json({ error: "Les produits sont indisponibles." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });
  const user = await getApiAdmin();
  if (!user) return NextResponse.json({ error: "Authentification requise." }, { status: 401 });
  const product = await parseProductBody(request);
  if (!product) return NextResponse.json({ error: "Vérifiez les champs du produit." }, { status: 400 });

  const pool = getDbPool();
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      `INSERT INTO produits
        (reference, designation, categorie_id, description, prix_ht, prix_ttc, taux_tva,
         stock_dispo, actif, image_url, image_alt, autoriser_reapprovisionnement,
         max_reapprovisionnement, est_populaire, est_nouveaute, est_destockage,
         est_bon_plan, prix_barre_ttc)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)
       RETURNING id`,
      [
        product.reference,
        product.designation,
        product.categorieId,
        product.description || null,
        product.prixHt,
        product.prixTtc,
        product.tauxTva,
        product.stock,
        product.actif,
        product.imageUrl,
        product.imageAlt || null,
        product.autoriserReapprovisionnement,
        product.maxReapprovisionnement,
        product.estPopulaire,
        product.estNouveaute,
        product.estDestockage,
        product.estBonPlan,
        product.prixBarreTtc,
      ],
    );
    await client.query(
      `INSERT INTO journal_administration (utilisateur_id, action, entite, entite_id)
       VALUES ($1, 'creation', 'produit', $2)`,
      [user.id, String(result.rows[0].id)],
    );
    await client.query("COMMIT");
    return NextResponse.json({ id: result.rows[0].id }, { status: 201 });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Impossible de créer le produit.", error);
    if (error && typeof error === "object" && "code" in error && error.code === "23505") {
      return NextResponse.json({ error: "Cette référence existe déjà." }, { status: 409 });
    }
    if (error && typeof error === "object" && "code" in error && error.code === "23503") {
      return NextResponse.json({ error: "La catégorie sélectionnée n’existe pas." }, { status: 400 });
    }
    return NextResponse.json({ error: "Le produit n’a pas pu être enregistré." }, { status: 503 });
  } finally {
    client.release();
  }
}
