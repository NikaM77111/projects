# Recherche & Quellen

Recherchezeitpunkt: **21.12.2026**, ca. 15:15–16:30 UTC.

## 1. Bisherige offizielle Website

URL: https://golden-fleece-freidrichshain.eatbu.com/?lang=de (Schreibweise „freidrichshain“ in der Domain ist original)
Plattform: DISH Website (DISH Digital Solutions GmbH, „eatbu“). Die Seite ist ein One-Pager mit Modal-Dialogen.

Abgerufen und ausgewertet: Startseite DE und EN (HTML), Speisekarte (PDF), Datenschutzerklärung (DISH-Seite),
Reservierungswidget, Bildmaterial.

| Bereich | Befund |
|---|---|
| Navigation | Speisekarte, Standort, Öffnungszeiten, Zahlungsmöglichkeiten, Galerie, Services, Rezensionen, Kontakt, Reservierung; 16 Sprachen (automatische Übersetzungen der Plattform) |
| Adresse | „Mainzer Str. 20, Ecke Scharnweber Str., 10247 Berlin, Deutschland“ |
| Telefon | +49 176 55439621 (Impressum) |
| E-Mail | goldenfleece.berlin@gmail.com |
| Öffnungszeiten | Mo–Fr 17:00–22:00, Sa–So 12:00–22:00 (identisch auf Website und im Speisekarten-PDF) |
| Zahlungsarten | Barzahlung, Kontaktloses Bezahlen, MasterCard, VISA, Debitkarte, Apple Pay, Maestro, EC-Karte |
| Services | Außenbereich, Private Veranstaltungen, Essen zum Mitnehmen, Hochzeiten |
| Speisekarte | PDF `cdn.website.dish.co/media/c9/9d/8366572/Speisekarte.pdf`, 2 Seiten (DE + EN), 48 Gerichte in 7 Kategorien, Allergenkennzeichnung A, C, D, E, G, H, L |
| Reservierung | **DISH Reservation** – Widget `https://reservation.dish.co/widget/hydra-23559f1d-58fd-4292-abeb-5797b8d23bbc` (auch als `acceptsReservations` in den strukturierten Daten). Ablauf: Personenzahl (1–12), Service (Frühstück/Brunch/Mittag/Abend), Datum/Zeit, Kontaktdaten → „Reservation Request“. Das Widget selbst lädt Google Tag Manager. |
| Karte | Google Static Maps (Zentrum 52.5134904, 13.4626687) + „Karte anzeigen“ mit Hinweis auf Übermittlung an Google |
| Kontaktformular | Name, E-Mail, Telefon, Betreff, Nachricht (Plattformfunktion) |
| Impressum | Vorname Sopiko, Nachname Morchiashvili, Mainzer Str. 20, 10247 Berlin, DE, +4917655439621, goldenfleece.berlin@gmail.com, „Lokale Steuernummer DE123456789“ |
| Datenschutz | Generischer Plattformtext (Server-Logs, Cookies, „externe Dienstleister“); nennt keine konkreten Anbieter |
| Cookies / Dritte | Cookie-Banner mit „Zustimmen“ / „Einstellungen ändern“ (kein gleichwertiges „Ablehnen“ auf erster Ebene); geladen werden u. a. Google Tag Manager (GTM-PBCVNLR), Adobe Launch (assets.adobedtm.com), Google Maps, order.dish.co, reservation.dish.co |
| Bewertungen | 4,8/5 auf der DISH-Plattform, sieben Rezensionen (Mai 2025 – Mai 2026) |
| Bilder | 5 Fotos (IMG-1163 … IMG-1168): Khachapuri, Khinkali, gedeckte Tische |

### Übernommen
Adresse, Telefon, E-Mail, Öffnungszeiten, Zahlungsarten, Services, komplette Speisekarte (DE + EN),
Reservierungsanbieter (als Link), Kartenkoordinaten, Betreibername für das Impressum.

### Bewusst nicht übernommen
- **„Lokale Steuernummer DE123456789“** – das Format ist das einer USt-IdNr. und die Ziffernfolge ist ein typischer
  Platzhalter. Eine Steuernummer ist im Impressum ohnehin keine Pflichtangabe. Markiert zur Klärung.
- **Bewertungen/Sterne** – Plattforminhalte Dritter; keine Rechte geklärt; keine Bewertungs-Markups (Google-Richtlinien zu
  selbst bereitgestellten Bewertungen). Optional nach Klärung als Zitate mit Quelle.
