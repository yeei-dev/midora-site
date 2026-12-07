import { Activity, Bot, Gauge, Headset, ScrollText, ShieldPlus, Users } from "lucide-react";
import { revalidatePath } from "next/cache";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { isOwnerUser, requireStaff } from "@/lib/admin";
import {
  addModerator,
  countComplaints,
  countTracked,
  countUsers,
  getBotStatus,
  listBotLogs,
  listModerators,
  listSupportRequests,
  removeModerator,
  setSupportStatus,
} from "@/lib/db/stats";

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
  const user = await requireStaff();
  const owner = isOwnerUser(user);

  const [status, logs, users, complaints, tracked, mods, support] = await Promise.all([
    getBotStatus(),
    listBotLogs(100),
    countUsers(),
    countComplaints(),
    countTracked(),
    listModerators(),
    listSupportRequests(100),
  ]);

  async function addMod(formData: FormData) {
    "use server";
    const u = await requireStaff();
    if (!isOwnerUser(u)) return;
    const id = String(formData.get("discord_id") ?? "").trim();
    const note = String(formData.get("note") ?? "").trim() || null;
    if (!/^\d{15,22}$/.test(id)) return;
    await addModerator(id, note, u.id ?? null);
    revalidatePath("/admin");
  }

  async function removeMod(formData: FormData) {
    "use server";
    const u = await requireStaff();
    if (!isOwnerUser(u)) return;
    const id = String(formData.get("discord_id") ?? "").trim();
    if (!id) return;
    await removeModerator(id);
    revalidatePath("/admin");
  }

  async function markSupport(formData: FormData) {
    "use server";
    await requireStaff();
    const id = Number(formData.get("id"));
    const statusValue = String(formData.get("status") ?? "done");
    if (!Number.isFinite(id)) return;
    if (statusValue !== "new" && statusValue !== "in_progress" && statusValue !== "done") return;
    await setSupportStatus(id, statusValue);
    revalidatePath("/admin");
  }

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

        {/* Обращения в поддержку */}
        <section className="mt-10">
          <h2 className="label flex items-center gap-2">
            <Headset size={13} aria-hidden /> Обращения в поддержку
          </h2>
          <div className="card mt-4 divide-y divide-line/50">
            {support.length === 0 ? (
              <p className="p-4 text-sm text-faint">Обращений пока нет.</p>
            ) : (
              support.map((r) => (
                <div key={r.id} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-sm font-medium">
                      {r.subject || "Без темы"}{" "}
                      <span
                        className={`chip ml-2 ${
                          r.status === "new" ? "text-accent" : r.status === "done" ? "text-faint" : "text-warn"
                        }`}
                      >
                        {r.status === "new" ? "новое" : r.status === "done" ? "закрыто" : "в работе"}
                      </span>
                    </p>
                    <p className="mt-1 whitespace-pre-wrap break-words text-sm text-muted">{r.message}</p>
                    <p className="mt-1 text-xs text-faint">
                      от {r.username ?? "unknown"} (ID {r.user_id}) · {fmtTime(r.created_at)}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    {r.status !== "in_progress" && (
                      <form action={markSupport}>
                        <input type="hidden" name="id" value={r.id} />
                        <input type="hidden" name="status" value="in_progress" />
                        <button className="btn-ghost text-xs" type="submit">В работу</button>
                      </form>
                    )}
                    {r.status !== "done" && (
                      <form action={markSupport}>
                        <input type="hidden" name="id" value={r.id} />
                        <input type="hidden" name="status" value="done" />
                        <button className="btn-ghost text-xs" type="submit">Закрыть</button>
                      </form>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Модераторы — только владелец */}
        {owner && (
          <section className="mt-10 mb-4">
            <h2 className="label flex items-center gap-2">
              <ShieldPlus size={13} aria-hidden /> Модераторы
            </h2>
            <p className="mt-2 text-xs leading-5 text-faint">
              Модератор видит админ-панель и обращения, но не может управлять модераторами.
              Добавляй по Discord ID (ПКМ по пользователю → «Копировать ID» при включённом режиме разработчика).
            </p>
            <form action={addMod} className="card mt-4 flex flex-col gap-3 p-4 sm:flex-row sm:items-end">
              <label className="flex-1">
                <span className="label">Discord ID</span>
                <input
                  name="discord_id"
                  required
                  inputMode="numeric"
                  placeholder="например, 1395045781769031680"
                  className="mt-1 w-full rounded-xl border border-line bg-transparent px-3 py-2 text-sm outline-none focus:border-accent"
                />
              </label>
              <label className="flex-1">
                <span className="label">Заметка (необязательно)</span>
                <input
                  name="note"
                  placeholder="кто это"
                  className="mt-1 w-full rounded-xl border border-line bg-transparent px-3 py-2 text-sm outline-none focus:border-accent"
                />
              </label>
              <button type="submit" className="btn-primary shrink-0">Добавить</button>
            </form>
            <div className="card mt-3 divide-y divide-line/50">
              {mods.length === 0 ? (
                <p className="p-4 text-sm text-faint">Модераторов пока нет.</p>
              ) : (
                mods.map((m) => (
                  <div key={m.discord_id} className="flex items-center justify-between gap-3 p-4">
                    <div>
                      <p className="font-mono text-sm">{m.discord_id}</p>
                      <p className="text-xs text-faint">
                        {m.note ? `${m.note} · ` : ""}добавлен {fmtTime(m.created_at)}
                      </p>
                    </div>
                    <form action={removeMod}>
                      <input type="hidden" name="discord_id" value={m.discord_id} />
                      <button type="submit" className="btn-ghost text-xs text-bad">Удалить</button>
                    </form>
                  </div>
                ))
              )}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
