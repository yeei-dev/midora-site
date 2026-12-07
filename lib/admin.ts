import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

/** Discord-username владельца проекта. */
const OWNER_USERNAME = "midoraaaa";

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
    (user.id ? allowedIds.includes(user.id) : false);

  if (!isOwner) redirect("/");
  return user;
}
