# RMRP Tracker — сайт

Отслеживание жалоб на Static ID игроков RMRP с форума https://forum.rmrp.ru.

## Что умеет

- Вход через Discord (NextAuth v5, JWT-сессии).
- Онбординг: выбор сервера (№1–№7) + привязка Static ID (несколько на аккаунт).
- Дашборд: жалобы по твоим ID, статусы (новая / на рассмотрении / рассмотрена), текст вердиктов.
- Лента уведомлений на сайте (DM-уведомления присылает [бот](../midora-rmrp-bot)).
- Тёмная и светлая тема.

## Стек

Next.js 15 (App Router) · Tailwind · Auth.js v5 · Postgres (@neondatabase/serverless; в локальной разработке без `DATABASE_URL` — встроенный PGlite).

## Запуск локально

```bash
npm install
cp .env.example .env.local   # AUTH_* можно оставить пустыми для просмотра страниц
npm run dev                  # http://localhost:7100
```

## Деплой (Vercel)

Репозиторий подключён к Vercel (`midora-site.vercel.app`). Необходимые переменные окружения — в `.env.example`:

- `AUTH_DISCORD_ID`, `AUTH_DISCORD_SECRET` — OAuth2 приложения Discord
- `AUTH_SECRET` — `openssl rand -base64 32`
- `AUTH_URL` — публичный URL сайта
- `DATABASE_URL` — Postgres (Neon / Vercel Postgres)

Схема БД создаётся автоматически при первом обращении (`lib/db/index.ts`).

## Связанные репозитории

- Бот мониторинга форума и DM-уведомлений: **midora-rmrp-bot**
