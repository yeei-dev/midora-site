import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { OnboardingForm } from "@/components/onboarding-form";
import { requireUser } from "@/lib/session";
import { listTrackedIds } from "@/lib/db/tracked";
import { redirect } from "next/navigation";

export default async function OnboardingPage() {
  const user = await requireUser();
  const tracked = await listTrackedIds(user.id);
  if (user.onboarded && tracked.length > 0) redirect("/dashboard");

  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-3xl px-6 pt-14">
        <span className="chip">Настройка</span>
        <h1 className="mt-5 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
          Привет{user.global_name ? `, ${user.global_name}` : ""}. Осталось два шага
        </h1>
        <p className="mt-3 max-w-xl text-[0.9375rem] leading-7 text-muted">
          Выбери сервер, на котором играешь, и укажи свой Static ID — мы начнём следить за жалобами
          и вердиктами по нему.
        </p>
        <OnboardingForm />
      </main>
      <SiteFooter />
    </>
  );
}
