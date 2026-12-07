"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

// Плавающая плашка /promo midora — на всех страницах, ведёт на блок промокода.
export function FloatingPromo() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(true); // не мигаем до монтирования

  useEffect(() => {
    try {
      setHidden(sessionStorage.getItem("promo-chip-hidden") === "1");
    } catch {
      setHidden(false);
    }
  }, []);

  // Внутри личного кабинета плашка не нужна
  if (hidden || pathname?.startsWith("/dashboard") || pathname?.startsWith("/onboarding")) {
    return null;
  }

  function close() {
    setHidden(true);
    try {
      sessionStorage.setItem("promo-chip-hidden", "1");
    } catch {
      /* noop */
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-1 rounded-full border border-[rgba(0,199,127,0.4)] bg-[color:var(--surface)] py-2 pl-4 pr-2 shadow-[var(--glow),var(--shadow)]">
      <a
        href="/#promo"
        className="font-mono text-[0.8125rem] font-semibold tracking-tight text-accent transition-colors hover:text-[color:var(--accent-strong)]"
      >
        /promo midora
        <span className="ml-2 font-sans font-medium text-muted">+60 000 к старту</span>
      </a>
      <button
        type="button"
        onClick={close}
        aria-label="Скрыть подсказку о промокоде"
        className="flex h-6 w-6 items-center justify-center rounded-full text-faint transition-colors hover:bg-[color:var(--accent-soft)] hover:text-accent"
      >
        <X size={13} aria-hidden />
      </button>
    </div>
  );
}
