import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { LegalPage } from "@/components/LegalPage";
import { ImprintDe, ImprintEn } from "@/content/legal/imprint";
import { alternates } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/imprint">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).meta.imprintTitle, alternates: alternates(locale, "imprint") };
}

export default async function ImprintPage({ params }: PageProps<"/[locale]/imprint">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <LegalPage title={t.meta.imprintTitle} t={t} locale={locale}>
      {locale === "de" ? <ImprintDe /> : <ImprintEn />}
    </LegalPage>
  );
}
