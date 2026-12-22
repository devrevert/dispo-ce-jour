import { Pool } from "pg";

declare global {
  var __dispoPool: Pool | undefined;
}

export function getDbPool(): Pool {
  if (!global.__dispoPool) {
    global.__dispoPool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
  }
  return global.__dispoPool;
}
