/**
 * Central restaurant facts. Every value that has not been confirmed by the
 * operator carries `verified: false` and is listed in docs/OPEN-ITEMS.md.
 * Change data here – all pages, structured data and the footer read from it.
 */

export type DayKey = "mo" | "tu" | "we" | "th" | "fr" | "sa" | "su";

export interface OpeningSlot {
  days: DayKey[];
  opens: string; // "HH:MM", Europe/Berlin
  closes: string;
}

export const restaurant = {
  name: "Golden Fleece Friedrichshain",
  shortName: "Golden Fleece",
  /** Georgian for "Golden Fleece" (ოქროს საწმისი, oqros sats’misi) */
  nameKa: "ოქროს საწმისი",
  cuisine: "Georgian",
  address: {
    street: "Mainzer Straße 20",
    corner: "Ecke Scharnweberstraße",
    postalCode: "10247",
    city: "Berlin",
    district: "Friedrichshain",
    country: "DE",
  },
  /** Map centre used on the previous official website (Google static map), retrieved 2026-12-21 */
  geo: { lat: 52.5134904, lon: 13.4626687 },
  phone: { display: "+49 176 55439621", href: "+4917655439621" },
  email: "goldenfleece.berlin@gmail.com",
  hours: [
    { days: ["mo", "tu", "we", "th", "fr"], opens: "17:00", closes: "22:00" },
    { days: ["sa", "su"], opens: "12:00", closes: "22:00" },
  ] satisfies OpeningSlot[],
  /** Offers named on the previous website */
  offers: ["terrace", "privateEvents", "takeaway", "weddings"] as const,
  /** Payment methods listed on the previous official website */
  payment: ["cash", "contactless", "mastercard", "visa", "debit", "applepay", "maestro", "girocard"] as const,
  /**
   * Official online booking: DISH Reservation widget linked from the previous website
   * (acceptsReservations in its schema.org data). Opened as a plain link, never embedded.
   */
  reservationUrl: "https://reservation.dish.co/widget/hydra-23559f1d-58fd-4292-abeb-5797b8d23bbc" as string | null,
  /** Operator / legal entity per the previous Impressum – legal form still to be confirmed */
  operator: { name: "Sopiko Morchiashvili" },
  /**
   * "source" = matches the previous official website on 2026-12-21.
   * Every item still needs explicit operator confirmation before launch (docs/OPEN-ITEMS.md).
   */
  verification: {
    address: "source",
    phone: "source",
    email: "source",
    hours: "source",
    offers: "source",
    geo: "source",
    operator: "source",
  },
} as const;

export const dayOrder: DayKey[] = ["mo", "tu", "we", "th", "fr", "sa", "su"];
