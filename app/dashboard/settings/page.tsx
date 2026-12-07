import { AddTrackedForm } from "@/components/add-tracked-form";
import { RemoveTrackedButton } from "@/components/remove-tracked-button";
import { NotifyToggle } from "@/components/notify-toggle";
import { listTrackedIds } from "@/lib/db/tracked";
import { requireUser } from "@/lib/session";
import { serverById } from "@/lib/servers";

export default async function SettingsPage() {
  const user = await requireUser();
  const tracked = await listTrackedIds(user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Настройки</h1>
        <p className="mt-1.5 text-sm text-muted">Отслеживаемые Static ID и уведомления.</p>
      </div>

      <section className="card rise p-5">
        <h2 className="label">Отслеживаемые ID</h2>
        <div className="mt-3 divide-y divide-[color:var(--line)]">
          {tracked.length === 0 && <p className="py-4 text-sm text-muted">Пока не добавлено ни одного ID.</p>}
          {tracked.map((t) => {
            const server = serverById(t.server_id);
            return (
              <div key={t.id} className="flex items-center gap-4 py-3">
                <span className="chip">{server ? server.name : t.server_id}</span>
                <span className="font-mono text-sm font-semibold">{t.static_id}</span>
                {t.label && <span className="truncate text-sm text-muted">{t.label}</span>}
                <span className="ml-auto">
                  <RemoveTrackedButton trackedId={Number(t.id)} />
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <AddTrackedForm />

      <section className="card rise space-y-5 p-5">
        <h2 className="label">Уведомления</h2>
        <NotifyToggle
          prefKey="notify_new_complaint"
          label="Новые жалобы"
          description="Когда на твой Static ID подают жалобу — мгновенное уведомление на сайте и в Discord."
          checked={user.notify_new_complaint}
        />
        <NotifyToggle
          prefKey="notify_verdict"
          label="Вердикты"
          description="Когда администрация выносит решение по жалобе на тебя."
          checked={user.notify_verdict}
        />
      </section>

      <section className="card rise p-5">
        <h2 className="label">Аккаунт</h2>
        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
          <span>
            Discord: <span className="font-medium text-text">{user.username}</span>
          </span>
          <span className="text-faint">ID: {user.id}</span>
          <span className="text-faint">Зарегистрирован: {new Date(user.created_at).toLocaleDateString("ru-RU")}</span>
        </div>
      </section>
    </div>
  );
}
