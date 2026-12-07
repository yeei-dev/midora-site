import { query, queryOne } from "@/lib/db";

export type DbUser = {
  id: string;
  username: string;
  global_name: string | null;
  avatar: string | null;
  onboarded: boolean;
  notify_new_complaint: boolean;
  notify_verdict: boolean;
  created_at: string;
};

export async function upsertUser(input: { id: string; username: string; globalName?: string | null; avatar?: string | null }): Promise<void> {
  await query(
    `INSERT INTO users (id, username, global_name, avatar)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (id) DO UPDATE SET
       username = EXCLUDED.username,
       global_name = EXCLUDED.global_name,
       avatar = EXCLUDED.avatar`,
    [input.id, input.username, input.globalName ?? null, input.avatar ?? null],
  );
}

export async function getUser(id: string): Promise<DbUser | null> {
  return queryOne<DbUser>(`SELECT * FROM users WHERE id = $1`, [id]);
}

export async function setOnboarded(id: string): Promise<void> {
  await query(`UPDATE users SET onboarded = TRUE WHERE id = $1`, [id]);
}

export async function setNotifyPreference(id: string, key: "notify_new_complaint" | "notify_verdict", value: boolean): Promise<void> {
  await query(`UPDATE users SET ${key} = $2 WHERE id = $1`, [id, value]);
}
