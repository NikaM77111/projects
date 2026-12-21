import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { LegalPage } from "@/components/LegalPage";
import { PrivacyDe, PrivacyEn } from "@/content/legal/privacy";
import { alternates } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).meta.privacyTitle, alternates: alternates(locale, "privacy") };
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <LegalPage title={t.meta.privacyTitle} t={t} locale={locale}>
      {locale === "de" ? <PrivacyDe /> : <PrivacyEn />}
    </LegalPage>
  );
}
