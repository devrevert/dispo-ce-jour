import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createUserSession, deleteUserSession, sessionCookieName, setSessionCookie } from "@/lib/auth";
import { isSameOrigin } from "@/lib/csrf";
import { getDbPool } from "@/lib/db";
import { clearFailedLogins, getLoginRateLimitKey, isLoginRateLimited, recordFailedLogin } from "@/lib/login-rate-limit";
import { verifyPassword } from "@/lib/password";

interface Credentials {
  email: string;
  password: string;
}

async function parseCredentials(request: NextRequest): Promise<Credentials | null> {
  try {
    const body: { email?: unknown; password?: unknown } = await request.json();
    const email = typeof body.email === "string" ? body.email.trim().toLocaleLowerCase("fr-FR") : "";
    const password = typeof body.password === "string" ? body.password : "";
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 320 && password.length > 0 && password.length <= 1024
      ? { email, password }
      : null;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });
  const credentials = await parseCredentials(request);
  if (!credentials) return NextResponse.json({ error: "Identifiants invalides." }, { status: 400 });

  try {
    const key = getLoginRateLimitKey(credentials.email);
    const pool = getDbPool();
    if (await isLoginRateLimited(key)) {
      return NextResponse.json({ error: "Trop de tentatives. Réessayez dans 15 minutes." }, { status: 429 });
    }

    const result = await pool.query<{
      id: string;
      mot_de_passe_hash: string;
      actif: boolean;
    }>(
      `SELECT id, mot_de_passe_hash, actif
       FROM utilisateurs
       WHERE LOWER(email) = $1 AND role = 'client'`,
      [credentials.email],
    );
    const user = result.rows[0];
    const valid = user?.actif && await verifyPassword(credentials.password, user.mot_de_passe_hash);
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
    console.error("Échec de la connexion du compte client.", error);
    return NextResponse.json({ error: "Le service de connexion est indisponible." }, { status: 503 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 });
  const token = request.cookies.get(sessionCookieName)?.value;
  try {
    if (token) await deleteUserSession(token);
    const response = NextResponse.json({ ok: true });
    response.cookies.delete(sessionCookieName);
    return response;
  } catch (error) {
    console.error("Échec de la fermeture de session du compte client.", error);
    return NextResponse.json({ error: "La déconnexion est indisponible." }, { status: 503 });
  }
}
