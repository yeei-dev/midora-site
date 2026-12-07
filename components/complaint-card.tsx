import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serverById, KIND_LABELS } from "@/lib/servers";
import type { Complaint } from "@/lib/db/complaints";

export const STATUS_META: Record<string, { label: string; chip: string }> = {
  new: { label: "Новая", chip: "chip chip-bad" },
  in_review: { label: "На рассмотрении", chip: "chip chip-warn" },
  resolved: { label: "Рассмотрена", chip: "chip chip-ok" },
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function ComplaintCard({ complaint }: { complaint: Complaint }) {
  const server = serverById(complaint.server_id);
  const status = STATUS_META[complaint.status] ?? STATUS_META.new;

  return (
    <div className="card rise flex flex-col gap-3 p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip">{server ? server.name : complaint.server_id}</span>
        <span className="chip">{KIND_LABELS[complaint.kind as keyof typeof KIND_LABELS] ?? complaint.kind}</span>
        <span className={status.chip}>{status.label}</span>
        <span className="ml-auto text-xs text-faint">{formatDate(complaint.created_at)}</span>
      </div>
      <a
        href={complaint.url}
        target="_blank"
        rel="noreferrer"
        className="group flex items-start justify-between gap-3 text-base font-semibold tracking-tight hover:text-accent"
      >
        <span className="min-w-0">{complaint.title}</span>
        <ArrowUpRight size={16} className="mt-1 shrink-0 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden />
      </a>
      {complaint.verdict && (
        <p className="rounded-lg bg-[color:var(--accent-soft)] px-3.5 py-2.5 text-sm leading-6 text-muted">
          <span className="font-medium text-accent">Вердикт: </span>
          {complaint.verdict.length > 220 ? `${complaint.verdict.slice(0, 220)}…` : complaint.verdict}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-faint">
        <span>Автор жалобы: {complaint.author ?? "—"}</span>
        {complaint.static_ids.length > 0 && (
          <span className="font-mono">ID в теме: {complaint.static_ids.join(", ")}</span>
        )}
      </div>
    </div>
  );
}
