import { query, queryOne } from "@/lib/db";

/** Общее число пользователей проекта (сайт + бот делят одну БД). */
export async function countUsers(): Promise<number | null> {
  try {
    const row = await queryOne<{ count: string }>(`SELECT count(*)::text AS count FROM users`);
    return row ? Number(row.count) : null;
  } catch {
    return null;
  }
}

export type BotStatus = {
  last_poll_at: string | null;
  last_ok: boolean | null;
  latency_ms: number | null;
  complaints_total: number | null;
  notifications_sent: number | null;
  dm_sent: number | null;
  updated_at: string | null;
};

export async function getBotStatus(): Promise<BotStatus | null> {
  try {
    return await queryOne<BotStatus>(`SELECT * FROM bot_status WHERE id = 1`);
  } catch {
    return null;
  }
}

export type BotLogRow = {
  id: string;
  level: string;
  message: string;
  created_at: string;
};

export async function listBotLogs(limit = 100): Promise<BotLogRow[]> {
  try {
    return await query<BotLogRow>(
      `SELECT id::text, level, message, created_at::text
       FROM bot_logs ORDER BY created_at DESC LIMIT $1`,
      [limit],
    );
  } catch {
    return [];
  }
}

export async function countComplaints(): Promise<number | null> {
  try {
    const row = await queryOne<{ count: string }>(`SELECT count(*)::text AS count FROM complaints`);
    return row ? Number(row.count) : null;
  } catch {
    return null;
  }
}

export async function countTracked(): Promise<number | null> {
  try {
    const row = await queryOne<{ count: string }>(`SELECT count(*)::text AS count FROM tracked_ids`);
    return row ? Number(row.count) : null;
  } catch {
    return null;
  }
}

/* ---------- Модераторы и обращения в поддержку ---------- */

export type ModeratorRow = {
  discord_id: string;
  note: string | null;
  added_by: string | null;
  created_at: string;
};

export async function isModerator(discordId: string): Promise<boolean> {
  try {
    const rows = await query<{ discord_id: string }>(
      `SELECT discord_id FROM moderators WHERE discord_id = $1`,
      [discordId],
    );
    return rows.length > 0;
  } catch {
    return false;
  }
}

export async function listModerators(): Promise<ModeratorRow[]> {
  try {
    return await query<ModeratorRow>(`SELECT * FROM moderators ORDER BY created_at ASC`);
  } catch {
    return [];
  }
}

export async function addModerator(discordId: string, note: string | null, addedBy: string | null): Promise<void> {
  await query(
    `INSERT INTO moderators (discord_id, note, added_by) VALUES ($1, $2, $3)
     ON CONFLICT (discord_id) DO UPDATE SET note = EXCLUDED.note`,
    [discordId, note, addedBy],
  );
}

export async function removeModerator(discordId: string): Promise<void> {
  await query(`DELETE FROM moderators WHERE discord_id = $1`, [discordId]);
}

export type SupportRequestRow = {
  id: number;
  user_id: string;
  username: string | null;
  subject: string | null;
  message: string;
  status: string;
  created_at: string;
};

export async function listSupportRequests(limit = 100): Promise<SupportRequestRow[]> {
  try {
    return await query<SupportRequestRow>(
      `SELECT * FROM support_requests ORDER BY created_at DESC LIMIT $1`,
      [limit],
    );
  } catch {
    return [];
  }
}

export async function setSupportStatus(id: number, status: "new" | "in_progress" | "done"): Promise<void> {
  await query(`UPDATE support_requests SET status = $2 WHERE id = $1`, [id, status]);
}
