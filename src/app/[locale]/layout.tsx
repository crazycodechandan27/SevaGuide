import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import "../globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SplashScreen } from "@/components/ui/SplashScreen";
import { AuthProvider } from "@/components/auth/AuthContext";
import { AuthGateModal } from "@/components/auth/AuthGateModal";
import { FloatingAccountBadge } from "@/components/auth/FloatingAccountBadge";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const isKannada = locale === "kn";

  return {
    title: {
      template: isKannada ? "%s | ಸೇವಾಗೈಡ್" : "%s | SevaGuide",
      default: isKannada
        ? "ಸೇವಾಗೈಡ್ — ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ಸೇವೆಗಳ ಮಾರ್ಗದರ್ಶಿ"
        : "SevaGuide — Karnataka Government Services Guide",
    },
    description: isKannada
      ? "ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಯೋಜನೆಗಳು, ಅರ್ಹತೆ, ಅಗತ್ಯ ದಾಖಲೆಗಳು ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಅಧಿಕೃತ ವಿಧಾನವನ್ನು ತಿಳಿಸುವ ನಾಗರಿಕ ಮಾಹಿತಿ ಮಾರ್ಗದರ್ಶಿ."
      : "SevaGuide helps citizens of Karnataka understand government services — eligibility, required documents, and how to apply through official portals. Independent guidance platform.",
    keywords: [
      "Karnataka",
      "government services",
      "ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ಸೇವೆಗಳು",
      "India",
      "citizen services",
      "AJSK",
      "Nadakacheri",
      "ನಾಡಕಚೇರಿ",
      "ಸೇವಾ ಸಿಂಧು",
    ],
    authors: [{ name: "SevaGuide" }],
    openGraph: {
      type: "website",
      locale: isKannada ? "kn_IN" : "en_IN",
      siteName: "SevaGuide",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  // Validate locale
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Providing all messages to the client side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('sevaguide-theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (saved === 'dark' || (!saved && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  }
                  if (localStorage.getItem('sevaguide-large-text') === '1') {
                    document.documentElement.classList.add('large-text');
                  }
                  var authMode = localStorage.getItem('sevaguide-auth-mode');
                  var lastActive = Number(localStorage.getItem('sevaguide-last-active') || '0');
                  var maxIdleMs = 18 * 24 * 60 * 60 * 1000;
                  if (!authMode || !lastActive || (Date.now() - lastActive > maxIdleMs)) {
                    document.documentElement.classList.add('auth-locked');
                  } else {
                    document.documentElement.classList.remove('auth-locked');
                  }
                  if (!sessionStorage.getItem('sevaguide-splash-seen') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                    document.documentElement.classList.add('splash-pending');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white dark:bg-[#070f1e] text-slate-900 dark:text-slate-100">
        <NextIntlClientProvider messages={messages}>
          <SplashScreen />
          <AuthProvider>
            <CustomCursor />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <AuthGateModal />
            <FloatingAccountBadge />
          </AuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
