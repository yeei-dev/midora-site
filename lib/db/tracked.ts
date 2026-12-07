import { query } from "@/lib/db";

export type TrackedId = {
  id: number;
  user_id: string;
  server_id: string;
  static_id: string;
  label: string | null;
  created_at: string;
};

export async function listTrackedIds(userId: string): Promise<TrackedId[]> {
  return query<TrackedId>(`SELECT * FROM tracked_ids WHERE user_id = $1 ORDER BY created_at ASC`, [userId]);
}

export async function addTrackedId(userId: string, serverId: string, staticId: string, label?: string | null): Promise<void> {
  await query(
    `INSERT INTO tracked_ids (user_id, server_id, static_id, label)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (user_id, server_id, static_id) DO NOTHING`,
    [userId, serverId, staticId, label ?? null],
  );
}

export async function removeTrackedId(userId: string, trackedId: number): Promise<void> {
  await query(`DELETE FROM tracked_ids WHERE id = $1 AND user_id = $2`, [trackedId, userId]);
}
