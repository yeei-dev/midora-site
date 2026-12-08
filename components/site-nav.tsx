import Link from "next/link";
import { auth } from "@/lib/auth";
import { isOwnerUser } from "@/lib/admin";
import { isModerator } from "@/lib/db/stats";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";

export async function SiteNav() {
  const session = await auth();

  let showAdmin = false;
  if (session?.user) {
    showAdmin =
      isOwnerUser(session.user) ||
      (session.user.id ? await isModerator(session.user.id).catch(() => false) : false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[color:var(--bg)]/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-page items-center justify-between gap-3 px-4 py-3.5 sm:gap-6 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 text-[0.9375rem] font-semibold tracking-tight">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://cdn.discordapp.com/avatars/1579468989728301187/87541c065dfbdeca1caa3cc1c8041caf.png"
            alt=""
            width={30}
            height={30}
            className="rounded-full ring-1 ring-line"
          />
          <span className="flex items-baseline gap-2">
            RMRP Tracker
            <span className="hidden text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-faint sm:inline">
              by Midora
            </span>
          </span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          <Link href="/#promo" className="nav-item !py-2 text-[0.8125rem]">
            Промокод
          </Link>
          <Link href="/#how" className="nav-item !py-2 text-[0.8125rem]">
            Как это работает
          </Link>
          <a
            href="https://forum.rmrp.ru"
            target="_blank"
            rel="noreferrer"
            className="nav-item !py-2 text-[0.8125rem]"
          >
            Форум RMRP
          </a>
          {session?.user ? (
            <Link href="/dashboard" className="nav-item !py-2 text-[0.8125rem]">
              Кабинет
            </Link>
          ) : null}
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          {session?.user ? (
            <UserMenu name={session.user.name} image={session.user.image} showAdmin={showAdmin} />
          ) : (
            <Link href="/login" className="btn-primary !px-4 !py-2 text-[0.8125rem]">
              Войти через Discord
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
