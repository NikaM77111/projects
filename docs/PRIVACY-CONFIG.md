# Datenschutz- und Consent-Konfiguration

## Grundsatz

Die Website lädt beim Besuch **nichts** von Dritten und setzt **keine Cookies**. Deshalb gibt es bewusst **keinen
Cookie-Banner beim ersten Besuch** – ein Einwilligungsdialog ohne einwilligungsbedürftige Technik wäre irreführend.
Die einzige optionale Technologie (OpenStreetMap-Karte) wird per Zwei-Klick-Lösung bzw. gespeicherter Einwilligung geladen.

## Kategorien

| Kategorie | Inhalt | Standard | Rechtsgrundlage |
|---|---|---|---|
| Technisch notwendig | localStorage-Eintrag `gf-consent` mit `{v, externalMedia, at}` – nur wenn der Nutzer eine Auswahl trifft | – | § 25 Abs. 2 Nr. 2 TDDDG |
| Externe Medien: OpenStreetMap | interaktive Karte (iframe `www.openstreetmap.org`) auf Start- und Kontaktseite | **aus** | Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG |
| Statistik / Marketing | – nicht vorhanden – | – | – |

## Bedienung

- **Einmalig laden:** Button „Interaktive Karte laden“ unter der lokalen Lageskizze (speichert nichts).
- **Merken:** Checkbox „Auswahl merken“ beim Laden → speichert Einwilligung.
- **Einstellungen / Widerruf:** „Datenschutz-Einstellungen“ im Footer jeder Seite und in der Datenschutzerklärung.
  Dialog mit Schalter, „Alle ablehnen“, „Alle erlauben“ (gleich gestaltet), „Auswahl speichern“. Widerruf entfernt die Karte sofort.
- Keine vorangekreuzten Optionen, keine Dark Patterns, Dialog per Tastatur und auf 320 px vollständig bedienbar.
- Dokumentation der Einwilligung: Zeitstempel `at` und Version `v` im lokalen Speicher. Eine serverseitige
  Protokollierung findet nicht statt (wäre selbst eine zusätzliche Datenverarbeitung).

## Liste aller Drittanbieter

| Anbieter | Wofür | Wann fließen Daten | Status |
|---|---|---|---|
| Hosting-Anbieter | Auslieferung, Server-Logs | jeder Aufruf | **noch zu wählen** |
| SMTP-Versanddienst | Versand Kontaktformular | beim Absenden | **noch zu wählen** |
| Google (Gmail-Postfach des Restaurants) | Empfang der Nachrichten | beim Absenden / bei E-Mail | Betreiber prüfen (AVV) |
| OpenStreetMap Foundation (UK) | interaktive Karte | nur nach Klick/Einwilligung | implementiert |
| DISH Digital Solutions GmbH (DISH Reservation) | Online-Reservierung | nur nach Klick auf den Link (neuer Tab, Seite des Anbieters) | verlinkt, nicht eingebunden |
| Google Maps | Link „In Google Maps öffnen“ | nur nach Klick (normale Navigation) | einfacher Link |
| Google Fonts | – | **nie** (Schriften selbst gehostet, nur beim Build geladen) | – |

Nicht eingesetzt (im Gegensatz zur alten Website): Google Tag Manager, Google Analytics, Adobe Launch, Google Maps Embed,
Social-Media-Plugins, Tracking-Pixel.

## Netzwerkprüfung (automatisiert, Chromium)

Getestet mit `tests/e2e/run.mjs` (Ergebnisse in `TEST-REPORT.md`):
1. Erster Besuch, alle 12 Seiten: 0 Cookies, 0 localStorage-Einträge, 0 Requests an fremde Hosts.
2. „Alle ablehnen“: Auswahl gespeichert, nach Reload weiter 0 externe Requests.
3. Individuelle Einwilligung (Schalter + Speichern): erst danach Requests an `www.openstreetmap.org`.
4. „Alle erlauben“: Karte lädt.
5. Widerruf: iframe wird entfernt.
6. Erneuter Besuch nach Widerruf: 0 externe Requests.

Hinweis: In der Testumgebung blockiert die Netzwerk-Policy `www.openstreetmap.org`; geprüft wurde deshalb, **dass und
wann** der Browser die Anfrage auslöst, nicht die Darstellung der Kartenkacheln.

## Pflege

Wird ein neuer Dienst eingebunden (z. B. Analyse, Instagram-Feed, eingebettetes Reservierungswidget), müssen
`src/lib/consent.ts` (Kategorie), `src/components/PrivacySettings.tsx`, `src/lib/security.ts` (CSP) und die
Datenschutzerklärung angepasst werden. Erst dann ist ein Banner beim ersten Besuch sinnvoll.
