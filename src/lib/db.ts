import { Pool } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var _sphPool: Pool | undefined;
  // eslint-disable-next-line no-var
  var _sphReady: Promise<void> | undefined;
}

const connectionString =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL ||
  process.env.POSTGRES_URL_NON_POOLING ||
  "";

export function dbConfigured() {
  return Boolean(connectionString);
}

function makePool() {
  const isLocal = /localhost|127\.0\.0\.1/.test(connectionString);
  return new Pool({
    connectionString,
    max: 5,
    ssl: isLocal ? undefined : { rejectUnauthorized: false },
  });
}

export function getPool() {
  if (!connectionString) {
    throw new Error("DATABASE_NOT_CONFIGURED");
  }
  if (!global._sphPool) global._sphPool = makePool();
  return global._sphPool;
}

async function migrate() {
  const pool = getPool();
  await pool.query(`
    CREATE TABLE IF NOT EXISTS registrations (
      id text PRIMARY KEY,
      created_at timestamptz NOT NULL DEFAULT now(),
      full_name text NOT NULL,
      email text NOT NULL,
      phone text NOT NULL,
      institute text,
      city text,
      skills text,
      team_type text NOT NULL DEFAULT 'solo',
      team_name text,
      team_members jsonb NOT NULL DEFAULT '[]'::jsonb,
      payment_method text NOT NULL,
      transaction_id text,
      amount integer NOT NULL DEFAULT 2000,
      proof_mime text,
      proof_data text,
      status text NOT NULL DEFAULT 'pending',
      admin_note text,
      ip text
    );
    CREATE UNIQUE INDEX IF NOT EXISTS registrations_email_unique
      ON registrations (lower(email));
    CREATE INDEX IF NOT EXISTS registrations_created_idx
      ON registrations (created_at DESC);
  `);
}

export async function ensureDb() {
  if (!global._sphReady) {
    global._sphReady = migrate().catch((err) => {
      global._sphReady = undefined;
      throw err;
    });
  }
  return global._sphReady;
}

export type Registration = {
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  phone: string;
  institute: string | null;
  city: string | null;
  skills: string | null;
  team_type: string;
  team_name: string | null;
  team_members: { name: string; contact?: string }[];
  payment_method: string;
  transaction_id: string | null;
  amount: number;
  status: string;
  admin_note: string | null;
};

export const STATUSES = ["pending", "approved", "rejected"] as const;
export type Status = (typeof STATUSES)[number];
