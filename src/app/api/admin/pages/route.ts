import { NextRequest, NextResponse } from "next/server";
import { getApiAdmin } from "@/lib/auth";
import { isSameOrigin } from "@/lib/csrf";
import { getDbPool } from "@/lib/db";
import { isEditableSitePageSlug, parseSitePageContent } from "@/lib/site-content";

export async function GET() {
  if (!await getApiAdmin()) return NextResponse.json({ error: "Authentification requise." }, { status: 401 });
  try {
    const result = await getDbPool().query(
      "SELECT slug, titre, contenu, publie, publie_le FROM pages_site ORDER BY slug",
    );
    return NextResponse.json({ pages: result.rows });
  } catch (error) {
    console.error("Impossible de charger les pages du back-office.", error);
    return NextResponse.json({ error: "Les pages sont indisponibles." }, { status: 503 });
  }
}

export async function PUT(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });
  const user = await getApiAdmin();
  if (!user) return NextResponse.json({ error: "Authentification requise." }, { status: 401 });

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Formulaire invalide." }, { status: 400 });
  }
  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return NextResponse.json({ error: "Formulaire invalide." }, { status: 400 });
  }

  const body = payload as { slug?: unknown; titre?: unknown; contenu?: unknown; publie?: unknown };
  const slug = body.slug;
  const titre = typeof body.titre === "string" ? body.titre.trim() : "";
  const contenu = parseSitePageContent(body.contenu);
  if (
    !isEditableSitePageSlug(slug) ||
    !titre ||
    titre.length > 255 ||
    !contenu ||
    typeof body.publie !== "boolean"
  ) {
    return NextResponse.json({ error: "Vérifiez le titre et le contenu de la page." }, { status: 400 });
  }

  const client = await getDbPool().connect();
  try {
    await client.query("BEGIN");
    await client.query(
      `INSERT INTO pages_site (slug, titre, contenu, publie, publie_le, updated_by)
       VALUES ($1, $2, $3::JSONB, $4, CASE WHEN $4 THEN NOW() ELSE NULL END, $5)
       ON CONFLICT (slug) DO UPDATE SET
         titre = EXCLUDED.titre,
         contenu = EXCLUDED.contenu,
         publie = EXCLUDED.publie,
         publie_le = CASE
           WHEN EXCLUDED.publie THEN COALESCE(pages_site.publie_le, NOW())
           ELSE NULL
         END,
         updated_by = EXCLUDED.updated_by,
         updated_at = NOW()`,
      [slug, titre, JSON.stringify(contenu), body.publie, user.id],
    );
    await client.query(
      `INSERT INTO journal_administration (utilisateur_id, action, entite, entite_id, details)
       VALUES ($1, 'modification', 'page_site', $2, $3::JSONB)`,
      [user.id, slug, JSON.stringify({ publie: body.publie })],
    );
    await client.query("COMMIT");
    return NextResponse.json({ ok: true });
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      console.error("Échec de l’annulation de la mise à jour de contenu.", rollbackError);
    }
    console.error("Impossible d’enregistrer le contenu de la page.", error);
    return NextResponse.json({ error: "La page n’a pas pu être enregistrée." }, { status: 503 });
  } finally {
    client.release();
  }
}
