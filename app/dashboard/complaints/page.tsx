import { ComplaintCard } from "@/components/complaint-card";
import { listComplaintsForUser } from "@/lib/db/complaints";
import { requireUser } from "@/lib/session";
import { serverById, SERVERS } from "@/lib/servers";

export default async function ComplaintsPage({
  searchParams,
}: {
  searchParams: Promise<{ server?: string; status?: string }>;
}) {
  const user = await requireUser();
  const params = await searchParams;
  const complaints = await listComplaintsForUser(user.id, {
    serverId: params.server,
    status: params.status,
    limit: 200,
  });

  const filter = (key: "server" | "status", value: string) => {
    const next = new URLSearchParams();
    if (key === "server" ? value !== params.server : value !== params.status) next.set(key, value);
    if (key !== "server" && params.server) next.set("server", params.server);
    if (key !== "status" && params.status) next.set("status", params.status);
    const qs = next.toString();
    return `/dashboard/complaints${qs ? `?${qs}` : ""}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Жалобы на меня</h1>
        <p className="mt-1.5 text-sm text-muted">Все темы форума, где встречается твой Static ID.</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <a href={filter("server", "")} className={`chip ${!params.server ? "" : "!bg-transparent !text-faint border border-line"}`}>
          Все серверы
        </a>
        {SERVERS.map((s) => (
          <a
            key={s.id}
            href={filter("server", s.id)}
            className={`chip ${params.server === s.id ? "" : "!bg-transparent !text-faint border border-line"}`}
          >
            №{s.number} {s.short}
          </a>
        ))}
        <span className="mx-1 hidden h-4 w-px bg-line-strong sm:block" />
        {[
          ["", "Любой статус"],
          ["new", "Новые"],
          ["in_review", "На рассмотрении"],
          ["resolved", "Рассмотренные"],
        ].map(([value, label]) => (
          <a
            key={value}
            href={filter("status", value)}
            className={`chip ${params.status === value ? "" : "!bg-transparent !text-faint border border-line"}`}
          >
            {label}
          </a>
        ))}
      </div>

      <div className="space-y-3">
        {complaints.length === 0 ? (
          <div className="card rise p-8 text-center text-sm text-muted">
            По выбранным фильтрам жалоб нет.
          </div>
        ) : (
          complaints.map((c) => <ComplaintCard key={c.id} complaint={c} />)
        )}
      </div>
    </div>
  );
}