- **Fotos** – zunächst zurückgehalten; nach Bestätigung der Nutzungsrechte durch den Auftraggeber (21.12.2026) eingebunden (siehe `PHOTO-SHOTLIST.md`).
- **Datenschutztext** – generischer Plattformtext, passt nicht zur neuen Implementierung.
- **Google Tag Manager / Adobe / Google Maps** – auf der neuen Website nicht eingesetzt.

## 2. Drittquellen (nur zur Plausibilisierung)

| Quelle | Aussage | Bewertung |
|---|---|---|
| [Top10 Berlin – Golden Fleece Friedrichshain](https://www.top10berlin.de/de/cat/essen-267/georgische-restaurants/golden-fleece-friedrichshain) | Mainzer Straße 20, Khachapuri aus dem Steinofen | deckt sich mit dem Speisekarten-PDF („Im Steinofen gebacken“) |
| [speisekarte.de – Golden Fleece Friedrichshain](https://www.speisekarte.de/berlin/restaurant/golden_fleece_friedrichshain/speisekarte) | Auszug: Khinkali mit Fleisch 14,50 €, Soko Golden Fleece 14,00 €, Stubenküken 21,50 € | deckt sich mit dem PDF |
| [speisekarte.de – Golden Fleece (Torstraße 69)](https://www.speisekarte.de/berlin/restaurant/golden_fleece), [visitBerlin](https://www.visitberlin.de/de/blog/top-11-georgische-restaurants-berlin), [Berliner Kurier](https://www.berliner-kurier.de/article/5-georgische-restaurants-mit-authentischer-kueche-341875) | Ein „Golden Fleece“ an der **Torstraße 69 (Mitte)**, Di–So 12–20 Uhr, Eröffnung 2020 als Lieferdienst | **Nicht eindeutig demselben Betrieb zuzuordnen** → nicht verwendet. Ob es sich um eine Schwester-Filiale handelt, ist vom Betreiber zu klären (Abgrenzung auf der Website, ggf. Verlinkung). |
| [Quandoo – Golden Fleece](https://www.quandoo.de/en/place/golden-fleece-87890/reviews) | Eintrag „Golden Fleece“ | Standort nicht geprüft → nicht verwendet |

## 3. Widersprüche innerhalb der offiziellen Quellen

Alle im Code mit `check:` markiert (`src/content/menu.ts`) und in `OPEN-ITEMS.md` gelistet:

1. **Qatmis Salata** – deutscher Teil 14,50 €, englischer Teil 12,50 € (übernommen: 14,50 €, deutsche Fassung).
2. **Kubdari** – nur englischer Teil „SPICY“ (übernommen: als scharf gekennzeichnet).
3. **Kababi** – Allergen A nur im englischen Teil (übernommen: A).
4. **Ojakhuri Soko** – nur deutscher Teil „VEGAN“ (übernommen: vegan).
5. **Chashushuli** – DE „gegärten Tomaten“ vs. EN „cooked tomatoes“ (übernommen: Original-DE-Wortlaut).
6. **Oraguli Bajeshi** und **Mtsvadi Lachs** – Lachsgerichte ohne Allergen D (Fisch).
7. **Badrijani Nigvsit** – Beschreibung nennt Sellerie, Allergen L fehlt.
8. Allergenlegende nennt nur 7 der 14 Hauptallergene der LMIV (z. B. kein Senf, Sesam, Soja, Sulfite) – Vollständigkeit prüfen.

Offensichtliche Tippfehler wurden korrigiert („geogischen“ → „georgischen“, „gefühlt“ → „gefüllt“, EN „geological spices“ → „Georgian spices“).

## 4. Kulturelle Referenz (Über-uns-Text)

Der Text verwendet ausschließlich allgemein bekannte Fakten (Argonautensage; Kolchis an der Ostküste des Schwarzen
Meeres, heute Westgeorgien) sowie Gerichte, die auf der offiziellen Speisekarte stehen. Es wird keine Geschichte des
Restaurants, keine Tradition und keine Auszeichnung behauptet. Eine Gästebewertung auf der bisherigen Website bestätigt,
dass der Namensbezug zur georgischen Mythologie vom Publikum so verstanden wird; der Betreiber sollte den Text dennoch freigeben.
