"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { href, locales, type RouteKey } from "@/i18n/config";
import { restaurant } from "@/content/restaurant";
import { usePageKey } from "./usePageKey";

interface Labels {
  menu: string; reservation: string; contact: string; home: string;
  openMenu: string; closeMenu: string; mainNav: string; languageSwitch: string;
  call: string; email: string; menuButton: string; close: string;
}

const items: RouteKey[] = ["menu", "reservation", "contact"];

export function MainNav({ labels }: { labels: Labels }) {
  const { locale, key } = usePageKey();
  // The panel is "open for" the current page only, so a route change closes it without an effect
  const here = `${locale}/${key}`;
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === here;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) =>
    setOpenFor((v instanceof Function ? v(open) : v) ? here : null);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [panelTop, setPanelTop] = useState<number | undefined>(undefined);
  const other = locales.find((l) => l !== locale)!;
  const otherHref = href(other, key ?? "home");

  // Scroll lock, Escape, focus trap while the mobile panel is open
  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    // Header height varies with text size; place the panel right below it
    const header = toggleRef.current?.closest("header");
    const measure = () => setPanelTop(Math.max(0, header?.getBoundingClientRect().bottom ?? 0));
    measure();
    window.addEventListener("resize", measure);
    const first = panelRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpenFor(null); toggleRef.current?.focus(); }
      if (e.key === "Tab" && panelRef.current) {
        const f = [toggleRef.current, ...panelRef.current.querySelectorAll<HTMLElement>("a,button")].filter(Boolean) as HTMLElement[];
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1]?.focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0]?.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", measure);
    };
  }, [open]);

  const label = (k: RouteKey) => (k === "menu" ? labels.menu : k === "reservation" ? labels.reservation : labels.contact);

  return (
    <>
      {/* Desktop */}
      <nav aria-label={labels.mainNav} className="hidden md:block">
        <ul className="flex items-center gap-1">
          {items.map((k) => (
            <li key={k}>
              <Link
                href={href(locale, k)}
                aria-current={key === k ? "page" : undefined}
                className="inline-flex min-h-11 items-center px-3 text-[0.95rem] font-medium no-underline decoration-brass underline-offset-[0.45em] hover:underline aria-[current=page]:underline"
              >
                {label(k)}
              </Link>
            </li>
          ))}
          <li className="ml-3 border-l border-line pl-4">
            <Link
              href={otherHref}
              hrefLang={other}
              lang={other}
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm font-semibold uppercase tracking-[0.14em] no-underline hover:underline"
            >
              {other}<span className="sr-only"> – {other === "de" ? "Deutsch" : "English"}</span>
            </Link>
          </li>
        </ul>
      </nav>

      {/* Mobile */}
      <div className="flex items-center gap-0.5 md:hidden">
        <Link
          href={otherHref}
          hrefLang={other}
          lang={other}
          className="inline-flex h-11 min-w-11 items-center justify-center text-sm font-semibold uppercase tracking-[0.14em] no-underline"
        >
          {other}<span className="sr-only"> – {other === "de" ? "Deutsch" : "English"}</span>
        </Link>
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className="relative z-50 inline-flex h-11 items-center gap-2 border border-ink px-3 text-sm font-semibold xs:px-4"
        >
          <span aria-hidden="true">{open ? labels.close : labels.menuButton}</span>
          <span className="sr-only">{open ? labels.closeMenu : labels.openMenu}</span>
          <span aria-hidden="true" className="flex w-4 flex-col gap-[5px]">
            <span className={`h-px bg-ink transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`h-px bg-ink transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <div
        id={panelId}
        ref={panelRef}
        hidden={!open}
        style={panelTop !== undefined ? { top: panelTop } : undefined}
        className="fixed inset-x-0 bottom-0 top-[4.25rem] z-40 overflow-y-auto bg-paper md:hidden"
      >
        <nav aria-label={labels.mainNav} className="wrap flex min-h-full flex-col pb-[calc(2rem+env(safe-area-inset-bottom))] pt-6">
          <ul className="border-t border-line">
            {(["home", ...items] as RouteKey[]).map((k, i) => (
              <li key={k} className="border-b border-line">
                <Link
                  href={href(locale, k)}
                  aria-current={key === k ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-16 items-baseline gap-4 py-4 font-serif text-[1.9rem] leading-none no-underline aria-[current=page]:text-wine"
                >
                  <span lang="ka" aria-hidden="true" className="w-6 font-ka text-base text-brass-ink">{"აბგდ"[i]}</span>
                  {k === "home" ? labels.home : label(k)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-10 text-[0.95rem]">
            <p className="kicker mb-3">{restaurant.address.street} · {restaurant.address.postalCode} {restaurant.address.city}</p>
            <p className="flex flex-col">
              <a href={`tel:${restaurant.phone.href}`} className="inline-flex min-h-11 items-center">{labels.call}: {restaurant.phone.display}</a>
              <a href={`mailto:${restaurant.email}`} className="inline-block max-w-full py-2.5 break-all">{restaurant.email}</a>
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
