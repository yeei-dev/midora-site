"use client";

import { useTransition } from "react";
import { removeTrackedAction } from "@/lib/actions";
import { Trash2 } from "lucide-react";

export function RemoveTrackedButton({ trackedId }: { trackedId: number }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => startTransition(() => removeTrackedAction(trackedId))}
      aria-label="Удалить"
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-faint transition-colors hover:bg-[color:var(--bad-soft)] hover:text-bad disabled:opacity-50"
    >
      <Trash2 size={15} aria-hidden />
    </button>
  );
}
