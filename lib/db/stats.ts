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
