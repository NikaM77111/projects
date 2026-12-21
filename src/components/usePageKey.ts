"use client";

import { usePathname } from "next/navigation";
import { isLocale, keyForSlug, routes, type Locale, type RouteKey } from "@/i18n/config";

/** Resolves the current URL (localized or internal) to a route key. */
export function usePageKey(): { locale: Locale; key: RouteKey | null } {
  const path = usePathname() ?? "/";
  const [l, slug] = path.split("/").filter(Boolean);
  const locale: Locale = isLocale(l) ? l : "de";
  if (!slug) return { locale, key: "home" };
  const key = keyForSlug(locale, slug) ?? (slug in routes ? (slug as RouteKey) : null);
  return { locale, key };
}
