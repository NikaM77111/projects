# Testbericht

Durchgeführt am 21.12.2026 in der Entwicklungsumgebung (Linux-Container, Node 22.23, Chromium über Playwright),
gegen den **Produktions-Build** (`next build` + `next start`). Rohdaten: `tests/e2e/last-run.txt`,
`tests/e2e/report.json`, Screenshots in `tests/e2e/screenshots/`.

## Zusammenfassung

| Prüfung | Befehl | Ergebnis |
|---|---|---|
| TypeScript (strict) | `npm run typecheck` | ✔ 0 Fehler |
| Linting (ESLint, next/core-web-vitals + TS) | `npm run lint` | ✔ 0 Fehler, 0 Warnungen |
| Unit-Tests | `npm test` | ✔ 10/10 |
| Production-Build | `npm run build` | ✔ |
| Dependency-Audit | `npm audit` | ✔ 0 Schwachstellen |
| Secret-Scan (inkl. Canary-Build mit Test-Zugangsdaten) | `npm run scan:secrets` | ✔ |
| Browser-/Integrationstests | `npm run test:e2e` | ✔ 38/38 |

Während der Entwicklung schlugen Tests fehl und führten zu Korrekturen (u. a. unsichtbares Mobilmenü,
axe-Befunde, Überlauf bei 320 px/200 % Schrift, Fokus-Rückgabe der Galerie, LCP 3,0 s nach Einbindung des
Hero-Fotos). Der finale Lauf ist vollständig grün.

## Browser-/Integrationstests im Detail (38)

**Routing & Links (8):** Sprachweiterleitung `/` → `/de` bzw. `/en` (Fallback de) · alle 12 Seiten 200 · interne
Ordner-URL → lokalisierter Slug (308) · unbekannte Seite 404 · alle internen Links aller Seiten erreichbar ·
7 Sprunganker der Speisekarte vorhanden, 48 Gerichte gerendert · `tel:`/`mailto:`/externe Links korrekt
(`noopener`, DISH-Link vorhanden) · Sprachwechsel behält die Seite (Speisekarte → menu).

**Sicherheit (3):** HSTS, nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options, CSP mit Nonce +
`strict-dynamic`, kein `unsafe-eval`, kein `X-Powered-By`, Nonce pro Anfrage eindeutig · keine CSP-Verletzung auf
12 Seiten · keine Source Maps ausgeliefert.

**Cookies/Consent (6):**
1. Erster Besuch (12 Seiten): 0 Cookies, 0 Storage-Einträge, **0 Requests an Drittanbieter**, kein aufgezwungener Dialog.
2. Alle ablehnen: Auswahl gespeichert, Karte bleibt lokal, 0 externe Requests.
3. Individuelle Zustimmung: OSM-Requests erst nach Speichern.
4. Alle erlauben → Karte · 5. Widerruf → iframe entfernt · 6. erneuter Besuch → 0 externe Requests.
Zusätzlich: Einmal-Klick lädt Karte ohne Speicherung · Ablehnen/Zulassen gleich gestaltet.

**Kontaktformular & API (11):** Client-Validierung mit Fokus auf erstes Fehlerfeld · **echter Versand über SMTP an
lokalen Testserver, Erfolgsmeldung erst danach**, Reply-To korrekt, reine Text-Mail · CSRF (fremde/fehlende Origin,
Formular-Content-Type → 403) · Honeypot und zu schnelles Absenden → 400, nichts versendet · Servervalidierung 422 /
413 / 400 · Header-Injection erzeugt keinen zusätzlichen Empfänger · ohne SMTP-Konfiguration 503 und ehrliche
Fehlermeldung mit Alternativen · Rate-Limit (5 × 503, dann 429) · GET 405 · Server-Logs ohne personenbezogene Daten.

**Interaktion & Accessibility (4):** Mobilmenü (öffnen, Fokus im Panel, Escape schließt, Fokus zurück, Navigation
schließt) · Galerie-Lightbox (öffnen, Pfeiltasten, Escape, Fokus zurück) · Skip-Link zuerst fokussierbar ·
**axe-core WCAG 2.0/2.1/2.2 A+AA + Best Practices: 0 Verstöße auf 24 Seiten-/Viewport-Kombinationen.**

