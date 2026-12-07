export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-[color:var(--surface)]">
      <div className="mx-auto flex max-w-page flex-col gap-2 px-6 py-8 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {new Date().getFullYear()} RMRP Tracker · by Midora
        </span>
        <span className="text-[0.8125rem]">
          Не является официальным продуктом RMRP · Данные — с публичного форума forum.rmrp.ru
        </span>
      </div>
    </footer>
  );
}
