import { query } from "@/lib/db";

export type Complaint = {
  id: number;
  thread_id: number;
  server_id: string;
  kind: string;
  title: string;
  url: string;
  author: string | null;
  static_ids: string[];
  status: "new" | "in_review" | "resolved";
  verdict: string | null;
  first_post: string | null;
  created_at: string;
  updated_at: string;
  resolved_at: string | null;
};

/** Жалобы, где в тексте встречается один из Static ID пользователя (только на его серверах). */
export async function listComplaintsForUser(
  userId: string,
  opts: { serverId?: string; status?: string; limit?: number } = {},
): Promise<Complaint[]> {
  const cond: string[] = ["t.user_id = $1"];
  const params: unknown[] = [userId];
  if (opts.serverId) {
    params.push(opts.serverId);
    cond.push(`c.server_id = $${params.length}`);
  }
  if (opts.status) {
    params.push(opts.status);
    cond.push(`c.status = $${params.length}`);
  }
  params.push(opts.limit ?? 100);
  return query<Complaint>(
    `SELECT DISTINCT c.* FROM complaints c
     JOIN tracked_ids t ON t.server_id = c.server_id AND t.static_id = ANY (c.static_ids)
     WHERE ${cond.join(" AND ")}
     ORDER BY c.created_at DESC
     LIMIT $${params.length}`,
    params,
  );
}

export async function countComplaintsByStatus(userId: string): Promise<{ status: string; count: number }[]> {
  return query<{ status: string; count: number }>(
    `SELECT c.status, COUNT(DISTINCT c.id) AS count
     FROM complaints c
     JOIN tracked_ids t ON t.server_id = c.server_id AND t.static_id = ANY (c.static_ids)
     WHERE t.user_id = $1
     GROUP BY c.status`,
    [userId],
  );
}

/** Жалобы по конкретному отслеживаемому ID. */
export async function listComplaintsForStaticId(serverId: string, staticId: string, limit = 50): Promise<Complaint[]> {
  return query<Complaint>(
    `SELECT * FROM complaints
     WHERE server_id = $1 AND static_id = ANY (static_ids)
     ORDER BY created_at DESC LIMIT $3`,
    [serverId, staticId, limit],
  );
}
