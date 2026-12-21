import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { href, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { allergenLegend, menu, type Allergen } from "@/content/menu";
import { formatPrice } from "@/lib/format";
import { alternates } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/menu">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: t.meta.menuTitle, description: t.meta.menuDescription, alternates: alternates(locale, "menu") };
}

export default async function MenuPage({ params }: PageProps<"/[locale]/menu">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <header className="wrap pb-8 pt-10 md:pb-12 md:pt-16">
        <p className="kicker">{t.menu.kicker}</p>
        <h1 className="mt-4 text-display">{t.menu.title}</h1>
        <p className="mt-4 text-ink-soft">{t.menu.intro}</p>
      </header>

      {/* Section index: sticky, horizontally scrollable on phones */}
      <nav aria-label={t.menu.jump} className="sticky top-[4.25rem] z-20 border-y border-line bg-paper [@media(max-height:480px)]:top-0">
        <ul className="wrap flex gap-1 overflow-x-auto [scrollbar-width:none] max-md:[mask-image:linear-gradient(to_right,black_82%,transparent)] md:gap-2">
          {menu.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="inline-flex min-h-12 items-center whitespace-nowrap px-2.5 text-[0.95rem] font-medium no-underline hover:underline md:px-3">
                {s.title[locale]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wrap grid gap-12 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-8">
          {menu.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-h`} className="mb-14 scroll-mt-14 last:mb-0">
              <h2 id={`${section.id}-h`} className="border-b border-ink pb-3 text-[1.9rem] md:text-[2.2rem]">
                {section.title[locale]}
              </h2>
              <ul>
                {section.items.map((item) => (
                  <li key={item.name.de} className="border-b border-line py-5">
                    <div className="flex items-baseline gap-4">
                      <h3 className="min-w-0 flex-1 font-serif text-[1.3rem] leading-snug">
                        {item.name[locale]}
                      </h3>
                      <p className="shrink-0 font-semibold tabular-nums">{formatPrice(item.price, locale)}</p>
                    </div>
                    {item.desc && <p className="mt-1.5 max-w-[60ch] text-[0.98rem] leading-relaxed text-ink-soft">{item.desc[locale]}</p>}
                    <Tags item={item} t={t.menu} locale={locale} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <aside className="md:col-span-4 md:col-start-9" aria-labelledby="legend-h">
          <div className="md:sticky md:top-40">
            <h2 id="legend-h" className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-brass-ink">{t.menu.legendTitle}</h2>
            <dl className="mt-3 grid grid-cols-[2rem_minmax(0,1fr)] gap-y-1 text-[0.95rem]">
              {(Object.keys(allergenLegend) as Allergen[]).map((k) => (
                <div key={k} className="contents">
                  <dt className="font-semibold">{k}</dt>
                  <dd>{allergenLegend[k][locale]}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 border-l-2 border-brass pl-4 text-[0.95rem]">{t.menu.allergens}</p>
            <Link href={href(locale, "reservation")} className="btn btn-primary mt-8 w-full">{t.actions.reserve}</Link>
          </div>
        </aside>
      </div>
    </>
  );
}

function Tags({ item, t, locale }: { item: (typeof menu)[number]["items"][number]; t: { vegan: string; spicy: string; veganOption: string }; locale: "de" | "en" }) {
  const tags: string[] = [];
  if (item.vegan) tags.push(t.vegan);
  if (item.veganOption) tags.push(t.veganOption);
  if (item.spicy) tags.push(t.spicy);
  if (!tags.length && !item.allergens?.length) return null;
  return (
    <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8rem]">
      {tags.map((tag) => (
        <span key={tag} className="font-semibold uppercase tracking-[0.1em] text-moss">{tag}</span>
      ))}
      {item.allergens?.length ? (
        <span className="text-ink-soft">
          <abbr title={item.allergens.map((a) => allergenLegend[a][locale]).join(", ")} className="no-underline">
            {item.allergens.join(" · ")}
          </abbr>
          <span className="sr-only"> ({item.allergens.map((a) => allergenLegend[a][locale]).join(", ")})</span>
        </span>
      ) : null}
    </p>
  );
}
