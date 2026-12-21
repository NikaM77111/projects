import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/de";
import { restaurant } from "@/content/restaurant";

/** Thumb-reach action bar, phones only. Body has matching bottom padding so nothing is covered. */
export function QuickBar({ locale, t }: { locale: Locale; t: Dictionary }) {
  const cell = "flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 px-1 text-center text-[0.8rem] font-semibold leading-tight no-underline [overflow-wrap:anywhere]";
  return (
    <nav
      aria-label={t.a11y.quickActions}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/15 bg-paper pb-[env(safe-area-inset-bottom)] md:hidden print:hidden [@media(max-height:480px)]:hidden"
    >
      <ul className="flex divide-x divide-line overflow-hidden">
        <li className="flex min-w-0 flex-1">
          <a href={`tel:${restaurant.phone.href}`} className={cell}>
            <PhoneIcon />
            {t.actions.call}
          </a>
        </li>
        <li className="flex min-w-0 flex-1">
          <Link href={href(locale, "menu")} className={cell}>
            <MenuIcon />
            {t.nav.menu}
          </Link>
        </li>
        <li className="flex min-w-0 flex-[1.3]">
          <Link href={href(locale, "reservation")} className={`${cell} bg-wine text-paper`}>
            <TableIcon />
            {t.nav.reservation}
          </Link>
        </li>
      </ul>
    </nav>
  );
}

const iconProps = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.4, "aria-hidden": true } as const;
function PhoneIcon() {
  return (<svg {...iconProps}><path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" /></svg>);
}
function MenuIcon() {
  return (<svg {...iconProps}><path d="M6 3.5h12v17H6z" /><path d="M9 8h6M9 11.5h6M9 15h4" /></svg>);
}
function TableIcon() {
  return (<svg {...iconProps}><path d="M3.5 9h17M6 9v11M18 9v11M8 4.5h8l2 4.5H6z" /></svg>);
}
