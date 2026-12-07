import { NotificationItem } from "@/components/notification-item";
import { listNotifications } from "@/lib/db/notifications";
import { requireUser } from "@/lib/session";
import { markAllReadAction } from "@/lib/actions";

export default async function NotificationsPage() {
  const user = await requireUser();
  const notifications = await listNotifications(user.id, 100);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Уведомления</h1>
          <p className="mt-1.5 text-sm text-muted">Новые жалобы, вердикты и системные события.</p>
        </div>
        <form action={markAllReadAction}>
          <button type="submit" className="btn-ghost !px-4 !py-2 text-[0.8125rem]">
            Отметить все прочитанными
          </button>
        </form>
      </div>

      <div className="space-y-2.5">
        {notifications.length === 0 ? (
          <div className="card rise p-8 text-center text-sm text-muted">
            Уведомлений пока нет — как только бот найдёт жалобу с твоим ID, оно появится здесь и в
            Discord.
          </div>
        ) : (
          notifications.map((n) => <NotificationItem key={n.id} item={n} />)
        )}
      </div>
    </div>
  );
}
