import { Activity, Bot, Gauge, ScrollText, Users } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { requireOwner } from "@/lib/admin";
import { countComplaints, countTracked, countUsers, getBotStatus, listBotLogs } from "@/lib/db/stats";

export const dynamic = "force-dynamic";

function fmtTime(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("ru-RU", { timeZone: "Europe/Moscow" });
}

function ago(iso: string | null): string {
  if (!iso) return "нет данных";
  const ms = Date.now() - new Date(iso).getTime();
  if (ms < 0) return "только что";
  const min = Math.floor(ms / 60000);
  if (min < 1) return "только что";
  if (min < 60) return `${min} мин назад`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} ч назад`;
  return `${Math.floor(h / 24)} дн назад`;
}

const LEVEL_STYLE: Record<string, string> = {
  info: "text-muted",
  ok: "text-accent",
  warn: "text-warn",
  error: "text-bad",
};

export default async function AdminPage() {
  await requireOwner();

  const [status, logs, users, complaints, tracked] = await Promise.all([
    getBotStatus(),
    listBotLogs(100),
    countUsers(),
    countComplaints(),
    countTracked(),
  ]);

  const online =
    status?.last_poll_at != null &&
    Date.now() - new Date(status.last_poll_at).getTime() < 10 * 60 * 1000;

  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-page px-6 pt-14">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-semibold tracking-tight">Панель владельца</h1>
          <span className="chip">
            <Activity size={12} aria-hidden />
            {online ? "бот онлайн" : "бот офлайн"}
          </span>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          Состояние Discord-бота и поллера форума. Данные обновляются самим ботом после каждого
          цикла проверки (раз в 5 минут).
        </p>

        {/* Карточки состояния */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card p-5">
            <div className="flex items-center gap-2 text-xs text-faint">
              <Bot size={13} aria-hidden /> Статус бота
            </div>
            <p className={`mt-2 text-xl font-semibold ${online ? "text-accent" : "text-bad"}`}>
              {online ? "Онлайн" : "Офлайн"}
            </p>
            <p className="mt-1 text-xs text-faint">последний цикл: {ago(status?.last_poll_at ?? null)}</p>
          </div>
          <div className="card p-5">
            <div className="flex items-center gap-2 text-xs text-faint">
              <Gauge size={13} aria-hidden /> Задержка форума
            </div>
            <p className="mt-2 text-xl font-semibold">
              {status?.latency_ms != null ? `${status.latency_ms} мс` : "—"}
            </p>
            <p className="mt-1 text-xs text-faint">
              последний опрос: {status?.last_ok == null ? "—" : status.last_ok ? "успешно" : "с ошибкой"}
            </p>
          </div>
          <div className="card p-5">
            <div className="flex items-center gap-2 text-xs text-faint">
              <Users size={13} aria-hidden /> Пользователи
            </div>
            <p className="mt-2 text-xl font-semibold">{users?.toLocaleString("ru-RU") ?? "—"}</p>
            <p className="mt-1 text-xs text-faint">
              отслеживаемых Static ID: {tracked?.toLocaleString("ru-RU") ?? "—"}
            </p>
          </div>
          <div className="card p-5">
            <div className="flex items-center gap-2 text-xs text-faint">
              <ScrollText size={13} aria-hidden /> Жалобы
            </div>
            <p className="mt-2 text-xl font-semibold">
              {(status?.complaints_total ?? complaints)?.toLocaleString("ru-RU") ?? "—"}
            </p>
            <p className="mt-1 text-xs text-faint">
              отправлено DM: {status?.dm_sent?.toLocaleString("ru-RU") ?? "—"} · уведомлений на сайт:{" "}
              {status?.notifications_sent?.toLocaleString("ru-RU") ?? "—"}
            </p>
          </div>
        </div>

        {/* Консоль */}
        <section className="mt-10">
          <h2 className="label">Консоль бота</h2>
          <div className="card mt-4 max-h-[30rem] overflow-y-auto p-4 font-mono text-[0.75rem] leading-6">
            {logs.length === 0 ? (
              <p className="text-faint">
                Логов пока нет — бот ещё не запущен или не писал в базу.
              </p>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="flex gap-3 border-b border-line/50 py-1 last:border-0">
                  <span className="shrink-0 text-faint">{fmtTime(log.created_at)}</span>
                  <span className={`shrink-0 uppercase ${LEVEL_STYLE[log.level] ?? "text-muted"}`}>
                    {log.level}
                  </span>
                  <span className="break-all text-muted">{log.message}</span>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
