/**
 * Photography.
 *
 * The five photos were published on the previous official website (DISH/eatbu).
 * Usage rights for this website were confirmed by the site owner's side on 2026-12-21
 * (personal contact with the restaurant owner). Recommended: keep a short written
 * confirmation (e.g. email) from the owner/photographer – see docs/PHOTO-SHOTLIST.md.
 * Set PHOTOS_RIGHTS_CONFIRMED to false to fall back to marked placeholders.
 */
export const PHOTOS_RIGHTS_CONFIRMED = true;

export interface Photo {
  file: string;
  width: number;
  height: number;
  alt: { de: string; en: string };
}

export const photos = {
  hero: {
    file: "khachapuri-oven.jpg", width: 1280, height: 1280,
    alt: { de: "Schiffchenförmiges Khachapuri mit Eigelb auf einer Ofenschaufel", en: "Boat-shaped khachapuri with egg yolk on an oven peel" },
  },
  khinkaliBowl: {
    file: "khinkali-bowl.jpg", width: 1280, height: 1706,
    alt: { de: "Khinkali in einer türkisfarbenen Schale, daneben ein Kännchen mit heller Soße", en: "Khinkali in a turquoise bowl next to a small jug of white sauce" },
  },
  acharuli: {
    file: "acharuli-candle.jpg", width: 720, height: 1280,
    alt: { de: "Acharuli Khachapuri und eine Suppe bei Kerzenlicht", en: "Acharuli khachapuri and a soup by candlelight" },
  },
  table: {
    file: "table-spread.jpg", width: 1280, height: 960,
    alt: { de: "Gedeckter Tisch mit Grillspießen, rundem Khachapuri, Khinkali, Soßen und georgischem Wein", en: "A laid table with grilled skewers, round khachapuri, khinkali, sauces and Georgian wine" },
  },
  khinkaliTable: {
    file: "khinkali-table.jpg", width: 1023, height: 1364,
    alt: { de: "Khinkali und Khachapuri auf einer gemusterten Tischdecke, Rotwein und Kerze", en: "Khinkali and khachapuri on a patterned tablecloth with red wine and a candle" },
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
export const photoSrc = (p: Photo) => `/images/photos/${p.file}`;
