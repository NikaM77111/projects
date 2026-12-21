import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { href, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { restaurant } from "@/content/restaurant";
import { menu } from "@/content/menu";
import { PHOTOS_RIGHTS_CONFIRMED, photoSrc, photos } from "@/content/photos";
import { HoursList, OpenStatus } from "@/components/Hours";
import { Photo } from "@/components/Photo";
import { Gallery, type GalleryItem } from "@/components/Gallery";
import { LocationMap } from "@/components/LocationMap";
import { alternates } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { alternates: alternates(locale, "home") };
}

const letters = "აბგდევზ";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const a = restaurant.address;

  const gallery: GalleryItem[] = (["khinkaliBowl", "table", "acharuli", "khinkaliTable"] as const).map((k, i) => ({
    subject: photos[k].alt[locale],
    alt: photos[k].alt[locale],
    src: PHOTOS_RIGHTS_CONFIRMED ? photoSrc(photos[k]) : undefined,
    shape: (["tall", "wide", "square", "square"] as const)[i]!,
  }));

  return (
    <>
      {/* ── Hero ───────────────────────────── */}
      <section aria-labelledby="hero-title" className="wrap pb-14 pt-8 md:pb-24 md:pt-16">
        <div className="grid items-end gap-10 md:grid-cols-12 md:gap-8 lg:gap-14">
          <div className="md:col-span-7 md:pb-4">
            <p className="kicker">{t.home.eyebrow}</p>
            <h1 id="hero-title" className="mt-5 max-w-[16ch] text-display">
              {t.home.title}
            </h1>
            <p className="mt-6 max-w-[46ch] text-lg text-ink-soft md:text-xl">{t.home.lede}</p>
            <OpenStatus t={t} className="mt-6 text-[0.95rem] font-medium" />
            <div className="mt-8 flex flex-col gap-3 xs:flex-row xs:items-center xs:gap-6">
              <Link href={href(locale, "reservation")} className="btn btn-primary">{t.actions.reserve}</Link>
              <Link href={href(locale, "menu")} className="link-arrow justify-center xs:justify-start">
                {t.actions.menu} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="relative md:col-span-5">
            <Photo k="hero" locale={locale} placeholderLabel={t.placeholder} priority sizes="(min-width: 768px) 40vw, 100vw" className="aspect-[4/3] w-full md:aspect-[4/5]" />
            <p
              lang="ka"
              aria-hidden="true"
              className="absolute -left-10 top-0 hidden font-ka text-lg tracking-[0.2em] text-brass-ink [writing-mode:vertical-rl] lg:block"
            >
              {restaurant.nameKa}
            </p>
          </div>
        </div>

        {/* Fact rail – like a newspaper masthead */}
        <dl className="mt-12 grid border-y border-line text-[0.95rem] sm:grid-cols-3 md:mt-16">
          <div className="border-b border-line py-4 sm:border-b-0 sm:border-r sm:pr-6">
            <dt className="kicker">{t.home.addressTitle}</dt>
            <dd className="mt-1">
              <a href={`https://www.openstreetmap.org/?mlat=${restaurant.geo.lat}&mlon=${restaurant.geo.lon}#map=18/${restaurant.geo.lat}/${restaurant.geo.lon}`} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {a.street}, {a.corner}<span className="sr-only"> ({t.map.external})</span>
              </a>
            </dd>
          </div>
          <div className="border-b border-line py-4 sm:border-b-0 sm:border-r sm:px-6">
            <dt className="kicker">{t.home.hoursTitle}</dt>
            <dd className="mt-1"><HoursList t={t} /></dd>
          </div>
          <div className="py-4 sm:pl-6">
            <dt className="kicker">{t.reservation.phoneLabel}</dt>
            <dd className="mt-1"><a href={`tel:${restaurant.phone.href}`} className="hover:underline">{restaurant.phone.display}</a></dd>
          </div>
        </dl>
      </section>

      {/* ── About / the name ───────────────── */}
      <section id="about" aria-labelledby="about-title" className="border-t border-line bg-paper-2/60">
        <div className="wrap grid gap-8 py-16 md:grid-cols-12 md:gap-8 md:py-28">
          <div className="md:col-span-5">
            <p className="kicker">{t.home.aboutKicker}</p>
            <p lang="ka" aria-hidden="true" className="mt-6 font-ka text-[2.6rem] leading-tight text-brass md:text-[3.6rem]">
              {restaurant.nameKa}
            </p>
            <p className="mt-2 text-sm tracking-[0.06em] text-ink-soft">oqros sats’misi</p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <h2 id="about-title" className="text-title">{t.home.aboutTitle}</h2>
            {t.home.aboutText.map((p) => (
              <p key={p.slice(0, 20)} className="mt-5 max-w-[60ch] text-lg">{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ── Menu teaser ────────────────────── */}
      <section aria-labelledby="menu-teaser" className="on-dark bg-wine-deep text-paper">
        <div className="wrap grid gap-10 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-5">
            <p className="kicker">{t.menu.kicker}</p>
            <h2 id="menu-teaser" className="mt-4 text-title">{t.home.menuTeaserTitle}</h2>
            <p className="mt-5 max-w-[44ch] text-paper/85">{t.home.menuTeaserText}</p>
            <Link href={href(locale, "menu")} className="btn btn-ghost mt-8">{t.actions.menu}</Link>
          </div>
          <ol className="md:col-span-6 md:col-start-7">
            {menu.map((s, i) => (
              <li key={s.id} className="border-b border-paper/20 first:border-t">
                <Link href={href(locale, "menu", s.id)} className="flex min-h-14 items-baseline gap-5 py-3 font-serif text-2xl no-underline hover:text-brass-light">
                  <span lang="ka" aria-hidden="true" className="w-6 font-ka text-base text-brass-light">{letters[i]}</span>
                  <span className="min-w-0 flex-1">{s.title[locale]}</span>
                  <span className="font-sans text-sm tabular-nums text-paper/60">{s.items.length}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Offers ─────────────────────────── */}
      <section aria-labelledby="offers-title" className="wrap py-16 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <h2 id="offers-title" className="text-title md:col-span-4">{t.home.offersTitle}</h2>
          <div className="md:col-span-8">
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {restaurant.offers.map((o, i) => (
                <li key={o} className="flex gap-4 border-t border-line py-6">
                  <span lang="ka" aria-hidden="true" className="font-ka text-lg leading-7 text-brass-ink">{letters[i]}</span>
                  <div className="min-w-0">
                    <h3 className="text-xl">{t.home.offers[o].title}</h3>
                    <p className="mt-1 text-ink-soft">{t.home.offers[o].text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-6 border-t border-line pt-6 sm:flex-row sm:items-start sm:justify-between">
              <p className="max-w-[48ch] text-[0.95rem] text-ink-soft">
                <span className="font-semibold text-ink">{t.payment.title}: </span>
                {restaurant.payment.map((p) => t.payment[p]).join(" · ")}
              </p>
              <Link href={href(locale, "contact")} className="link-arrow shrink-0">{t.home.offersCta} <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Gallery ────────────────────────── */}
      <section id="gallery" aria-labelledby="gallery-title" className="border-t border-line">
        <div className="wrap py-16 md:py-24">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="kicker">{t.home.galleryKicker}</p>
              <h2 id="gallery-title" className="mt-3 text-title">{t.home.galleryTitle}</h2>
            </div>
            {!PHOTOS_RIGHTS_CONFIRMED && <p className="max-w-[44ch] text-sm text-ink-soft">{t.home.galleryNote}</p>}
          </div>
          <Gallery items={gallery} labels={{ ...t.a11y.gallery, placeholder: t.placeholder }} />
        </div>
      </section>

      {/* ── Visit ──────────────────────────── */}
      <section id="visit" aria-labelledby="visit-title" className="border-t border-line bg-paper-2/60">
        <div className="wrap grid gap-10 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-4">
            <p className="kicker">{t.home.visitKicker}</p>
            <h2 id="visit-title" className="mt-3 text-title">{t.home.visitTitle}</h2>
            <h3 className="mt-8 font-sans text-sm font-semibold">{t.home.hoursTitle}</h3>
            <HoursList t={t} className="mt-2" />
            <h3 className="mt-6 font-sans text-sm font-semibold">{t.home.addressTitle}</h3>
            <address className="mt-2 not-italic">
              {a.street}<br />{a.corner}<br />{a.postalCode} {a.city}-{a.district}
            </address>
            <Link href={href(locale, "reservation")} className="btn btn-primary mt-8 w-full sm:w-auto">{t.actions.reserve}</Link>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <LocationMap t={t.map} />
          </div>
        </div>
      </section>
    </>
  );
}
