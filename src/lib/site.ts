import { href, locales, type Locale, type RouteKey } from "@/i18n/config";

export function siteUrl(): string {
  const raw = process.env.SITE_URL ?? "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}

export function alternates(locale: Locale, key: RouteKey) {
  return {
    canonical: href(locale, key),
    languages: Object.fromEntries([...locales.map((l) => [l, href(l, key)]), ["x-default", href("de", key)]]),
  };
}
