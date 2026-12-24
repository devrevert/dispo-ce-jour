import { NextRequest, NextResponse } from "next/server";
import { getApiAdmin } from "@/lib/auth";
import { isSameOrigin } from "@/lib/csrf";
import { getDbPool } from "@/lib/db";
import { parseCategoryBody } from "@/lib/category-validation";

export async function GET() {
  if (!await getApiAdmin()) return NextResponse.json({ error: "Authentification requise." }, { status: 401 });

  try {
    const result = await getDbPool().query(
      `SELECT c.id, c.nom, c.slug, c.univers, c.parent_id, parent.nom AS parent,
              c.ordre_affichage, c.actif
       FROM categories c
       LEFT JOIN categories parent ON parent.id = c.parent_id
       ORDER BY c.ordre_affichage, c.nom`,
    );
    return NextResponse.json({ categories: result.rows });
  } catch (error) {
    console.error("Impossible de charger les catégories du back-office.", error);
    return NextResponse.json({ error: "Les catégories sont indisponibles." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });
  const user = await getApiAdmin();
  if (!user) return NextResponse.json({ error: "Authentification requise." }, { status: 401 });
  const category = await parseCategoryBody(request);
  if (!category) return NextResponse.json({ error: "Vérifiez les champs de la catégorie." }, { status: 400 });

  const client = await getDbPool().connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      `INSERT INTO categories (nom, slug, univers, parent_id, ordre_affichage, actif)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [category.nom, category.slug, category.univers, category.parentId, category.ordre, category.actif],
    );
    await client.query(
      `INSERT INTO journal_administration (utilisateur_id, action, entite, entite_id)
       VALUES ($1, 'creation', 'categorie', $2)`,
      [user.id, String(result.rows[0].id)],
    );
    await client.query("COMMIT");
    return NextResponse.json({ id: result.rows[0].id }, { status: 201 });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Impossible de créer la catégorie.", error);
    if (error && typeof error === "object" && "code" in error && error.code === "23505") {
      return NextResponse.json({ error: "Ce slug de catégorie existe déjà." }, { status: 409 });
    }
    if (error && typeof error === "object" && "code" in error && error.code === "23503") {
      return NextResponse.json({ error: "La catégorie parente n’existe pas." }, { status: 400 });
    }
    return NextResponse.json({ error: "La catégorie n’a pas pu être enregistrée." }, { status: 503 });
  } finally {
    client.release();
  }
}
