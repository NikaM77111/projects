export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "de";

export const isLocale = (v: string | undefined): v is Locale => !!v && (locales as readonly string[]).includes(v);

/** Internal page keys -> localized URL slug. Internal folder names equal the key. */
export const routes = {
  home: { de: "", en: "" },
  menu: { de: "speisekarte", en: "menu" },
  reservation: { de: "reservierung", en: "reservations" },
  contact: { de: "kontakt", en: "contact" },
  imprint: { de: "impressum", en: "imprint" },
  privacy: { de: "datenschutz", en: "privacy" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

export function href(locale: Locale, key: RouteKey, hash?: string): string {
  const slug = routes[key][locale];
  return `/${locale}${slug ? `/${slug}` : ""}${hash ? `#${hash}` : ""}`;
}

/** Resolve localized slug -> internal key (used by the proxy for rewrites) */
export function keyForSlug(locale: Locale, slug: string): RouteKey | undefined {
  return (Object.keys(routes) as RouteKey[]).find((k) => routes[k][locale] === slug);
}
