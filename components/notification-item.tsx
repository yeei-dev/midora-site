import { BellRing, FileWarning, Info } from "lucide-react";
import type { Notification } from "@/lib/db/notifications";

const TYPE_META = {
  new_complaint: { icon: FileWarning, chip: "chip chip-bad", label: "Новая жалоба" },
  verdict: { icon: BellRing, chip: "chip chip-warn", label: "Вердикт" },
  system: { icon: Info, chip: "chip", label: "Системное" },
} as const;

function formatTime(iso: string): string {
  return new Date(iso).toLocaleString("ru-RU", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function NotificationItem({ item }: { item: Notification }) {
  const meta = TYPE_META[item.type as keyof typeof TYPE_META] ?? TYPE_META.system;
  const Icon = meta.icon;
  const body = (
    <>
      <div className="flex items-center gap-2">
        <span className={meta.chip}>
          <Icon size={11} aria-hidden /> {meta.label}
        </span>
        <span className="text-xs text-faint">{formatTime(item.created_at)}</span>
      </div>
      <p className={`mt-2 text-sm font-semibold tracking-tight ${item.read ? "text-muted" : ""}`}>{item.title}</p>
      {item.body && <p className="mt-1 text-sm leading-6 text-muted">{item.body}</p>}
    </>
  );

  const className = `card rise p-4 ${item.link ? "a-card" : ""} ${item.read ? "opacity-70" : ""}`;
  return item.link ? (
    <a href={item.link} target="_blank" rel="noreferrer" className={`${className} block hover:!border-accent`}>
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
}
