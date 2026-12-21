# Golden Fleece Friedrichshain – Website

Website des georgischen Restaurants Golden Fleece Friedrichshain, Mainzer Straße 20, 10247 Berlin.
Zweisprachig (Deutsch primär, Englisch), mobile-first, ohne Cookies und ohne Tracking.

> **Status:** technisch fertig und getestet, **nicht veröffentlicht**. Vor dem Livegang müssen die in
> [`docs/OPEN-ITEMS.md`](docs/OPEN-ITEMS.md) aufgeführten Angaben vom Betreiber bestätigt und die
> Rechtstexte juristisch geprüft werden. Siehe [`docs/PRODUCTION-READINESS.md`](docs/PRODUCTION-READINESS.md).

## Dokumentation

| Dokument | Inhalt |
|---|---|
| [docs/PRODUCTION-READINESS.md](docs/PRODUCTION-READINESS.md) | Production Readiness Report (Statusbewertung aller Bereiche) |
| [docs/TEST-REPORT.md](docs/TEST-REPORT.md) | Tatsächliche Testergebnisse + Mobile UX Audit |
| [docs/OPEN-ITEMS.md](docs/OPEN-ITEMS.md) | Offene Punkte, vom Betreiber zu bestätigende und rechtlich zu prüfende Angaben |
| [docs/RESEARCH.md](docs/RESEARCH.md) | Recherche, Quellen, Recherchezeitpunkt, Widersprüche |
| [docs/DESIGN.md](docs/DESIGN.md) | Design-Recherche, Checkliste, Designsystem, Design-Audit-Bericht |
| [docs/SECURITY.md](docs/SECURITY.md) | Sicherheitsmaßnahmen, Architektur, Environment Variables |
| [docs/PRIVACY-CONFIG.md](docs/PRIVACY-CONFIG.md) | Datenschutz-/Consent-Konfiguration, Liste aller Drittanbieter |
| [docs/PHOTO-SHOTLIST.md](docs/PHOTO-SHOTLIST.md) | Bildrechte-Status und Liste benötigter Originalfotos |

## Schnellstart

Voraussetzung: Node.js ≥ 20.9 (getestet mit 22.23).

```bash
npm ci
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Die Seite läuft dann unter http://localhost:3000 (leitet je nach Browsersprache auf `/de` oder `/en` weiter).
Ohne SMTP-Konfiguration funktioniert alles außer dem Mailversand; das Formular meldet das dann ehrlich
(„Versand derzeit nicht verfügbar“) und nennt E-Mail und Telefon als Alternative.

### Prüfungen

```bash
npm run typecheck && npm run lint && npm test
```

```bash
npm run build && npm run scan:secrets
```

```bash
npm run test:e2e
```

`test:e2e` benötigt einen vorherigen `npm run build`, eine installierte Playwright-/Chromium-Umgebung und freie
Ports 2526, 3100, 3101. Es startet einen lokalen SMTP-Testserver und prüft u. a. echten Mailversand,
Consent-Szenarien im Netzwerkverkehr, Sicherheits-Header, axe-Accessibility und 9 Viewports.

## Architektur

- **Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 4**
- Alle Seiten werden pro Anfrage serverseitig gerendert (nötig für die Nonce-basierte Content Security Policy).
- `src/proxy.ts` – Sprachweiterleitung, lokalisierte URLs (`/de/speisekarte` ↔ `/en/menu`), CSP mit Nonce pro Anfrage.
- `src/app/api/contact/route.ts` – einziger Server-Endpunkt: Validierung, Spam-/Missbrauchsschutz, SMTP-Versand.
- Keine Datenbank, keine Cookies, keine Analyse-/Marketingdienste, keine Drittanbieter-Skripte.

```
src/
  app/[locale]/          Seiten: Start, Speisekarte (menu), Reservierung, Kontakt, Impressum, Datenschutz
  app/api/contact/       Kontaktformular-Endpunkt (serverseitig)
  components/            UI-Komponenten (Header/Navigation, Footer, Formular, Karte, Galerie, Consent-Dialog …)
  content/               ← INHALTE PFLEGEN: restaurant.ts, menu.ts, photos.ts, legal/
  i18n/                  Übersetzungen (de.ts, en.ts) und URL-Konfiguration
  lib/                   Öffnungszeiten-Logik, Validierung, Mailer, Consent-Store, Sicherheits-Header
