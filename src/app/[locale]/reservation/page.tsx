import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { href, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { restaurant } from "@/content/restaurant";
import { HoursList, OpenStatus } from "@/components/Hours";
import { alternates } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/reservation">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: t.meta.reservationTitle, description: t.meta.reservationDescription, alternates: alternates(locale, "reservation") };
}

export default async function ReservationPage({ params }: PageProps<"/[locale]/reservation">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const r = t.reservation;
  const mailto = `mailto:${restaurant.email}?subject=${encodeURIComponent(r.emailSubject)}&body=${encodeURIComponent(r.emailBody)}`;

  return (
    <div className="wrap py-10 md:py-16">
      <header className="max-w-3xl">
        <p className="kicker">{r.kicker}</p>
        <h1 className="mt-4 text-display">{r.title}</h1>
        <p className="mt-5 max-w-[52ch] text-lg text-ink-soft">{r.intro}</p>
        <OpenStatus t={t} className="mt-5 font-medium" />
      </header>

      <div className="mt-12 grid gap-0 border-t border-ink md:grid-cols-2">
        {restaurant.reservationUrl && (
          <section aria-labelledby="online-h" className="border-b border-line py-8 md:border-r md:pr-10">
            <h2 id="online-h" className="text-[1.75rem]">{r.onlineTitle}</h2>
            <p className="mt-3 max-w-[48ch] text-ink-soft">{r.onlineText}</p>
            <a
              href={restaurant.reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="btn btn-primary mt-6 w-full sm:w-auto"
            >
              {r.onlineCta}<span className="sr-only"> ({t.map.external})</span><span aria-hidden="true">↗</span>
            </a>
          </section>
        )}
        <section aria-labelledby="phone-h" className="border-b border-line py-8 md:pl-10">
          <h2 id="phone-h" className="text-[1.75rem]">{r.phoneLabel}</h2>
          <p className="mt-3 max-w-[48ch] text-ink-soft">{r.phoneHint}</p>
          <a href={`tel:${restaurant.phone.href}`} className="mt-5 inline-block max-w-full py-1 font-serif text-[1.9rem] tabular-nums no-underline [overflow-wrap:anywhere] hover:underline">
            {restaurant.phone.display}
          </a>
          <HoursList t={t} className="mt-4 text-[0.95rem]" />
        </section>
        <section aria-labelledby="mail-h" className="border-b border-line py-8 md:border-r md:pr-10">
          <h2 id="mail-h" className="text-[1.75rem]">{r.emailLabel}</h2>
          <p className="mt-3 max-w-[48ch] text-ink-soft">{r.emailHint}</p>
          <a href={mailto} className="mt-4 inline-block max-w-full py-2.5 font-semibold underline decoration-brass underline-offset-[0.35em] break-all">{restaurant.email}</a>
        </section>
        <section aria-labelledby="groups-h" className="border-b border-line py-8 md:pl-10">
          <h2 id="groups-h" className="text-[1.75rem]">{r.groupsTitle}</h2>
          <p className="mt-3 max-w-[48ch] text-ink-soft">{r.groupsText}</p>
          <Link href={href(locale, "contact")} className="link-arrow mt-4">{t.contact.title} <span aria-hidden="true">→</span></Link>
        </section>
      </div>
    </div>
  );
}
