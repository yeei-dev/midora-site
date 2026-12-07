import Link from "next/link";
import { ArrowRight, Bell, BellRing, FileWarning, Gavel, Radar, ShieldCheck } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { SERVERS } from "@/lib/servers";

const FEATURES = [
  {
    icon: Radar,
    title: "Следим за форумом",
    text: "Каждые несколько минут проверяем разделы жалоб всех 7 серверов RMRP и ищем твой Static ID в новых темах.",
  },
  {
    icon: BellRing,
    title: "Мгновенные уведомления",
    text: "Узнаешь о жалобе сразу — пуш в Discord от бота и уведомление на сайте. Больше никаких «ой, а меня забанили».",
  },
  {
    icon: Gavel,
    title: "Вердикты администрации",
    text: "Как только админ выносит решение, присылаем текст вердикта и ссылку на жалобу. История хранится в одном месте.",
  },
];

const STEPS = [
  { n: "01", title: "Войди через Discord", text: "Один клик — никаких паролей и регистраций." },
  { n: "02", title: "Выбери сервер и введи Static ID", text: "Например, Рублёвка и 40-553. ID можно добавить несколько." },
  { n: "03", title: "Получай уведомления", text: "О новых жалобах, статусе рассмотрения и вердиктах — в Discord и на сайте." },
];

export default function Home() {
  return (
    <>
      <SiteNav />

      <main className="mx-auto max-w-page px-6">
        <section className="rise pt-16 sm:pt-24">
          <span className="chip">
            <ShieldCheck size={12} aria-hidden /> 7 серверов · форум forum.rmrp.ru
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Узнавай о жалобах на&nbsp;свой Static ID первым
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            RMRP Tracker следит за разделами жалоб форума RMRP и сообщает тебе, как только на тебя
            пожалуются — и как только админы вынесут вердикт.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/login" className="btn-primary">
              Начать бесплатно
              <ArrowRight size={15} aria-hidden />
            </Link>
            <a href="#how" className="btn-ghost">
              Как это работает
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {SERVERS.map((s) => (
              <span key={s.id} className="chip !normal-case !tracking-normal">
                №{s.number} {s.short}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-20 grid gap-4 sm:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="card rise p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <f.icon size={20} aria-hidden />
              </span>
              <h2 className="mt-4 text-base font-semibold tracking-tight">{f.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{f.text}</p>
            </div>
          ))}
        </section>

        <section id="how" className="mt-24">
          <h2 className="label">Как это работает</h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="card rise p-6">
                <span className="text-sm font-semibold text-accent">{s.n}</span>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow)]">
          <div className="flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="flex items-center gap-2.5 text-2xl font-semibold tracking-tight">
                <Bell size={22} className="text-accent" aria-hidden />
                Не пропусти ни одной жалобы
              </h2>
              <p className="mt-3 max-w-lg text-[0.9375rem] leading-7 text-muted">
                Один Discord-аккаунт — несколько серверов и Static ID. Все жалобы и вердикты собраны
                в личном кабинете.
              </p>
            </div>
            <Link href="/login" className="btn-primary shrink-0">
              Войти через Discord
              <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </section>

        <section className="mt-16 flex items-start gap-3 rounded-xl border border-line bg-surface p-4 text-sm leading-6 text-muted">
          <FileWarning size={18} className="mt-0.5 shrink-0 text-warn" aria-hidden />
          <p>
            RMRP Tracker — неофициальный фан-проект. Мы не связаны с администрацией RMRP и не
            влияем на рассмотрение жалоб — только помогаем узнавать о них быстрее.
          </p>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
