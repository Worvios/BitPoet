import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { ThemeProvider } from "next-themes";
import { getMessages } from "next-intl/server";
import "../globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Script from "next/script";
import MobileCtaBar from "@/components/MobileCtaBar";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Bitpoet",
    template: "%s | Bitpoet",
  },
  description: "Modern software for growing businesses",
  openGraph: {
    title: "Bitpoet",
    description: "Modern software for growing businesses",
    type: "website",
    images: [
      {
        url: "/bitpoet-og-image.png",
        width: 1200,
        height: 630,
        alt: "Bitpoet — Modern software for growing businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bitpoet",
    description: "Modern software for growing businesses",
    images: ["/bitpoet-og-image.png"],
  },
  alternates: {
    languages: {
      en: "/en",
      fr: "/fr",
      de: "/de",
      es: "/es",
      ar: "/ar",
    },
  },
  metadataBase: new URL("https://bitpoet.dev"),
  icons: {
    icon: [
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon/favicon.ico" },
    ],
    apple: "/favicon/apple-touch-icon.png",
    other: [{ rel: "manifest", url: "/favicon/site.webmanifest" }],
  },
};

export function generateStaticParams() {
  return [
    { locale: "en" },
    { locale: "fr" },
    { locale: "de" },
    { locale: "es" },
    { locale: "ar" },
  ];
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: "en" | "fr" | "de" | "es" | "ar" }>;
}>) {
  const { locale } = await params;
  const supported = ["en", "fr", "de", "es", "ar"] as const;
  if (!supported.includes(locale)) notFound();

  const messages = await getMessages();

  const dir = locale === "ar" ? "rtl" : "ltr";
  return (
    <html lang={locale} dir={dir} data-theme="nord" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Script
          id="set-initial-theme"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(() => { try {
              const stored = localStorage.getItem('theme');
              const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
              const isDark = stored ? stored === 'dark' : prefersDark;
              const theme = isDark ? 'abyss' : 'nord';
              const root = document.documentElement;
              root.setAttribute('data-theme', theme);
              root.style.colorScheme = isDark ? 'dark' : 'light';
            } catch (e) {} })();`,
          }}
        />
        <ThemeProvider
          attribute="data-theme"
          value={{ light: "nord", dark: "abyss" }}
          defaultTheme="system"
          enableSystem
          enableColorScheme
          disableTransitionOnChange
        >
          <NextIntlClientProvider locale={locale} messages={messages}>
            <Script
              id="ld-org"
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Organization",
                  name: "Bitpoet",
                  url: "https://bitpoet.dev",
                  description: "Modern software for growing businesses",
                }),
              }}
            />
            <NavBar />
            <main className="container-responsive py-10">{children}</main>
            <Footer />
            <MobileCtaBar />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
