import { NextRequest, NextResponse } from "next/server";
import { getApiAdmin } from "@/lib/auth";
import { isSameOrigin } from "@/lib/csrf";
import { getDbPool } from "@/lib/db";
import { parseCategoryBody } from "@/lib/category-validation";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });
  const user = await getApiAdmin();
  if (!user) return NextResponse.json({ error: "Authentification requise." }, { status: 401 });
  const { id } = await params;
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: "Identifiant invalide." }, { status: 400 });
  const category = await parseCategoryBody(request);
  if (!category) return NextResponse.json({ error: "Vérifiez les champs de la catégorie." }, { status: 400 });
  if (category.parentId === Number(id)) {
    return NextResponse.json({ error: "Une catégorie ne peut pas être sa propre parente." }, { status: 400 });
  }

  const client = await getDbPool().connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      `UPDATE categories
       SET nom = $1, slug = $2, univers = $3, parent_id = $4, ordre_affichage = $5,
           actif = $6, updated_at = NOW()
       WHERE id = $7
       RETURNING id`,
      [category.nom, category.slug, category.univers, category.parentId, category.ordre, category.actif, Number(id)],
    );
    if (!result.rowCount) {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "Catégorie introuvable." }, { status: 404 });
    }
    await client.query(
      `INSERT INTO journal_administration (utilisateur_id, action, entite, entite_id)
       VALUES ($1, 'modification', 'categorie', $2)`,
      [user.id, id],
    );
    await client.query("COMMIT");
    return NextResponse.json({ ok: true });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Impossible de modifier la catégorie.", error);
    if (error && typeof error === "object" && "code" in error && error.code === "23505") {
      return NextResponse.json({ error: "Ce slug de catégorie existe déjà." }, { status: 409 });
    }
    if (error && typeof error === "object" && "code" in error && error.code === "23503") {
      return NextResponse.json({ error: "La catégorie parente n’existe pas." }, { status: 400 });
    }
    return NextResponse.json({ error: "La catégorie n’a pas pu être modifiée." }, { status: 503 });
  } finally {
    client.release();
  }
}
