import { NextRequest, NextResponse } from "next/server";
import type { PoolClient } from "pg";
import { getCurrentUser } from "@/lib/auth";
import type { CustomerAddressInput } from "@/lib/customer-address";
import { isSameOrigin } from "@/lib/csrf";
import { getDbPool } from "@/lib/db";
import { parseCustomerAddress } from "@/lib/customer-address";

async function getCustomerId() {
  const user = await getCurrentUser();
  return user?.role === "client" ? user.id : null;
}

async function readAddress(request: NextRequest) {
  try {
    return parseCustomerAddress(await request.json());
  } catch {
    return null;
  }
}

async function saveDefaultFlags(
  client: PoolClient,
  userId: string,
  addressId: string,
  address: CustomerAddressInput,
) {
  if (address.estFacturation) {
    await client.query(
      "UPDATE adresses_client SET est_facturation = FALSE WHERE utilisateur_id = $1 AND id <> $2",
      [userId, addressId],
    );
  }
  if (address.estLivraison) {
    await client.query(
      "UPDATE adresses_client SET est_livraison = FALSE WHERE utilisateur_id = $1 AND id <> $2",
      [userId, addressId],
    );
  }
}

export async function GET() {
  const userId = await getCustomerId();
  if (!userId) return NextResponse.json({ error: "Authentification requise." }, { status: 401 });

  try {
    const result = await getDbPool().query(
      `SELECT id, nom, adresse_1, adresse_2, code_postal, ville, pays, telephone,
              est_facturation, est_livraison
       FROM adresses_client
       WHERE utilisateur_id = $1
       ORDER BY est_livraison DESC, est_facturation DESC, created_at DESC`,
      [userId],
    );
    return NextResponse.json({ adresses: result.rows });
  } catch (error) {
    console.error("Impossible de charger les adresses du client.", error);
    return NextResponse.json({ error: "Les adresses sont indisponibles." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });
  const userId = await getCustomerId();
  if (!userId) return NextResponse.json({ error: "Authentification requise." }, { status: 401 });
  const address = await readAddress(request);
  if (!address) return NextResponse.json({ error: "Vérifiez les champs de l’adresse." }, { status: 400 });

  const client = await getDbPool().connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT id FROM utilisateurs WHERE id = $1 FOR UPDATE", [userId]);
    const result = await client.query(
      `INSERT INTO adresses_client
        (utilisateur_id, nom, adresse_1, adresse_2, code_postal, ville, pays, telephone,
         est_facturation, est_livraison)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING id`,
      [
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
    await saveDefaultFlags(client, userId, result.rows[0].id, address);
    await client.query("COMMIT");
    return NextResponse.json({ id: result.rows[0].id }, { status: 201 });
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      console.error("Échec de l’annulation de l’enregistrement de l’adresse.", rollbackError);
    }
    console.error("Impossible d’enregistrer l’adresse du client.", error);
    return NextResponse.json({ error: "L’adresse n’a pas pu être enregistrée." }, { status: 503 });
  } finally {
    client.release();
  }
}
