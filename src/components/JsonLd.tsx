import { restaurant } from "@/content/restaurant";
import { href, type Locale } from "@/i18n/config";
import { schemaOpeningHours } from "@/lib/hours";
import { siteUrl } from "@/lib/site";

/** schema.org Restaurant – only facts from src/content/restaurant.ts, no ratings/reviews. */
export function JsonLd({ locale, nonce }: { locale: Locale; nonce?: string }) {
  const base = siteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${base}/#restaurant`,
    name: restaurant.name,
    alternateName: restaurant.nameKa,
    url: `${base}${href(locale, "home")}`,
    servesCuisine: locale === "de" ? "Georgisch" : "Georgian",
    telephone: restaurant.phone.href,
    email: restaurant.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: restaurant.address.street,
      postalCode: restaurant.address.postalCode,
      addressLocality: restaurant.address.city,
      addressRegion: "Berlin",
      addressCountry: restaurant.address.country,
    },
    openingHoursSpecification: schemaOpeningHours(),
    hasMenu: `${base}${href(locale, "menu")}`,
    acceptsReservations: true,
  };
  // JSON.stringify + escaping "<" prevents breaking out of the script element
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: json }} />;
}
