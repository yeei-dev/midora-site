import { auth } from "@/lib/auth";
import { getUser, type DbUser } from "@/lib/db/users";
import { redirect } from "next/navigation";

/** Текущий авторизованный пользователь БД или редирект на /login. */
export async function requireUser(): Promise<DbUser> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const user = await getUser(session.user.id);
  if (!user) redirect("/login");
  return user;
}
