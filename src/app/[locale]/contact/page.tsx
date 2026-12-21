import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { href, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { restaurant } from "@/content/restaurant";
import { ContactForm } from "@/components/ContactForm";
import { HoursList } from "@/components/Hours";
import { LocationMap } from "@/components/LocationMap";
import { alternates } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: t.meta.contactTitle, description: t.meta.contactDescription, alternates: alternates(locale, "contact") };
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const a = restaurant.address;

  return (
    <div className="wrap py-10 md:py-16">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="kicker">{t.contact.kicker}</p>
          <h1 className="mt-4 text-display">{t.contact.title}</h1>
          <p className="mb-10 mt-5 max-w-[52ch] text-lg text-ink-soft">{t.contact.intro}</p>
          <ContactForm t={t.contact.form} locale={locale} privacyHref={href(locale, "privacy")} />
        </div>
        <aside className="md:col-span-4 md:col-start-9 md:pt-24">
          <h2 className="kicker">{t.contact.directTitle}</h2>
          <p className="mt-3 flex flex-col">
            <a href={`tel:${restaurant.phone.href}`} className="inline-flex min-h-11 items-center font-serif text-2xl tabular-nums">{restaurant.phone.display}</a>
            <a href={`mailto:${restaurant.email}`} className="inline-block max-w-full py-2.5 break-all">{restaurant.email}</a>
          </p>
          <h2 className="kicker mt-8">{t.home.addressTitle}</h2>
          <address className="mt-3 not-italic">{a.street}<br />{a.corner}<br />{a.postalCode} {a.city}</address>
          <h2 className="kicker mt-8">{t.home.hoursTitle}</h2>
          <HoursList t={t} className="mt-3" />
        </aside>
      </div>

      <section id="location" aria-labelledby="loc-h" className="mt-16 border-t border-line pt-10 md:mt-24">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 id="loc-h" className="text-title">{t.contact.locationTitle}</h2>
            <p className="mt-4 text-ink-soft">{t.contact.locationText}</p>
          </div>
          <div className="md:col-span-8">
            <LocationMap t={t.map} />
          </div>
        </div>
      </section>
    </div>
  );
}
