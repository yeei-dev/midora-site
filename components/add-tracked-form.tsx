"use client";

import { useActionState, useState } from "react";
import { addTrackedAction, type ActionState } from "@/lib/actions";
import { SERVERS } from "@/lib/servers";
import { Loader2, Plus } from "lucide-react";

export function AddTrackedForm() {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(addTrackedAction, {});
  const [server, setServer] = useState<string | null>(null);

  return (
    <form action={formAction} className="card rise p-5">
      <h3 className="text-sm font-semibold tracking-tight">Добавить Static ID</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-[10rem_1fr_1fr_auto]">
        <select
          name="server"
          value={server ?? ""}
          onChange={(e) => setServer(e.target.value)}
          required
          className="input appearance-none"
        >
          <option value="" disabled>
            Сервер
          </option>
          {SERVERS.map((s) => (
            <option key={s.id} value={s.id}>
              №{s.number} {s.short}
            </option>
          ))}
        </select>
        <input name="static_id" className="input font-mono" placeholder="40-553" required autoComplete="off" spellCheck={false} />
        <input name="label" className="input" placeholder="Ник (необязательно)" autoComplete="off" />
        <button type="submit" disabled={pending} className="btn-primary !px-4">
          {pending ? <Loader2 size={15} className="animate-spin" aria-hidden /> : <Plus size={15} aria-hidden />}
          Добавить
        </button>
      </div>
      {state.error && (
        <p className="mt-3 rounded-lg border border-bad/30 bg-[color:var(--bad-soft)] px-4 py-2.5 text-sm text-bad">
          {state.error}
        </p>
      )}
    </form>
  );
}
