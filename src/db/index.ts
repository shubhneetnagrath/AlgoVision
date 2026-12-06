import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

let pool: Pool | undefined;
let database: ReturnType<typeof drizzle> | undefined;

/** Returns the database client when DATABASE_URL is configured.
 * The app deliberately remains usable without PostgreSQL: progress is also
 * stored in the browser's localStorage.
 */
export function getDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;

  if (!pool) {
    pool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
      ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : undefined,
    });
    database = drizzle(pool);
  }
  return database!;
}
