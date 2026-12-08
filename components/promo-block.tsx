"use client";

import { useState } from "react";
import { Check, Copy, Gift } from "lucide-react";

const PROMO_CODE = "MIDORA";

export function PromoBlock() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* буфер недоступен */
    }
  }

  return (
    <section
      id="promo"
      className="rise mt-20 scroll-mt-24 overflow-hidden rounded-2xl border border-[rgba(0,199,127,0.35)] bg-[color:var(--surface)] shadow-[var(--shadow)]"
    >
      <div className="flex flex-col gap-6 p-8 sm:p-10">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
            <Gift size={18} aria-hidden />
          </span>
          <span className="label">Промокод</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="text-3xl font-semibold tracking-[0.06em] text-accent sm:text-5xl">MIDORA</span>
          <button
            type="button"
            onClick={copy}
            className="btn-ghost !px-4 !py-2 text-[0.8125rem]"
            aria-label="Скопировать промокод"
          >
            {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
            {copied ? "Скопировано" : "Скопировать"}
          </button>
        </div>

        <p className="max-w-2xl text-[0.9375rem] leading-7 text-muted">
          Мой личный промокод: <b className="text-text">MIDORA</b> (даёт{" "}
          <b className="text-text">2 кейса БМВ и 60 000 рублей</b>!) — регистрируйся по ссылке или
          вводи <code className="rounded-md bg-[color:var(--surface-alt)] px-1.5 py-0.5 font-mono text-[0.85em] text-accent">/promo MIDORA</code>{" "}
          в чат игры.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://rmrp.ru/?utm_source=influence&utm_medium=promocode&utm_campaign=midora"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Зарегистрироваться с промокодом
          </a>
          <span className="text-xs text-faint">Регистрация бесплатная, бонус начисляется после ввода кода</span>
        </div>
      </div>
    </section>
  );
}
