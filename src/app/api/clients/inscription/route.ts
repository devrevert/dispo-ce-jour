import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import type { PoolClient } from "pg";
import { hashSessionToken, setSessionCookie } from "@/lib/auth";
import { isSameOrigin } from "@/lib/csrf";
import { getDbPool } from "@/lib/db";
import { hashPassword } from "@/lib/password";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Formulaire invalide." }, { status: 400 });
  }
  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return NextResponse.json({ error: "Formulaire invalide." }, { status: 400 });
  }

  const body = payload as { nom?: unknown; email?: unknown; password?: unknown };
  const nom = typeof body.nom === "string" ? body.nom.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLocaleLowerCase("fr-FR") : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (
    !nom || nom.length > 180 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 320 ||
    password.length < 12 || password.length > 1024
  ) {
    return NextResponse.json({ error: "Vérifiez le nom, l’adresse e-mail et le mot de passe (12 caractères minimum)." }, { status: 400 });
  }

  const pool = getDbPool();
  let client: PoolClient | undefined;
  const token = randomBytes(32).toString("base64url");
  let transactionStarted = false;
  try {
    client = await pool.connect();
    const passwordHash = await hashPassword(password);
    await client.query("BEGIN");
    transactionStarted = true;
    const result = await client.query(
      `INSERT INTO utilisateurs (email, nom, mot_de_passe_hash, role)
       VALUES ($1, $2, $3, 'client')
       RETURNING id`,
      [email, nom, passwordHash],
    );
    await client.query(
      `INSERT INTO sessions_utilisateur (utilisateur_id, jeton_hash, expire_le)
       VALUES ($1, $2, NOW() + INTERVAL '7 days')`,
      [result.rows[0].id, hashSessionToken(token)],
    );
    await client.query("COMMIT");
    transactionStarted = false;
    await setSessionCookie(token);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    if (transactionStarted && client) {
      try {
        await client.query("ROLLBACK");
      } catch (rollbackError) {
        console.error("Échec de l’annulation de la création du compte client.", rollbackError);
      }
    }
    console.error("Échec de création d’un compte client.", error);
    if (error && typeof error === "object" && "code" in error && error.code === "23505") {
      return NextResponse.json({ error: "Cette adresse e-mail possède déjà un compte." }, { status: 409 });
    }
    return NextResponse.json({ error: "Le compte n’a pas pu être créé." }, { status: 503 });
  } finally {
    client?.release();
  }
}
