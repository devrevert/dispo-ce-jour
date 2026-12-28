import { NextRequest, NextResponse } from "next/server";
import { getApiAdmin } from "@/lib/auth";
import { isSameOrigin } from "@/lib/csrf";
import { getDbPool } from "@/lib/db";
import { parseProductBody } from "@/lib/product-validation";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });
  const user = await getApiAdmin();
  if (!user) return NextResponse.json({ error: "Authentification requise." }, { status: 401 });

  const { id } = await params;
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: "Identifiant invalide." }, { status: 400 });
  const product = await parseProductBody(request);
  if (!product) return NextResponse.json({ error: "Vérifiez les champs du produit." }, { status: 400 });

  const client = await getDbPool().connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      `UPDATE produits
       SET reference = $1, designation = $2, categorie_id = $3, description = $4,
           prix_ht = $5, prix_ttc = $6, taux_tva = $7, stock_dispo = $8,
           actif = $9, image_url = $10, image_alt = $11,
           autoriser_reapprovisionnement = $12, max_reapprovisionnement = $13,
           est_populaire = $14, est_nouveaute = $15,
           est_destockage = $16, est_bon_plan = $17, prix_barre_ttc = $18,
           updated_at = NOW()
       WHERE id = $19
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
        Number(id),
      ],
    );
    if (!result.rowCount) {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "Produit introuvable." }, { status: 404 });
    }
    await client.query(
      `INSERT INTO journal_administration (utilisateur_id, action, entite, entite_id)
       VALUES ($1, 'modification', 'produit', $2)`,
      [user.id, id],
    );
    await client.query("COMMIT");
    return NextResponse.json({ ok: true });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Impossible de modifier le produit.", error);
    if (error && typeof error === "object" && "code" in error && error.code === "23505") {
      return NextResponse.json({ error: "Cette référence existe déjà." }, { status: 409 });
    }
    if (error && typeof error === "object" && "code" in error && error.code === "23503") {
      return NextResponse.json({ error: "La catégorie sélectionnée n’existe pas." }, { status: 400 });
    }
    return NextResponse.json({ error: "Le produit n’a pas pu être modifié." }, { status: 503 });
  } finally {
    client.release();
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!isSameOrigin(_request)) return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });
  const user = await getApiAdmin();
  if (!user) return NextResponse.json({ error: "Authentification requise." }, { status: 401 });
  const { id } = await params;
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: "Identifiant invalide." }, { status: 400 });

  const client = await getDbPool().connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      "UPDATE produits SET actif = FALSE, updated_at = NOW() WHERE id = $1 RETURNING id",
      [Number(id)],
    );
    if (!result.rowCount) {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "Produit introuvable." }, { status: 404 });
    }
    await client.query(
      `INSERT INTO journal_administration (utilisateur_id, action, entite, entite_id)
       VALUES ($1, 'archivage', 'produit', $2)`,
      [user.id, id],
    );
    await client.query("COMMIT");
    return NextResponse.json({ ok: true });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Impossible d’archiver le produit.", error);
    return NextResponse.json({ error: "Le produit n’a pas pu être archivé." }, { status: 503 });
  } finally {
    client.release();
  }
}
