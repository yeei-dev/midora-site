"use client";

import { useTransition } from "react";
import { toggleNotifyAction } from "@/lib/actions";

export function NotifyToggle({
  prefKey,
  label,
  description,
  checked,
}: {
  prefKey: "notify_new_complaint" | "notify_verdict";
  label: string;
  description: string;
  checked: boolean;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <label className="flex cursor-pointer items-start justify-between gap-4">
      <span>
        <span className="block text-sm font-semibold tracking-tight">{label}</span>
        <span className="mt-0.5 block text-xs leading-5 text-faint">{description}</span>
      </span>
      <input
        type="checkbox"
        defaultChecked={checked}
        disabled={pending}
        onChange={(e) => startTransition(() => toggleNotifyAction(prefKey, e.target.checked))}
        className="mt-0.5 h-5 w-9 shrink-0 cursor-pointer appearance-none rounded-full bg-line-strong transition-colors checked:bg-accent relative
          before:absolute before:left-0.5 before:top-0.5 before:h-4 before:w-4 before:rounded-full before:bg-surface before:shadow before:transition-transform
          checked:before:translate-x-4"
      />
    </label>
  );
}
