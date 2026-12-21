import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Newsreader, Noto_Serif_Georgian } from "next/font/google";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import "../globals.css";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QuickBar } from "@/components/QuickBar";
import { PrivacySettings } from "@/components/PrivacySettings";
import { JsonLd } from "@/components/JsonLd";
import { siteUrl } from "@/lib/site";

// Only the "latin" subset: it covers German (ä ö ü ß) and English. No italic cut is used.
// Fewer preloaded files keep the hero image from competing for bandwidth on slow connections.
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  axes: ["opsz"],
});
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });
const notoKa = Noto_Serif_Georgian({
  subsets: ["georgian"],
  weight: ["400"],
  variable: "--font-noto-ka",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#f3ede2",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: t.meta.siteTitle, template: `%s · Golden Fleece Friedrichshain` },
    description: t.meta.siteDescription,
    applicationName: "Golden Fleece Friedrichshain",
    formatDetection: { telephone: false, address: false, email: false },
    openGraph: {
      type: "website",
      siteName: "Golden Fleece Friedrichshain",
      locale: locale === "de" ? "de_DE" : "en_GB",
      alternateLocale: locale === "de" ? ["en_GB"] : ["de_DE"],
      images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "Golden Fleece Friedrichshain" }],
    },
    twitter: { card: "summary_large_image" },
    icons: { icon: "/icon.svg" },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const t = getDictionary(locale as Locale);

  return (
    <html lang={locale} className={`${newsreader.variable} ${hanken.variable} ${notoKa.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
        >
          {t.a11y.skip}
        </a>
        <SiteHeader locale={locale as Locale} t={t} />
        <main id="main" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter locale={locale as Locale} t={t} />
        <QuickBar locale={locale as Locale} t={t} />
        <PrivacySettings t={t.consent} />
        <JsonLd locale={locale as Locale} nonce={nonce} />
      </body>
    </html>
  );
}
