import "server-only";
import { createHmac } from "node:crypto";
import { getDbPool } from "@/lib/db";

const LOCKOUT_THRESHOLD = 8;

export function getLoginRateLimitKey(email: string): string {
  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret) throw new Error("NEXTAUTH_SECRET doit être configuré.");
  return createHmac("sha256", secret).update(email).digest("hex");
}

export async function isLoginRateLimited(key: string): Promise<boolean> {
  const result = await getDbPool().query<{ bloque: boolean }>(
    "SELECT COALESCE(bloque_jusqua > NOW(), FALSE) AS bloque FROM tentatives_connexion WHERE cle_hash = $1",
    [key],
  );
  return Boolean(result.rows[0]?.bloque);
}

export async function recordFailedLogin(key: string): Promise<void> {
  await getDbPool().query(
    `INSERT INTO tentatives_connexion (cle_hash, echecs)
     VALUES ($1, 1)
     ON CONFLICT (cle_hash) DO UPDATE SET
       echecs = CASE
         WHEN tentatives_connexion.updated_at < NOW() - INTERVAL '15 minutes' THEN 1
         ELSE tentatives_connexion.echecs + 1
       END,
       bloque_jusqua = CASE
         WHEN tentatives_connexion.updated_at < NOW() - INTERVAL '15 minutes' THEN NULL
         WHEN tentatives_connexion.echecs + 1 >= $2 THEN NOW() + INTERVAL '15 minutes'
         ELSE tentatives_connexion.bloque_jusqua
       END,
       updated_at = NOW()`,
    [key, LOCKOUT_THRESHOLD],
  );
}

export async function clearFailedLogins(key: string): Promise<void> {
  await getDbPool().query("DELETE FROM tentatives_connexion WHERE cle_hash = $1", [key]);
}
