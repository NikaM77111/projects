import type { Locale } from "@/i18n/config";
import { href } from "@/i18n/config";
import type { Dictionary } from "@/i18n/de";
import { Wordmark } from "./Wordmark";
import { MainNav } from "./MainNav";

export function SiteHeader({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper [@media(max-height:480px)]:static">
      <div className="wrap flex min-h-[4.25rem] flex-wrap items-center justify-between gap-x-3 gap-y-1 py-1.5">
        <Wordmark homeHref={href(locale, "home")} />
        <MainNav
          labels={{
            menu: t.nav.menu,
            reservation: t.nav.reservation,
            contact: t.nav.contact,
            openMenu: t.a11y.openMenu,
            closeMenu: t.a11y.closeMenu,
            mainNav: t.a11y.mainNav,
            languageSwitch: t.a11y.languageSwitch,
            home: t.nav.home,
            call: t.actions.call,
            email: t.actions.email,
            menuButton: t.nav.menuButton,
            close: t.nav.close,
          }}
        />
      </div>
    </header>
  );
}
