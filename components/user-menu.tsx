"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { ChevronDown, LayoutDashboard, LogOut, Shield } from "lucide-react";

export function UserMenu({
  name,
  image,
  showAdmin = false,
}: {
  name?: string | null;
  image?: string | null;
  showAdmin?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-line-strong py-1.5 pl-1.5 pr-3 transition-colors hover:border-accent"
        aria-expanded={open}
      >
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" className="h-6 w-6 rounded-full" />
        ) : (
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-soft text-[0.6875rem] font-semibold text-accent">
            {(name ?? "?").slice(0, 1).toUpperCase()}
          </span>
        )}
        <span className="hidden max-w-32 truncate text-[0.8125rem] font-medium sm:inline">{name}</span>
        <ChevronDown size={14} className="text-faint" aria-hidden />
      </button>

      {open && (
        <div className="card absolute right-0 top-11 z-50 w-52 overflow-hidden p-1.5">
          <Link
            href="/dashboard"
            onClick={() => setOpen(false)}
            className="nav-item w-full"
          >
            <LayoutDashboard size={16} aria-hidden /> Дашборд
          </Link>
          {showAdmin ? (
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="nav-item w-full text-accent"
            >
              <Shield size={16} aria-hidden /> Админ-панель
            </Link>
          ) : null}
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="nav-item w-full cursor-pointer text-bad hover:!text-bad"
          >
            <LogOut size={16} aria-hidden /> Выйти
          </button>
        </div>
      )}
    </div>
  );
}
