import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { isSameOrigin } from "@/lib/csrf";
import { getDbPool } from "@/lib/db";
import { parseCustomerAddress } from "@/lib/customer-address";

interface RouteContext {
  params: Promise<{ id: string }>;
}

async function getCustomerId() {
  const user = await getCurrentUser();
  return user?.role === "client" ? user.id : null;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });
  const userId = await getCustomerId();
  if (!userId) return NextResponse.json({ error: "Authentification requise." }, { status: 401 });
  const { id } = await context.params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    return NextResponse.json({ error: "Adresse introuvable." }, { status: 404 });
  }

  let address;
  try {
    address = parseCustomerAddress(await request.json());
  } catch {
    address = null;
  }
  if (!address) return NextResponse.json({ error: "Vérifiez les champs de l’adresse." }, { status: 400 });

  const client = await getDbPool().connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT id FROM utilisateurs WHERE id = $1 FOR UPDATE", [userId]);
    const result = await client.query(
      `UPDATE adresses_client
       SET nom = $3, adresse_1 = $4, adresse_2 = $5, code_postal = $6, ville = $7,
           pays = $8, telephone = $9, est_facturation = $10, est_livraison = $11,
           updated_at = NOW()
       WHERE id = $1 AND utilisateur_id = $2
       RETURNING id`,
      [
        id,
        userId,
        address.nom,
        address.adresse1,
        address.adresse2,
        address.codePostal,
        address.ville,
        address.pays,
        address.telephone,
        address.estFacturation,
        address.estLivraison,
      ],
    );
    if (result.rowCount === 0) {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "Adresse introuvable." }, { status: 404 });
    }
    if (address.estFacturation) {
      await client.query(
        "UPDATE adresses_client SET est_facturation = FALSE WHERE utilisateur_id = $1 AND id <> $2",
        [userId, id],
      );
    }
    if (address.estLivraison) {
      await client.query(
        "UPDATE adresses_client SET est_livraison = FALSE WHERE utilisateur_id = $1 AND id <> $2",
        [userId, id],
      );
    }
    await client.query("COMMIT");
    return NextResponse.json({ ok: true });
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      console.error("Échec de l’annulation de la mise à jour de l’adresse.", rollbackError);
    }
    console.error("Impossible de mettre à jour l’adresse du client.", error);
    return NextResponse.json({ error: "L’adresse n’a pas pu être mise à jour." }, { status: 503 });
  } finally {
    client.release();
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });
  const userId = await getCustomerId();
  if (!userId) return NextResponse.json({ error: "Authentification requise." }, { status: 401 });
  const { id } = await context.params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    return NextResponse.json({ error: "Adresse introuvable." }, { status: 404 });
  }

  try {
    const result = await getDbPool().query(
      "DELETE FROM adresses_client WHERE id = $1 AND utilisateur_id = $2",
      [id, userId],
    );
    if (result.rowCount === 0) return NextResponse.json({ error: "Adresse introuvable." }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Impossible de supprimer l’adresse du client.", error);
    return NextResponse.json({ error: "L’adresse n’a pas pu être supprimée." }, { status: 503 });
  }
}