**Viewports (5):** kein horizontales Scrollen auf 9 Viewports × 12 Seiten · 320 px mit 200 % Schriftgröße ohne
Überlauf · Touch-Ziele ≥ 44 × 44 px (außer Links im Fließtext) · Mobilleiste verdeckt den Footer nicht ·
`prefers-reduced-motion` respektiert.

**Performance (1, Labor):** Pixel-7-Emulation, 4× CPU-Drosselung, 1,6 Mbit/s, 150 ms Latenz, lokaler Server:

| Seite | LCP | CLS | TTFB | JS (unkomprimiert) |
|---|---|---|---|---|
| /de | 1,62 s | 0,026 | 151 ms | 487 KB |
| /de/speisekarte | 0,81 s | 0 | 151 ms | 466 KB |
| /de/kontakt | 0,80 s | 0 | 152 ms | 474 KB |

Einschränkung: Labormessung ohne echtes Netz/CDN; INP nicht gemessen; Felddaten erst nach Livegang.

## Nicht getestet

- Echte Mobilgeräte (iOS Safari, Android Chrome) – nur Emulation in Chromium.
- Firefox / Safari (WebKit) – nicht ausgeführt.
- Screenreader manuell (VoiceOver/NVDA) – nur automatisierte Prüfung + Tastaturtests.
- Mailversand über einen echten SMTP-Anbieter (keine Zugangsdaten); getestet mit lokalem SMTP-Server.
- Darstellung der OpenStreetMap-Kacheln (Host in der Testumgebung gesperrt; geprüft wurde nur der Zeitpunkt der Anfrage).
- DISH-Reservierung bis zur Buchung (keine Testbuchung im Produktivsystem des Restaurants ausgelöst; Widget-Seite lädt, Link korrekt).
- HTTPS/HSTS auf echter Domain.

## Mobile UX Audit

Getestete Viewports: 320×640 (kleines Smartphone), 360×780 (Android), iPhone 13 (390×844), iPhone 13 quer (844×390),
Pixel 7 (412×915), iPad Mini (768×1024), 1024×768, 1366×768, 1920×1080; zusätzlich 320 px mit 200 % Schrift, geöffnetes Menü und Dialoge.

| # | Problem (gefunden im Browser) | Behebung |
|---|---|---|
| 1 | Menü-Overlay auf dem Smartphone unsichtbar (`backdrop-filter` macht den Header zum Bezugsrahmen für `position:fixed`) | Blur entfernt; Panelposition wird unter dem tatsächlichen Header berechnet |
| 2 | Header beim Öffnen zu breit, Button „Schließen“ abgeschnitten | georgischer Name im Header erst ab Tablet; kompaktere Bedienelemente |
| 3 | Header bei 320 px zweizeilig | Abstände/Innenabstand reduziert |
| 4 | Header + Aktionsleiste belegen im Querformat ⅓ der Höhe | bei ≤ 480 px Höhe: Header scrollt mit, Leiste ausgeblendet |
| 5 | Heller Leerstreifen unter dem Footer (Platzhalter für Aktionsleiste am Body) | Abstand in den Footer verlegt |
| 6 | Bei 200 % Schrift: horizontaler Überlauf auf allen Seiten (Grid-Elemente, lange Wörter, E-Mail-Adresse, Telefonnummer) | `min-width:0` für Grid-Elemente, Silbentrennung, Umbruch langer Wörter/Adressen |
| 7 | Kurze Footer-Links < 44 px breit | Mindestbreite 44 px |
| 8 | Sprunganker der Speisekarte landeten zu tief (doppelter Offset) | Offset korrigiert; Hinweis-Ausblendung rechts für die scrollbare Kategorieleiste |
| 9 | Kartenhinweis überdeckte die Lageskizze | Hinweis unter die Skizze |
| 10 | Hero-Foto ließ mobile LCP auf 3,0 s steigen (6 vorgeladene Schriftdateien konkurrierten) | nur Latin-Subset, kein Kursivschnitt → 2 Schriftdateien, LCP 1,6 s |

Mobile Bedienung: Daumenleiste (Anrufen · Speisekarte · Reservieren), Vollbild-Navigation mit großen Zielen,
`tel:`-Links, Formular mit `type=email/tel`, `inputmode`, `autocomplete`, 16-px-Eingaben (kein iOS-Zoom),
Safe-Area-Abstände (`env(safe-area-inset-*)`), Dialoge auf 320 px vollständig bedienbar.
