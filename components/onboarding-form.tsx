"use client";

import { useActionState, useState } from "react";
import { completeOnboarding, type ActionState } from "@/lib/actions";
import { SERVERS } from "@/lib/servers";
import { Loader2 } from "lucide-react";

export function OnboardingForm() {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(completeOnboarding, {});
  const [server, setServer] = useState<string | null>(null);

  return (
    <form action={formAction} className="mt-8">
      <span className="label">1 · Твой сервер</span>
      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
        {SERVERS.map((s) => {
          const active = server === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setServer(s.id)}
              aria-pressed={active}
              className={`card !shadow-none p-4 text-left transition-colors ${
                active ? "!border-accent !bg-accent-soft" : "hover:!border-accent"
              }`}
            >
              <span className={`text-sm font-semibold tracking-tight ${active ? "text-accent" : ""}`}>
                №{s.number} {s.short}
              </span>
              <span className="mt-0.5 block text-xs text-faint">RMRP</span>
            </button>
          );
        })}
      </div>
      <input type="hidden" name="server" value={server ?? ""} />

      <span className="label mt-9 block">2 · Static ID</span>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr]">
        <input
          name="static_id"
          className="input font-mono"
          placeholder="40-553"
          required
          autoComplete="off"
          spellCheck={false}
        />
        <input name="label" className="input" placeholder="Игровой ник (необязательно)" autoComplete="off" />
      </div>
      <p className="mt-2 text-xs leading-5 text-faint">
        Static ID виден в игре в паспорте/профиле персонажа. Формат обычно вида «40-553», но можно
        ввести и «40553» — мы приведём к нужному виду.
      </p>

      {state.error && (
        <p className="mt-4 rounded-lg border border-bad/30 bg-[color:var(--bad-soft)] px-4 py-2.5 text-sm text-bad">
          {state.error}
        </p>
      )}

      <button type="submit" disabled={pending || !server} className="btn-primary mt-8 w-full sm:w-auto">
        {pending && <Loader2 size={15} className="animate-spin" aria-hidden />}
        Начать отслеживание
      </button>
    </form>
  );
}
