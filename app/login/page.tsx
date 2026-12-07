"use client";

import { Suspense, useState } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";

function DiscordIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 0 0-.031-.03ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

function LoginButton() {
  const search = useSearchParams();
  const callbackUrl = search.get("callbackUrl") ?? "/dashboard";
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function login() {
    setBusy(true);
    setError(null);
    try {
      // Проверяем, что провайдер Discord настроен на сервере, до редиректа.
      const res = await fetch("/api/auth/providers");
      if (!res.ok) throw new Error("config");
      const providers = await res.json();
      if (!providers?.discord) throw new Error("config");
      await signIn("discord", { callbackUrl });
    } catch {
      setBusy(false);
      setError(
        "Вход временно недоступен — идёт настройка Discord-приложения. Попробуй через пару минут."
      );
    }
  }

  return (
    <>
      <button type="button" onClick={login} disabled={busy} className="btn-primary w-full disabled:opacity-60">
        <DiscordIcon />
        {busy ? "Открываем Discord…" : "Продолжить через Discord"}
      </button>
      {error ? (
        <p role="alert" className="mt-3 rounded-xl border border-[rgba(240,166,75,0.4)] bg-[color:var(--warn-soft)] px-4 py-3 text-center text-[0.8125rem] leading-5 text-[color:var(--warn)]">
          {error}
        </p>
      ) : null}
    </>
  );
}

export default function LoginPage() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto flex max-w-page flex-col items-center px-6 pt-20">
        <div className="card rise w-full max-w-md p-8">
          <h1 className="text-2xl font-semibold tracking-tight">Вход в RMRP Tracker</h1>
          <p className="mt-2 text-sm leading-6 text-muted">
            Мы получим только твой никнейм и аватар Discord. Никаких паролей и лишних прав.
          </p>
          <div className="mt-7">
            <Suspense
              fallback={
                <button type="button" className="btn-primary w-full" disabled>
                  Загружаем…
                </button>
              }
            >
              <LoginButton />
            </Suspense>
          </div>
          <p className="mt-5 text-center text-xs leading-5 text-faint">
            Продолжая, ты соглашаешься с тем, что сервис отслеживает публичные темы форума
            forum.rmrp.ru.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
