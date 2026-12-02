import type { Metadata } from "next";
import localFont from "next/font/local";
import { AuthProvider } from "@/hooks/useAuth";
import { LanguageProvider } from "@/hooks/useLanguage";
import { ToastProvider } from "@/components/ui/toast";
import "./globals.css";

const montserrat = localFont({
  src: "../fonts/montserrat-normal.woff2",
  weight: "300 800",
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Recova H2S Preview",
  description:
    "Preview workspace for the Recova anticipatory health challenge build.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
    googleBot: {
      index: false,
      follow: false,
      noarchive: true,
      nosnippet: true,
      noimageindex: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={montserrat.variable}
    >
      <body className="min-h-full bg-slate-50 text-slate-900">
        <LanguageProvider>
          <ToastProvider>
            <AuthProvider>{children}</AuthProvider>
          </ToastProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
