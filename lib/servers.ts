/** Игровые серверы RMRP и их разделы жалоб на форуме (XenForo node id). */
export type ComplaintKind = "players" | "leaders" | "admins";

export type ServerInfo = {
  id: string;
  number: number;
  short: string;
  name: string;
  /** Разделы активных жалоб по типам. */
  forums: Record<ComplaintKind, number>;
  /** Архивы «Рассмотренные жалобы» (темы перемещаются туда после вердикта). */
  reviewedForums: number[];
};

export const SERVERS: ServerInfo[] = [
  {
    id: "rublevo",
    number: 1,
    short: "Рублёвка",
    name: "Сервер №1 | Рублёвка",
    forums: { players: 38, leaders: 39, admins: 40 },
    reviewedForums: [91, 92, 102],
  },
  {
    id: "arbat",
    number: 2,
    short: "Арбат",
    name: "Сервер №2 | Арбат",
    forums: { players: 145, leaders: 147, admins: 149 },
    reviewedForums: [146, 148, 150],
  },
  {
    id: "patriki",
    number: 3,
    short: "Патрики",
    name: "Сервер №3 | Патрики",
    forums: { players: 228, leaders: 230, admins: 232 },
    reviewedForums: [229, 231, 233],
  },
  {
    id: "tverskoj",
    number: 4,
    short: "Тверской",
    name: "Сервер №4 | Тверской",
    forums: { players: 383, leaders: 385, admins: 387 },
    reviewedForums: [384, 386, 388],
  },
  {
    id: "kutuzovskij",
    number: 5,
    short: "Кутузовский",
    name: "Сервер №5 | Кутузовский",
    forums: { players: 550, leaders: 553, admins: 556 },
    reviewedForums: [552, 554, 558],
  },
  {
    id: "lubjanka",
    number: 6,
    short: "Лубянка",
    name: "Сервер №6 | Лубянка",
    forums: { players: 731, leaders: 732, admins: 733 },
    reviewedForums: [764, 765, 766],
  },
  {
    id: "taganskij",
    number: 7,
    short: "Таганский",
    name: "Сервер №7 | Таганский",
    forums: { players: 818, leaders: 819, admins: 820 },
    reviewedForums: [825, 826, 827],
  },
];

export const serverById = (id: string) => SERVERS.find((s) => s.id === id);

export const KIND_LABELS: Record<ComplaintKind, string> = {
  players: "На игроков",
  leaders: "На лидеров",
  admins: "На администрацию",
};

/** Разделы для опроса: активные + архивы (нужны для отлова вердиктов). */
export type ForumRef = { serverId: string; kind: ComplaintKind | "reviewed"; nodeId: number };

export const ALL_FORUM_REFS: ForumRef[] = SERVERS.flatMap((s) => [
  ...Object.entries(s.forums).map(([kind, nodeId]) => ({
    serverId: s.id,
    kind: kind as ComplaintKind,
    nodeId,
  })),
  ...s.reviewedForums.map((nodeId) => ({ serverId: s.id, kind: "reviewed" as const, nodeId })),
]);

/** Нормализация Static ID: «40-553», «40 553», «40553» → «40-553». */
export function normalizeStaticId(raw: string): string | null {
  const cleaned = raw.trim().replace(/\s+/g, "");
  if (/^\d{1,3}-\d{1,4}$/.test(cleaned)) return cleaned;
  if (/^\d{4,7}$/.test(cleaned) && cleaned.length >= 4) {
    // Плоский ID «40553» → «40-553» (как на серверах с тире).
    return `${cleaned.slice(0, -3)}-${cleaned.slice(-3)}`;
  }
  return null;
}
