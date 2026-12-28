import "server-only";
import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDbPool } from "@/lib/db";

const SESSION_COOKIE = "dispocejour_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export interface AuthenticatedUser {
  id: string;
  email: string;
  nom: string;
  role: "admin" | "gestionnaire" | "client";
}

export function isAdminRole(role: string): role is "admin" | "gestionnaire" {
  return role === "admin" || role === "gestionnaire";
}

export function hashSessionToken(token: string): Buffer {
  return createHash("sha256").update(token).digest();
}

export async function createUserSession(userId: string, token: string): Promise<void> {
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000);
  await getDbPool().query(
    "INSERT INTO sessions_utilisateur (utilisateur_id, jeton_hash, expire_le) VALUES ($1, $2, $3)",
    [userId, hashSessionToken(token), expiresAt],
  );
}

export async function setSessionCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getCurrentUser(): Promise<AuthenticatedUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const result = await getDbPool().query<AuthenticatedUser>(
    `SELECT u.id, u.email, u.nom, u.role
     FROM sessions_utilisateur s
     JOIN utilisateurs u ON u.id = s.utilisateur_id
     WHERE s.jeton_hash = $1 AND s.expire_le > NOW() AND u.actif = TRUE`,
    [hashSessionToken(token)],
  );
  return result.rows[0] ?? null;
}

export async function requireAdmin(): Promise<AuthenticatedUser> {
  const user = await getCurrentUser();
  if (!user || !isAdminRole(user.role)) redirect("/admin/connexion");
  return user;
}

export async function requireCustomer(): Promise<AuthenticatedUser> {
  const user = await getCurrentUser();
  if (!user || user.role !== "client") redirect("/compte");
  return user;
}

export async function getApiAdmin(): Promise<AuthenticatedUser | null> {
  const user = await getCurrentUser();
  return user && isAdminRole(user.role) ? user : null;
}

export async function deleteUserSession(token: string): Promise<void> {
  await getDbPool().query("DELETE FROM sessions_utilisateur WHERE jeton_hash = $1", [hashSessionToken(token)]);
}

export const sessionCookieName = SESSION_COOKIE;
