import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

/** Discord-username владельца проекта. */
const OWNER_USERNAME = "midoraaaa";
/** Discord ID владельца проекта. */
const OWNER_IDS = ["1395045781769031680"];

/**
 * Пускает только владельца (@midoraaaa) или Discord ID из ADMIN_USER_IDS
 * (через запятую). Остальных — на главную.
 */
export async function requireOwner() {
  const session = await auth();
  const user = session?.user;
  if (!user) redirect("/login?callbackUrl=/admin");

  const allowedIds = (process.env.ADMIN_USER_IDS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const isOwner =
    user.name?.toLowerCase() === OWNER_USERNAME ||
    (user.id ? OWNER_IDS.includes(user.id) || allowedIds.includes(user.id) : false);

  if (!isOwner) redirect("/");
  return user;
}

/**
 * Доступ «персонала»: владелец или модератор из таблицы moderators.
 * Для ограниченных разделов админки (обращения и т.п.).
 */
export async function requireStaff() {
  const session = await auth();
  const user = session?.user;
  if (!user) redirect("/login?callbackUrl=/admin");

  const allowedIds = (process.env.ADMIN_USER_IDS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const isOwner =
    user.name?.toLowerCase() === OWNER_USERNAME ||
    (user.id ? OWNER_IDS.includes(user.id) || allowedIds.includes(user.id) : false);

  if (!isOwner && user.id) {
    const { isModerator } = await import("@/lib/db/stats");
    if (!(await isModerator(user.id))) redirect("/");
  }
  return user;
}

/** Проверка без редиректа — владелец ли это. */
export function isOwnerUser(user: { id?: string; name?: string | null }): boolean {
  const allowedIds = (process.env.ADMIN_USER_IDS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return (
    user.name?.toLowerCase() === OWNER_USERNAME ||
    (user.id ? OWNER_IDS.includes(user.id) || allowedIds.includes(user.id) : false)
  );
}
