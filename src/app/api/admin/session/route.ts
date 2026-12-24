import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createUserSession, deleteUserSession, sessionCookieName, setSessionCookie } from "@/lib/auth";
import { isSameOrigin } from "@/lib/csrf";
import { getDbPool } from "@/lib/db";
import { clearFailedLogins, getLoginRateLimitKey, isLoginRateLimited, recordFailedLogin } from "@/lib/login-rate-limit";
import { verifyPassword } from "@/lib/password";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLocaleLowerCase("fr-FR") : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length === 0 || password.length > 1024) {
    return NextResponse.json({ error: "Identifiants invalides." }, { status: 401 });
  }

  try {
    const key = getLoginRateLimitKey(email);
    const pool = getDbPool();
    if (await isLoginRateLimited(key)) {
      return NextResponse.json({ error: "Trop de tentatives. Réessayez dans 15 minutes." }, { status: 429 });
    }

    const result = await pool.query<{
      id: string;
      email: string;
      nom: string;
      role: "admin" | "gestionnaire" | "client";
      mot_de_passe_hash: string;
      actif: boolean;
    }>(
      `SELECT id, email, nom, role, mot_de_passe_hash, actif
       FROM utilisateurs WHERE LOWER(email) = $1`,
      [email],
    );
    const user = result.rows[0];
    const valid = user?.actif && user.role !== "client" && await verifyPassword(password, user.mot_de_passe_hash);
    if (!valid || !user) {
      await recordFailedLogin(key);
      return NextResponse.json({ error: "Identifiants invalides." }, { status: 401 });
    }

    await clearFailedLogins(key);
    const token = randomBytes(32).toString("base64url");
    await createUserSession(user.id, token);
    await setSessionCookie(token);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Échec de l’authentification du back-office.", error);
    return NextResponse.json({ error: "Le service de connexion est indisponible." }, { status: 503 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });
  }
  const token = request.cookies.get(sessionCookieName)?.value;
  try {
    if (token) await deleteUserSession(token);
    const response = NextResponse.json({ ok: true });
    response.cookies.delete(sessionCookieName);
    return response;
  } catch (error) {
    console.error("Échec de la fermeture de la session du back-office.", error);
    return NextResponse.json({ error: "La déconnexion est indisponible." }, { status: 503 });
  }
}
