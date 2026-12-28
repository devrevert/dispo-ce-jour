import { NextRequest, NextResponse } from "next/server";
import { getApiAdmin } from "@/lib/auth";
import { isSameOrigin } from "@/lib/csrf";
import { getDbPool } from "@/lib/db";

interface RouteContext {
  params: Promise<{ id: string }>;
}

const NEXT_STATUS: Record<string, string> = {
  payee: "en_preparation",
  en_preparation: "expediee",
  expediee: "livree",
};

export async function PATCH(request: NextRequest, context: RouteContext) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });
  const user = await getApiAdmin();
  if (!user) return NextResponse.json({ error: "Authentification requise." }, { status: 401 });

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
  const status = (payload as { statut?: unknown }).statut;
  if (typeof status !== "string" || !Object.values(NEXT_STATUS).includes(status)) {
    return NextResponse.json({ error: "État de commande invalide." }, { status: 400 });
  }

  const { id } = await context.params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
  }

  const client = await getDbPool().connect();
  try {
    await client.query("BEGIN");
    const order = await client.query<{ statut: string }>(
      "SELECT statut FROM commandes WHERE id = $1 FOR UPDATE",
      [id],
    );
    if (!order.rows[0]) {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
    }
    if (NEXT_STATUS[order.rows[0].statut] !== status) {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "Cette transition de commande n’est pas autorisée." }, { status: 409 });
    }

    await client.query(
      "UPDATE commandes SET statut = $2, updated_at = NOW() WHERE id = $1",
      [id, status],
    );
    await client.query(
      `INSERT INTO journal_administration (utilisateur_id, action, entite, entite_id, details)
       VALUES ($1, 'changement_statut', 'commande', $2, $3::JSONB)`,
      [user.id, id, JSON.stringify({ ancien_statut: order.rows[0].statut, nouveau_statut: status })],
    );
    await client.query("COMMIT");
    return NextResponse.json({ ok: true, statut: status });
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      console.error("Échec de l’annulation de la mise à jour de commande.", rollbackError);
    }
    console.error("Impossible de mettre à jour l’état de la commande.", error);
    return NextResponse.json({ error: "La commande n’a pas pu être mise à jour." }, { status: 503 });
  } finally {
    client.release();
  }
}
