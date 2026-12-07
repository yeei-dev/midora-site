import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-sans",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7fafd" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0f1c" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://midora-site.vercel.app"),
  title: {
    default: "RMRP Tracker — отслеживание жалоб",
    template: "%s — RMRP Tracker",
  },
  description:
    "Отслеживай жалобы на свой Static ID на форуме RMRP. Уведомления на сайте и в Discord: новые жалобы, вердикты администрации, история.",
  keywords: ["RMRP", "RMRP Tracker", "жалобы RMRP", "static id", "major rp", "форум rmrp"],
  openGraph: {
    title: "RMRP Tracker",
    description: "Узнавай о жалобах на свой Static ID первым — на сайте и в Discord.",
    siteName: "RMRP Tracker",
    locale: "ru_RU",
    type: "website",
  },
};

const themeInit = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={inter.variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        {children}
      </body>
    </html>
  );
}
