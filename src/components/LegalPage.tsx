import type { Dictionary } from "@/i18n/de";

export function LegalPage({ title, t, children, locale }: { title: string; t: Dictionary; children: React.ReactNode; locale: string }) {
  return (
    <article className="wrap py-10 md:py-16">
      <h1 className="text-display">{title}</h1>
      <p role="note" className="mt-6 max-w-[68ch] border-l-2 border-brass bg-paper-2 px-4 py-3 text-sm">
        {t.legal.reviewNotice}
      </p>
      {locale !== "de" && t.legal.translationNotice && (
        <p role="note" className="mt-3 max-w-[68ch] px-4 text-sm text-ink-soft">{t.legal.translationNotice}</p>
      )}
      <div className="prose-legal mt-8">{children}</div>
    </article>
  );
}
