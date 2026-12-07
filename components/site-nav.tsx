import Link from "next/link";
import { auth } from "@/lib/auth";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";

export async function SiteNav() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[color:var(--bg)]/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-page items-center justify-between gap-3 px-4 py-3.5 sm:gap-6 sm:px-6">
        <Link href="/" className="flex shrink-0 items-baseline gap-2 text-[0.9375rem] font-semibold tracking-tight">
          RMRP Tracker
          <span className="hidden text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-faint sm:inline">
            by Midora
          </span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          {session?.user ? (
            <UserMenu name={session.user.name} image={session.user.image} />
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
