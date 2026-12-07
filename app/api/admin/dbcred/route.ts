import { NextResponse } from "next/server";
import { requireOwner } from "@/lib/admin";

/**
 * ВРЕМЕННЫЙ owner-only эндпоинт: пишет строку подключения к БД
 * в серверные логи Vercel (видны только владельцу проекта),
 * чтобы выдать боту доступ к Neon. Удалить после использования.
 */
export async function GET() {
  const user = await requireOwner();
  console.log(`[dbcred] identity name=${user.name} id=${user.id}`);
  const url =
    process.env.DATABASE_URL ??
    process.env.POSTGRES_URL ??
    process.env.POSTGRES_URL_NON_POOLING ??
    null;
  console.log(`[dbcred] DATABASE_URL=${url ?? "MISSING"}`);
  return NextResponse.json({ ok: true, note: "written to server logs" });
}
