import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BellRing, Bot, Gamepad2, Radar } from "lucide-react";
import { PromoBlock } from "@/components/promo-block";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { countUsers } from "@/lib/db/stats";

const STEPS = [
  {
    n: "01",
    title: "Войди через Discord",
    text: "Один клик — никаких паролей. Discord-аккаунт и есть твой аккаунт.",
  },
  {
    n: "02",
    title: "Выбери сервер и введи Static ID",
    text: "Рублёвка, Арбат, Таганский — любой из 7 серверов. ID вида 40-553, можно несколько.",
  },
  {
    n: "03",
    title: "Получай уведомления",
    text: "Новая жалоба на тебя или вердикт админа — сразу в Discord и на сайт.",
  },
];

export default async function Home() {
  const botInvite = process.env.NEXT_PUBLIC_BOT_INVITE_URL ?? "";
  const usersTotal = await countUsers();

  return (
    <>
      <SiteNav />

      <main className="mx-auto max-w-page px-6">
        {/* Герой */}
        <section className="rise grid items-center gap-10 pt-16 sm:pt-24 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="chip">
              <Radar size={12} aria-hidden /> Фан-инструмент · forum.rmrp.ru
            </span>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-[-0.02em] sm:text-6xl">
              Жалобы форума RMRP — <span className="text-accent">как на ладони</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              Следим за разделами жалоб всех 7 серверов и ищем в них твой Static ID. Как только на
              тебя пожалуются или вынесут вердикт — моментально присылаем уведомление в Discord и
              на сайт.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/login" className="btn-primary">
                Начать следить за ID
                <ArrowRight size={15} aria-hidden />
              </Link>
              <a
                href={botInvite || "#"}
                target={botInvite ? "_blank" : undefined}
                rel="noreferrer"
                className="btn-ghost"
              >
                <Bot size={15} aria-hidden />
                Подключить бота
              </a>
            </div>

            <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-3">
              {[
                ["7", "серверов под наблюдением"],
                ["42", "раздела жалоб"],
                ["5 мин", "проверка форума"],
              ].map(([value, label]) => (
                <div key={label} className="card rise p-4">
                  <dt className="text-xs text-faint">{label}</dt>
                  <dd className="mt-1 text-2xl font-semibold text-accent">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(closest-side,rgba(46,230,168,0.22),transparent)] blur-xl"
            />
            <Image
              src="https://non-rp.com/_next/image?url=%2Frp%2Frmrp%2Fhero.webp&w=1920&q=60"
              alt="Криминальная Москва — RMRP"
              width={1600}
              height={833}
              priority
              className="relative rounded-2xl border border-line shadow-[var(--shadow)]"
            />
            {usersTotal !== null ? (
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-line bg-[color:var(--bg)]/85 px-4 py-2 text-[0.8125rem] font-medium backdrop-blur-md shadow-[var(--shadow)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Количество пользователей:{" "}
                <span className="font-semibold text-accent">{usersTotal.toLocaleString("ru-RU")}</span>
              </div>
            ) : null}
          </div>
        </section>

        {/* Промокод */}
        <PromoBlock />

        {/* Как это работает */}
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

        {/* Финальный призыв */}
        <section className="mt-24 overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow)]">
          <div className="flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="flex items-center gap-2.5 text-2xl font-semibold tracking-tight">
                <BellRing size={22} className="text-accent" aria-hidden />
                Больше никаких «ой, а меня забанили»
              </h2>
              <p className="mt-3 max-w-lg text-[0.9375rem] leading-7 text-muted">
                Жалоба прилетела — узнал сразу, успел подготовиться и ответить в теме до вердикта.
              </p>
            </div>
            <Link href="/login" className="btn-primary shrink-0">
              <Gamepad2 size={16} aria-hidden />
              Начать бесплатно
            </Link>
          </div>
        </section>

        <p className="mt-14 max-w-2xl text-sm leading-6 text-faint">
          RMRP Tracker — неофициальный фан-проект. Мы не связаны с администрацией RMRP и не влияем
          на рассмотрение жалоб — только помогаем узнавать о них быстрее. Данные берутся с
          публичных страниц форума forum.rmrp.ru.
        </p>
      </main>

      <SiteFooter />
    </>
  );
}
