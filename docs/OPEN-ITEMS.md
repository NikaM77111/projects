# Offene Punkte – vor Veröffentlichung zu klären

Stand 21.12.2026. Im Code sind offene Rechtsangaben als gelb markierte `<Todo>`-Elemente sichtbar
(`src/content/legal/`), offene Speisekarten-Fragen als `check:` in `src/content/menu.ts`.

## A. Vom Betreiber zu bestätigende Angaben

| # | Angabe | Aktueller Wert (Quelle: bisherige Website) | Datei |
|---|---|---|---|
| A1 | Telefonnummer | +49 176 55439621 | `src/content/restaurant.ts` |
| A2 | E-Mail-Adresse (auch Empfänger des Formulars) | goldenfleece.berlin@gmail.com | dto. |
| A3 | Öffnungszeiten | Mo–Fr 17–22, Sa–So 12–22 | dto. |
| A4 | Angebote | Außenbereich, private Feiern, Mitnehmen, Hochzeiten | dto. |
| A5 | Zahlungsarten | Bar, kontaktlos, Mastercard, Visa, Debitkarte, Apple Pay, Maestro, EC-Karte | dto. |
| A6 | Reservierungslink DISH Reservation weiterhin aktiv und gewünscht | `reservation.dish.co/widget/hydra-23559f1d-…` | dto. |
| A7 | Speisekarte aktuell (Stand des PDFs unbekannt) | 48 Gerichte | `src/content/menu.ts` |
| A8 | Widersprüche in der Speisekarte (8 Punkte, siehe `RESEARCH.md` §3) | – | dto. |
| A9 | Allergenkennzeichnung vollständig und richtig (LMIV, 14 Hauptallergene) | 7 Kennbuchstaben | dto. |
| A10 | Über-uns-Text (Argonautensage, Gerichte) freigeben | – | `src/i18n/de.ts`, `en.ts` |
| A11 | Verhältnis zum „Golden Fleece“ in der Torstraße 69 | unklar | – |
| A12 | Logo / Wortmarke (keines geliefert, derzeit Textwortmarke) | – | `src/components/Wordmark.tsx` |
| A13 | Nutzungsrechte an den 5 Fotos – laut Auftraggeber vorhanden; schriftliche Bestätigung des Fotografen/Inhabers aufbewahren | eingebunden | `src/content/photos.ts`, `PHOTO-SHOTLIST.md` |

## B. Rechtlich zu bestätigende / zu ergänzende Angaben

| # | Punkt | Hinweis |
|---|---|---|
| B1 | Betreiber/Inhaber | „Sopiko Morchiashvili“ laut altem Impressum – vollständiger Name und Rolle bestätigen |
| B2 | Rechtsform (§ 5 Abs. 1 DDG) | z. B. Einzelunternehmen; bei GmbH/UG zusätzlich Registergericht, HRB-Nr., Vertretungsberechtigte |
| B3 | USt-IdNr. / Wirtschafts-ID | nur angeben, falls vorhanden. „DE123456789“ **nicht** verwenden (Platzhalter-Format) |
| B4 | Verbraucherstreitbeilegung (§ 36 VSBG) | Formulierung bestätigen |
| B5 | Hosting-Anbieter, Log-Speicherdauer, AV-Vertrag | in Datenschutzerklärung §3 eintragen |
| B6 | SMTP-Versanddienst und AV-Vertrag | Datenschutzerklärung §5 |
| B7 | Gmail als Geschäftspostfach | Privates Gmail hat keinen AV-Vertrag; Empfehlung: Google Workspace mit AVV oder EU-Mailanbieter |
| B8 | Rolle von DISH (Auftragsverarbeiter vs. eigener Verantwortlicher), Anschrift DISH | Datenschutzerklärung §7 |
| B9 | Angemessenheitsbeschluss Vereinigtes Königreich (OpenStreetMap) | Gültigkeit zum Veröffentlichungsdatum prüfen |
| B10 | Anschrift Berliner Datenschutzbeauftragte | prüfen |
| B11 | Datenschutzbeauftragter (§ 38 BDSG) | i. d. R. nicht erforderlich unter 20 Personen mit ständiger Datenverarbeitung – bestätigen |
| B12 | Barrierefreiheitsstärkungsgesetz (BFSG) | Gilt für bestimmte Dienstleistungen im elektronischen Geschäftsverkehr. Kleinstunternehmen (< 10 Beschäftigte **und** ≤ 2 Mio. € Umsatz/Bilanz) sind bei Dienstleistungen ausgenommen. Die Website schließt keine Verträge online ab (Reservierung läuft über DISH). Anwendbarkeit vom Betreiber/Rechtsberatung prüfen lassen – die Ausnahme wurde **nicht** unterstellt; die Website erfüllt unabhängig davon die automatisiert prüfbaren WCAG-2.2-AA-Kriterien. |
| B13 | Englische Rechtstexte | Höflichkeitsübersetzung, professionell prüfen lassen; verbindlich ist die deutsche Fassung |
| B14 | Gesamte Rechtstexte | juristische Prüfung erforderlich – die technische Umsetzung ersetzt sie nicht |

## C. Externe Konfiguration

| # | Punkt |
|---|---|
| C1 | Domain wählen, `SITE_URL` setzen |
| C2 | Hoster wählen (EU), Deployment, HTTPS |
| C3 | SMTP-Konto anlegen, `SMTP_*`, `CONTACT_FROM` im Secret-Store setzen; SPF/DKIM/DMARC der Absenderdomain |
| C4 | Nach Livegang: Formular real testen, Header prüfen, Google Business Profile auf neue URL umstellen |
| C5 | Rate-Limiting/WAF des Hosters bei Multi-Instanz-Betrieb |
| C6 | Bisherige DISH-Website: Weiterleitung oder Abschaltung klären (doppelter Inhalt, alte Cookie-Lösung) |

## D. Technische Restpunkte (nicht blockierend)

- Rate-Limit ist pro Serverinstanz im Arbeitsspeicher (siehe `SECURITY.md`).
- JavaScript-Bundle ~470 KB unkomprimiert (Next.js/React-Basis); LCP im Labortest < 1,7 s – akzeptabel, aber kein Minimal-Footprint.
- Speisekarten-Sprungnavigation hebt die aktuell sichtbare Kategorie nicht hervor.
- Core Web Vitals nur im Labor gemessen; Felddaten (CrUX) erst nach Livegang verfügbar.
- Test auf echten Mobilgeräten wurde nicht durchgeführt (nur Emulation in Chromium).
