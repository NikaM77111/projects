import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/de";
import { restaurant } from "@/content/restaurant";
import { HoursList } from "./Hours";
import { PrivacySettingsButton } from "./PrivacySettingsButton";
import { Wordmark } from "./Wordmark";

export function SiteFooter({ locale, t }: { locale: Locale; t: Dictionary }) {
  const a = restaurant.address;
  return (
    <footer className="on-dark mt-auto bg-ink text-paper/90">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr_1fr] md:gap-8 md:py-20">
        <div>
          <Wordmark homeHref={href(locale, "home")} tone="paper" />
          <p className="mt-4 max-w-[26ch] text-[0.95rem] text-paper/75">{t.footer.tagline}</p>
        </div>
        <div>
          <h2 className="kicker mb-3 !font-sans">{t.footer.contact}</h2>
          <address className="not-italic leading-relaxed">
            {a.street}
            <br />
            {a.corner}
            <br />
            {a.postalCode} {a.city}
          </address>
          <p className="mt-3 flex flex-col">
            <a href={`tel:${restaurant.phone.href}`} className="inline-flex min-h-11 items-center">{restaurant.phone.display}</a>
            <a href={`mailto:${restaurant.email}`} className="inline-block max-w-full py-2.5 break-all">{restaurant.email}</a>
          </p>
        </div>
        <div>
          <h2 className="kicker mb-3 !font-sans">{t.footer.hours}</h2>
          <HoursList t={t} />
        </div>
        <nav aria-label={t.a11y.footerNav}>
          <h2 className="kicker mb-3 !font-sans">{t.footer.pages}</h2>
          <ul className="flex flex-col">
            {(["menu", "reservation", "contact", "imprint", "privacy"] as const).map((k) => (
              <li key={k}>
                <Link href={href(locale, k)} className="inline-flex min-h-11 min-w-11 items-center no-underline hover:underline">
                  {t.nav[k]}
                </Link>
              </li>
            ))}
            <li>
              <PrivacySettingsButton label={t.nav.privacySettings} />
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-paper/15">
        <p className="wrap pb-[calc(5.5rem+env(safe-area-inset-bottom))] pt-6 text-[0.8rem] text-paper/60 md:pb-6">
          © {new Date().getFullYear()} {restaurant.name}
        </p>
      </div>
    </footer>
  );
}
