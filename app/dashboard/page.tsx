import Link from "next/link";
import { ArrowRight, Bell, FileWarning, Fingerprint } from "lucide-react";
import { ComplaintCard } from "@/components/complaint-card";
import { NotificationItem } from "@/components/notification-item";
import { listComplaintsForUser, countComplaintsByStatus } from "@/lib/db/complaints";
import { listNotifications, countUnread } from "@/lib/db/notifications";
import { listTrackedIds } from "@/lib/db/tracked";
import { requireUser } from "@/lib/session";

export default async function DashboardPage() {
  const user = await requireUser();
  const [tracked, complaints, statusCounts, notifications, unread] = await Promise.all([
    listTrackedIds(user.id),
    listComplaintsForUser(user.id, { limit: 5 }),
    countComplaintsByStatus(user.id),
    listNotifications(user.id, 5),
    countUnread(user.id),
  ]);

  const open = statusCounts.find((s) => s.status !== "resolved")?.count ?? 0;
  const resolved = statusCounts.find((s) => s.status === "resolved")?.count ?? 0;

  const stats = [
    { icon: Fingerprint, label: "Отслеживается ID", value: tracked.length },
    { icon: FileWarning, label: "Открытые жалобы", value: open, warn: open > 0 },
    { icon: Bell, label: "Непрочитанные", value: unread, warn: unread > 0 },
    { icon: FileWarning, label: "Всего рассмотрено", value: resolved },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Привет, {user.global_name ?? user.username}
        </h1>
        <p className="mt-1.5 text-sm text-muted">Сводка по твоим Static ID на сегодня.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card rise p-4">
            <div className="flex items-center gap-2 text-faint">
              <s.icon size={15} aria-hidden />
              <span className="text-xs">{s.label}</span>
            </div>
            <div className={`mt-2 text-2xl font-semibold tracking-tight ${s.warn ? "text-bad" : ""}`}>
              {s.value}
            </div>
          </div>
        ))}
      </div>

      <section>
        <div className="flex items-center justify-between">
          <h2 className="label">Последние жалобы</h2>
          <Link href="/dashboard/complaints" className="flex items-center gap-1 text-xs font-medium text-accent hover:underline">
            Все жалобы <ArrowRight size={12} aria-hidden />
          </Link>
        </div>
        <div className="mt-3 space-y-3">
          {complaints.length === 0 ? (
            <div className="card rise p-8 text-center text-sm text-muted">
              Пока жалоб не найдено — следим за форумом. Как только появится жалоба с твоим ID,
              она появится здесь.
            </div>
          ) : (
            complaints.map((c) => <ComplaintCard key={c.id} complaint={c} />)
          )}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between">
          <h2 className="label">Уведомления</h2>
          <Link href="/dashboard/notifications" className="flex items-center gap-1 text-xs font-medium text-accent hover:underline">
            Все уведомления <ArrowRight size={12} aria-hidden />
          </Link>
        </div>
        <div className="mt-3 space-y-2.5">
          {notifications.length === 0 ? (
            <div className="card rise p-6 text-center text-sm text-muted">Уведомлений пока нет.</div>
          ) : (
            notifications.map((n) => <NotificationItem key={n.id} item={n} />)
          )}
        </div>
      </section>
    </div>
  );
}
