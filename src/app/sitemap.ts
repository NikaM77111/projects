import type { MetadataRoute } from "next";
import { href, locales, routes, type RouteKey } from "@/i18n/config";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const keys = Object.keys(routes) as RouteKey[];
  return keys.flatMap((key) =>
    locales.map((locale) => ({
      url: `${base}${href(locale, key)}`,
      changeFrequency: key === "menu" ? "monthly" : "yearly",
      priority: key === "home" ? 1 : key === "menu" || key === "reservation" ? 0.8 : 0.4,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${base}${href(l, key)}`])) },
    })),
  );
}
