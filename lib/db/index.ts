/**
 * Тонкий слой доступа к Postgres.
 *
 * Прод: DATABASE_URL (Neon / Vercel Postgres) через @neondatabase/serverless.
 * Локальная разработка без DATABASE_URL: встроенный PGlite (файл .data/dev-pg).
 * Интерфейс один: query<T>(text, params).
 */
export type Row = Record<string, unknown>;

export type QueryResult<T extends Row = Row> = { rows: T[] };

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  global_name TEXT,
  avatar TEXT,
  onboarded BOOLEAN NOT NULL DEFAULT FALSE,
  notify_new_complaint BOOLEAN NOT NULL DEFAULT TRUE,
  notify_verdict BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tracked_ids (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  server_id TEXT NOT NULL,
  static_id TEXT NOT NULL,
  label TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, server_id, static_id)
);
CREATE INDEX IF NOT EXISTS tracked_ids_user_idx ON tracked_ids(user_id);
CREATE INDEX IF NOT EXISTS tracked_ids_match_idx ON tracked_ids(server_id, static_id);

CREATE TABLE IF NOT EXISTS complaints (
  id BIGSERIAL PRIMARY KEY,
  thread_id INTEGER NOT NULL UNIQUE,
  server_id TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'players',
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  author TEXT,
  static_ids TEXT[] NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'new',
  verdict TEXT,
  first_post TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  resolved_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS complaints_created_idx ON complaints(created_at DESC);
CREATE INDEX IF NOT EXISTS complaints_static_idx ON complaints USING GIN(static_ids);

CREATE TABLE IF NOT EXISTS notifications (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  complaint_id BIGINT REFERENCES complaints(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT,
  link TEXT,
  read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS notifications_user_idx ON notifications(user_id, created_at DESC);
`;

type Driver = {
  query: (text: string, params?: unknown[]) => Promise<QueryResult>;
};

let ready: Promise<Driver> | null = null;

async function createDriver(): Promise<Driver> {
  const url = process.env.DATABASE_URL;
  if (url) {
    const { neon } = await import("@neondatabase/serverless");
    const sql = neon(url);
    return {
      query: async (text, params = []) => ({ rows: await sql(text, params) }),
    };
  }
  const { PGlite } = await import("@electric-sql/pglite");
  const db = new PGlite("./.data/dev-pg");
  return {
    query: async (text, params = []) => db.query(text, params),
  };
}

async function ensureDriver(): Promise<Driver> {
  if (!ready) {
    ready = createDriver().then(async (driver) => {
      await driver.query(SCHEMA_SQL);
      return driver;
    });
  }
  return ready;
}

export async function query<T extends Row = Row>(text: string, params: unknown[] = []): Promise<T[]> {
  const driver = await ensureDriver();
  const result = await driver.query(text, params);
  return result.rows as T[];
}

export async function queryOne<T extends Row = Row>(text: string, params: unknown[] = []): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows[0] ?? null;
}
