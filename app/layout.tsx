import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import { FloatingPromo } from "@/components/floating-promo";
import "./globals.css";

const jost = Jost({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-sans",
});

export const viewport: Viewport = {
  themeColor: "#0b1d26",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.midora.uk"),
  icons: {
    icon: "https://cdn.discordapp.com/avatars/1579468989728301187/87541c065dfbdeca1caa3cc1c8041caf.png",
  },
  title: {
    default: "RMRP Tracker — жалобы на твой Static ID под контролем",
    template: "%s — RMRP Tracker",
  },
  description:
    "Фан-инструмент для игроков RMRP: следим за разделами жалоб форума forum.rmrp.ru по твоему Static ID и присылаем уведомления в Discord и на сайт — новые жалобы, статусы, вердикты.",
  keywords: ["RMRP", "RMRP Tracker", "жалобы RMRP", "static id", "gta 5 rp", "форум rmrp", "major rp"],
  openGraph: {
    title: "RMRP Tracker",
    description: "Жалобы форума RMRP по твоему Static ID — уведомления в Discord и на сайте.",
    siteName: "RMRP Tracker",
    locale: "ru_RU",
    type: "website",
  },
};

// Тёмная тема по умолчанию (палитра проекта), светлая — по выбору пользователя.
const themeInit = `try{var t=localStorage.getItem("theme");if(t==="light"){document.documentElement.classList.add("light")}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={jost.variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        {children}
        <FloatingPromo />
      </body>
    </html>
  );
}
