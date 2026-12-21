"use client";

import { useId, useState } from "react";
import type { Dictionary } from "@/i18n/de";
import { restaurant } from "@/content/restaurant";
import { saveConsent, useConsent } from "@/lib/consent";

const { lat, lon } = restaurant.geo;
const d = 0.0045;
const embedSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${lon - d * 1.6}%2C${lat - d}%2C${lon + d * 1.6}%2C${lat + d}&layer=mapnik&marker=${lat}%2C${lon}`;
export const osmLink = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=18/${lat}/${lon}`;
export const googleLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${restaurant.address.street}, ${restaurant.address.postalCode} ${restaurant.address.city}`,
)}`;

/**
 * Two-step map: a local schematic sketch is shown first (no external request).
 * The OpenStreetMap iframe is only inserted after a click or a stored opt-in.
 */
export function LocationMap({ t }: { t: Dictionary["map"] }) {
  const consent = useConsent();
  const [clicked, setClicked] = useState(false);
  const [remember, setRemember] = useState(false);
  const rememberId = useId();
  const active = clicked || consent?.externalMedia === true;

  return (
    <figure className="m-0">
      <div className="border border-line bg-paper-2">
        <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10]">
          {active ? (
            <iframe
              title={t.iframeTitle}
              src={embedSrc}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer"
              sandbox="allow-scripts allow-same-origin allow-popups"
            />
          ) : (
            <Sketch label={t.staticLabel} />
          )}
        </div>
        {!active && (
          <div className="flex flex-col gap-3 border-t border-line bg-paper p-4 sm:p-5">
            <p className="text-[0.85rem] leading-snug text-ink-soft">{t.notice}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <button
                type="button"
                className="btn btn-ghost min-h-11 px-4 py-2 text-sm"
                onClick={() => {
                  if (remember) saveConsent(true);
                  setClicked(true);
                }}
              >
                {t.load}
              </button>
              <label htmlFor={rememberId} className="inline-flex min-h-11 items-center gap-2 text-sm">
                <input id={rememberId} type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="size-5 accent-wine" />
                {t.remember}
              </label>
            </div>
          </div>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap gap-x-6 text-sm">
        <a href={osmLink} target="_blank" rel="noopener noreferrer" className="link-arrow">
          {t.openExternal}<span className="sr-only"> ({t.external})</span><span aria-hidden="true">↗</span>
        </a>
        <a href={googleLink} target="_blank" rel="noopener noreferrer" className="link-arrow">
          {t.openGoogle}<span className="sr-only"> ({t.external})</span><span aria-hidden="true">↗</span>
        </a>
      </figcaption>
    </figure>
  );
}

/** Schematic, not to scale: only the two streets that define the corner. */
function Sketch({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={label} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" fill="#e9e0cf" />
      <g stroke="#cfc3ad" strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={i * 50} y1="0" x2={i * 50} y2="300" />
        ))}
      </g>
      {/* Mainzer Straße (north–south) */}
      <rect x="182" y="-10" width="26" height="320" fill="#f3ede2" />
      {/* Scharnweberstraße (east–west) */}
      <rect x="-10" y="92" width="420" height="22" fill="#f3ede2" />
      <text x="222" y="150" fontFamily="var(--font-sans)" fontSize="11" letterSpacing="2" fill="#4a443d" transform="rotate(90 222 150)">MAINZER STRASSE</text>
      <text x="240" y="86" fontFamily="var(--font-sans)" fontSize="11" letterSpacing="2" fill="#4a443d">SCHARNWEBERSTRASSE</text>
      {/* Marker sits on the intersection itself – the sketch does not claim which corner */}
      <g transform="translate(195 103)">
        <circle r="10" fill="#6b1f2a" />
        <circle r="3.5" fill="#f3ede2" />
      </g>
      <line x1="186" y1="112" x2="132" y2="166" stroke="#6b1f2a" strokeWidth="1" />
      <text x="126" y="180" fontFamily="var(--font-newsreader)" fontSize="17" fill="#1f1c19" textAnchor="end">Golden Fleece</text>
      <text x="126" y="198" fontFamily="var(--font-sans)" fontSize="11" fill="#4a443d" textAnchor="end">Mainzer Str. 20</text>
    </svg>
  );
}
