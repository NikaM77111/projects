# Sicherheit

Orientierung: OWASP Top 10 (2021/2025). Alle Maßnahmen sind implementiert **und** – soweit angegeben – automatisiert getestet
(`tests/e2e/run.mjs`, `tests/unit/`, `scripts/secret-scan.mjs`).

## Angriffsfläche

Die Website hat genau einen schreibenden Endpunkt: `POST /api/contact`. Es gibt keine Datenbank, keine Benutzerkonten,
kein Admin-Login, keine Datei-Uploads und keine Cookies. SQL-Injection ist mangels Datenbank nicht anwendbar.

## Maßnahmen

| Bereich | Umsetzung | Test |
|---|---|---|
| HTTPS / HSTS | `Strict-Transport-Security: max-age=63072000; includeSubDomains`; CSP `upgrade-insecure-requests` | Header-Test ✔ (HTTPS selbst: Hoster) |
| Content Security Policy | Nonce pro Anfrage + `'strict-dynamic'` für Skripte (`src/proxy.ts`, `src/lib/security.ts`); `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, `frame-src` nur OpenStreetMap; `unsafe-eval` nur im Dev-Modus | Header ✔, Nonce eindeutig ✔, keine CSP-Verletzungen im Browser ✔ |
| Clickjacking | `X-Frame-Options: DENY` + `frame-ancestors 'none'` | ✔ |
| MIME-Sniffing | `X-Content-Type-Options: nosniff` | ✔ |
| Referrer | `Referrer-Policy: strict-origin-when-cross-origin`; externe Links `rel="noopener noreferrer"` | ✔ |
| Permissions-Policy | Kamera, Mikrofon, Geolocation, Payment, Topics u. a. deaktiviert | ✔ |
| Isolation | `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin` | ✔ |
| Fingerprinting | `X-Powered-By` entfernt | ✔ |
| CSRF | Endpunkt akzeptiert nur `Content-Type: application/json` **und** `Origin` = eigene Origin; sonst 403 (Cross-Site-Formulare können kein JSON ohne CORS-Preflight senden) | ✔ fremde Origin, fehlende Origin, Formular-Content-Type → 403 |
| Eingabevalidierung | serverseitig (`src/lib/contact-validation.ts`): Typen, Längen, E-Mail/Telefon-Format, Steuerzeichen entfernt, Größenlimit 16 KB | Unit ✔, API 422/413/400 ✔ |
| Header-Injection (E-Mail) | CR/LF und Steuerzeichen entfernt; Reply-To als strukturiertes Objekt; nur ein fester Empfänger | ✔ kein zusätzlicher Empfänger |
| XSS | React escapt Ausgaben; Benutzereingaben werden nie im Browser gerendert und nur als `text/plain`-Mail versendet; JSON-LD mit `<`-Escaping | ✔ Mail ist reines text/plain |
| Spam/Missbrauch | Honeypot-Feld, Mindest-Ausfüllzeit 3 s, Rate-Limit 5 Anfragen / 10 min / IP | ✔ Honeypot, zu schnell, 429 |
| Ehrliche Zustände | Erfolg nur nach bestätigter SMTP-Annahme; ohne Konfiguration 503 `not_configured` | ✔ |
| Fehlerbehandlung | generische Fehlercodes an den Client; Log nur Fehlerklasse/-code | ✔ Logs ohne personenbezogene Daten |
| Nodemailer-Härtung | `disableFileAccess`, `disableUrlAccess`, Timeouts, `requireTLS` (außer bei Port 465 = implizites TLS) | Code-Review |
| Iframe (Karte) | erst nach Einwilligung; `sandbox`, `referrerpolicy="no-referrer"` | ✔ |
| Source Maps | `productionBrowserSourceMaps: false` | ✔ keine `.map` ausgeliefert |
| Abhängigkeiten | 4 Laufzeitpakete; `npm audit` 0 Schwachstellen. Nodemailer bewusst von 6.x auf 10.6.10 angehoben (6.x hatte mehrere bekannte CVEs) | ✔ |

## Secrets

- Alle Zugangsdaten nur als serverseitige Environment Variables (`src/lib/mailer.ts`, Modul mit `import "server-only"`).
- Kein `NEXT_PUBLIC_`-Präfix im Quellcode (vom Secret-Scan geprüft).
- `.gitignore` schließt `.env`, `.env.*` aus, erlaubt nur `.env.example` (nur Variablennamen).
- `scripts/secret-scan.mjs` prüft Quellcode und alle öffentlich erreichbaren Dateien (`.next/static`, `public`) auf
  Schlüsselmuster, auf die tatsächlichen Werte sensibler Variablen, auf Mailer-Code im Client und auf Source Maps.
- **Canary-Test durchgeführt:** Build mit gesetzten Test-Zugangsdaten (`SMTP_PASS=canary-…`) – die Werte kommen in keiner
  Client-Datei vor, Secret-Scan bestanden.

## Datenschutz in Logs / Speicherfristen

- Nachrichten werden nicht gespeichert, nur zugestellt.
- IP-Adressen nur im Arbeitsspeicher für das Rate-Limit (max. 10 Minuten), nie geloggt.
- Server-Zugriffslogs: Sache des Hosters; Frist in der Datenschutzerklärung eintragen (Empfehlung ≤ 7–14 Tage).

## Bekannte Grenzen

1. **Rate-Limit pro Instanz:** Bei Serverless/mehreren Instanzen ist das Limit nicht global. Für höheren Schutz einen
   gemeinsamen Store (z. B. Redis/Upstash) oder Rate-Limiting/WAF des Hosters nutzen.
2. **`style-src 'unsafe-inline'`:** nötig für React-Style-Attribute und `next/font`. Risiko gering (keine Skriptausführung).
3. **Kein CAPTCHA:** bewusst (Datenschutz, Barrierefreiheit). Bei Spam-Problemen zuerst Rate-Limit verschärfen,
   ggf. datenschutzfreundliche Lösung (z. B. Friendly Captcha, EU) nachrüsten – dann Datenschutzerklärung anpassen.
4. HTTPS, TLS-Konfiguration und DDoS-Schutz liegen beim Hoster.
