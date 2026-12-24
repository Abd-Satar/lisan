import type { PoolConfig } from "pg";
import { SUPABASE_CA } from "./supabase-ca";

/**
 * Supabase signs its database certificates with its own certificate authority, which Node does
 * not trust by default. With this CA the connection is encrypted and the server is verified.
 * DATABASE_CA_CERT (the PEM text, newlines may be written as \n) replaces it, for another provider.
 */
function caCertificate(): string | undefined {
  const fromEnv = process.env.DATABASE_CA_CERT?.replace(/\\n/g, "\n").trim();
  return fromEnv || SUPABASE_CA || undefined;
}

/**
 * Connection settings for node-postgres. Supabase connections always use SSL, as do others whose
 * URL asks for it (sslmode=require and the like), and the server's certificate is verified
 * against the CA. sslmode is removed from the URL,
 * because node-postgres lets the URL's SSL settings replace the ones passed here.
 * Local databases without sslmode connect as before.
 */
export function pgConfig(connectionString: string | undefined, extra: PoolConfig = {}): PoolConfig {
  if (!connectionString) return { ...extra, connectionString };
  const url = new URL(connectionString);
  const mode = url.searchParams.get("sslmode");
  const supabase = /\.supabase\.(com|co)$/.test(url.hostname);
  const wantsSsl = supabase ? mode !== "disable" : Boolean(mode && mode !== "disable");
  const ca = wantsSsl ? caCertificate() : undefined;
  if (!ca) return { ...extra, connectionString };
  for (const key of ["sslmode", "sslrootcert", "uselibpqcompat"]) url.searchParams.delete(key);
  return { ...extra, connectionString: url.toString(), ssl: { ca, rejectUnauthorized: true } };
}
