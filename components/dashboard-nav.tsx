"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, FileWarning, LayoutDashboard, Settings } from "lucide-react";

const ITEMS = [
  { href: "/dashboard", label: "Обзор", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/complaints", label: "Жалобы", icon: FileWarning, exact: false },
  { href: "/dashboard/notifications", label: "Уведомления", icon: Bell, exact: false },
  { href: "/dashboard/settings", label: "Настройки", icon: Settings, exact: false },
];

export function DashboardNav() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-1.5 overflow-x-auto lg:flex-col">
      {ITEMS.map((item) => {
        const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`nav-item shrink-0 ${active ? "nav-item-active" : ""}`}
          >
            <item.icon size={17} aria-hidden />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