tests/unit/              Node-Testrunner (Validierung, Öffnungszeiten, Speisekarte)
tests/e2e/run.mjs        Browser-/Integrationstests mit Playwright
scripts/secret-scan.mjs  Secret-Scan von Quellcode und Client-Build
public/images/photos/    Restaurantfotos (Nutzungsrechte laut Auftraggeber vorhanden, siehe docs/PHOTO-SHOTLIST.md)
```

### Inhalte ändern

| Was | Datei |
|---|---|
| Adresse, Telefon, E-Mail, **Öffnungszeiten**, Angebote, Zahlungsarten, Reservierungslink | `src/content/restaurant.ts` |
| **Speisekarte** (Gerichte, Preise in Cent, Allergene, vegan/scharf) | `src/content/menu.ts` |
| Fotos (Dateien in `public/images/photos/`, Alt-Texte, Ein/Aus-Schalter) | `src/content/photos.ts` |
| Impressum / Datenschutzerklärung | `src/content/legal/imprint.tsx`, `src/content/legal/privacy.tsx` |
| Texte/Übersetzungen | `src/i18n/de.ts`, `src/i18n/en.ts` (TypeScript erzwingt gleiche Schlüssel) |

Öffnungszeiten werden zentral gepflegt und automatisch in Startseite, Footer, Reservierungsseite,
„Jetzt geöffnet“-Anzeige (Zeitzone Europe/Berlin) und strukturierte Daten (schema.org) übernommen.

Weitere Sprache: Locale in `src/i18n/config.ts` ergänzen (inkl. Slugs), Wörterbuch `src/i18n/xx.ts` anlegen,
in `src/i18n/index.ts` registrieren. Rechtstexte nicht automatisch übersetzen.

## Dependencies

Laufzeit (3 + 1): `next` 16.5.3, `react` / `react-dom` 19.3.1, `nodemailer` 10.6.10 (SMTP, nur serverseitig),
`server-only` (Build-Schutz gegen Import von Servercode im Client).
Entwicklung: `typescript`, `tailwindcss` + `@tailwindcss/postcss`, `eslint` + `eslint-config-next`,
`@types/*`, `smtp-server` (lokaler Test-Mailserver), `axe-core` (Accessibility-Tests).
Schriften: Newsreader, Hanken Grotesk, Noto Serif Georgian (SIL OFL 1.1) – werden beim Build über
`next/font` geladen und **vom eigenen Server** ausgeliefert; Besucher kontaktieren Google nicht.
`npm audit`: 0 Schwachstellen (Stand 21.12.2026).

## Environment Variables

Alle Variablen sind **ausschließlich serverseitig**. Keine davon darf mit `NEXT_PUBLIC_` beginnen.

| Variable | Pflicht | Zweck |
|---|---|---|
| `SITE_URL` | ja (Prod) | Öffentliche Basis-URL, z. B. `https://www.golden-fleece-berlin.de` – Canonicals, Sitemap, Origin-Prüfung |
| `SMTP_HOST` | für Mailversand | SMTP-Server des Mailanbieters |
| `SMTP_PORT` | nein | Standard 587 |
| `SMTP_SECURE` | nein | `true` für Port 465 (implizites TLS); sonst wird STARTTLS erzwungen |
| `SMTP_USER` / `SMTP_PASS` | i. d. R. ja | SMTP-Zugangsdaten → **nur im Secret-Store des Hosters** |
| `CONTACT_FROM` | für Mailversand | Absenderadresse, die das SMTP-Konto verwenden darf |
| `CONTACT_TO` | nein | Empfänger; Standard: `goldenfleece.berlin@gmail.com` aus `restaurant.ts` |

`SMTP_ALLOW_INSECURE_FOR_TESTS` und `E2E` werden nur vom Testlauf gesetzt und dürfen in Produktion nicht gesetzt sein.

## Deployment

Geeignet ist jeder Hoster mit Node.js-Unterstützung für Next.js (z. B. Vercel, Netlify, eigener Node-Server/Docker).
Für die DSGVO-Dokumentation einen Hoster mit Rechenzentrum in der EU und AV-Vertrag wählen.

1. Hoster wählen, AV-Vertrag abschließen; Hoster und Log-Speicherdauer in der Datenschutzerklärung eintragen.
2. Environment Variables (oben) im Secret-Management des Hosters setzen – nicht im Repository.
3. Build: `npm ci && npm run build`, Start: `npm start` (oder Plattform-Standard).
4. HTTPS erzwingen (HSTS-Header wird von der App gesetzt; die Domain muss vollständig per HTTPS erreichbar sein).
5. Nach dem Deployment: Kontaktformular einmal real testen, Header prüfen (z. B. securityheaders.com).
6. Rate-Limiting ist im Arbeitsspeicher je Serverinstanz umgesetzt. Bei Serverless-/Multi-Instanz-Betrieb
   zusätzlich das Rate-Limiting bzw. die WAF des Hosters aktivieren (siehe `docs/SECURITY.md`).

Es wurde **nichts** auf einer produktiven Domain veröffentlicht und kein externes System verändert.
