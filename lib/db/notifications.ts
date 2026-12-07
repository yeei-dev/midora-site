import { query } from "@/lib/db";

export type Notification = {
  id: number;
  user_id: string;
  type: "new_complaint" | "verdict" | "system";
  complaint_id: number | null;
  title: string;
  body: string | null;
  link: string | null;
  read: boolean;
  created_at: string;
};

export async function listNotifications(userId: string, limit = 50): Promise<Notification[]> {
  return query<Notification>(
    `SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2`,
    [userId, limit],
  );
}

export async function countUnread(userId: string): Promise<number> {
  const rows = await query<{ count: number }>(
    `SELECT COUNT(*) AS count FROM notifications WHERE user_id = $1 AND read = FALSE`,
    [userId],
  );
  return Number(rows[0]?.count ?? 0);
}

export async function markAllRead(userId: string): Promise<void> {
  await query(`UPDATE notifications SET read = TRUE WHERE user_id = $1 AND read = FALSE`, [userId]);
}
