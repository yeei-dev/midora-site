import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { DashboardNav } from "@/components/dashboard-nav";
import { requireUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { listTrackedIds } from "@/lib/db/tracked";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const tracked = await listTrackedIds(user.id);
  if (!user.onboarded || tracked.length === 0) redirect("/onboarding");

  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-page px-4 py-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[13rem_1fr]">
          <aside className="lg:sticky lg:top-20 lg:self-start">
            <DashboardNav />
          </aside>
          <section className="min-w-0">{children}</section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
