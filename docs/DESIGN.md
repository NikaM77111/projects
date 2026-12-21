# Design: Recherche, Checkliste, Designsystem, Audit

## 1. Recherche: Was Websites generisch / „nach KI“ aussehen lässt

Quellen (abgerufen 21.12.2026, per Websuche; überwiegend Fach-Blogs und Meinungsbeiträge, keine systematischen Studien):
- [DEV: How to fix the AI-generated look in your frontend](https://dev.to/alanwest/how-to-fix-the-ai-generated-look-in-your-frontend-1ahh)
- [DEV: Why every AI-built website looks the same – blame Tailwind's indigo-500](https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p)
- [UX Collective: AI design isn't ugly, it's fluent – and that's the problem](https://uxdesign.cc/ai-design-isnt-ugly-it-s-fluent-and-thats-the-problem-131b2f4eb78c)
- [Creative Bloq: Everything looks the same. Now what?](https://www.creativebloq.com/ai/everything-looks-the-same-now-what)
- [Brafton: We've seen this website before](https://www.brafton.com/blog/graphics/weve-seen-this-website-before-ai-design-and-development/)
- [Search Engine Journal: 7 common AI website mistakes](https://searchenginejournal.com/7-common-ai-website-mistakes-that-are-easy-to-avoid/574196/)

Wiederkehrende Befunde: Modelle und Baukästen konvergieren auf den „Mittelwert“ des Webs – zentrierter Hero mit
Riesen-Headline, drei gleich große Feature-Karten, abgerundete Karten mit weichen Schatten, Lila-/Indigo-Verläufe,
Glas-Effekte, Inter als Standardschrift, gleichförmige Abstände, Icon-Sets ohne Bezug, austauschbare Superlative
(„authentisch“, „unvergesslich“, „mit Liebe gemacht“), Stock-/KI-Food-Fotos.
*Tatsächliche Designprobleme* davon: fehlende Hierarchie, gleichförmige Abschnitte, Inhalte ohne konkrete Fakten.
*Geschmacksfragen*: Farbe Lila, runde Ecken an sich.

Referenzen hochwertiger Restaurant-Websites (über Roundups recherchiert, Seiten selbst nicht im Detail vermessen):
[Framer-Roundup (u. a. De la Visitation – editoriales Typosystem, viel Raum)](https://framer.com/blog/restaurant-website-design-examples/),
[ManyPixels (Eleven Madison Park – Typografie und Abstand tragen das Design)](https://www.manypixels.co/blog/web-design/restaurant-website-design-examples),
[DesignRush (Traktørstedet Ludvigslyst – Serif-Typografie mit Herkunftsbezug)](https://www.designrush.com/best-designs/websites/traktoerstedet-ludvigslyst-website-design).
Gemeinsam: wenige, große Entscheidungen; Typografie statt Dekoration; echte Fotos; Fakten (Adresse, Zeiten, Karte) sofort greifbar.

## 2. Checkliste für Golden Fleece

- [x] Kein zentrierter Standard-Hero; asymmetrisches Raster, Headline mit konkretem Ort statt Werbeversprechen
- [x] Keine Karten-Raster mit Schatten; Gliederung durch Haarlinien und Raster
- [x] Keine Verläufe, keine Glas-Effekte, keine Schatten
- [x] Eckradius 2 px statt „Pillen“
- [x] Farbpalette aus Material/Herkunft abgeleitet, nicht aus Framework-Defaults
- [x] Schriftpaarung bewusst gewählt (nicht Inter/Poppins/Playfair)
- [x] Eigenes, kulturell begründetes Gestaltungselement (georgische Schrift Mkhedruli)
- [x] Keine Icon-Sammlung; nur drei funktionale Strichicons in der Mobilleiste
- [x] Texte mit Fakten (Ecke, Uhrzeiten, Gerichte von der Karte); keine Superlative, keine erfundenen Geschichten
- [x] Keine Scroll-Animationen; Bewegung nur bei Hover/Fokus, `prefers-reduced-motion` respektiert
- [x] Abschnitte unterscheiden sich im Aufbau (Fakten-Leiste, Zitat-/Namensblock, dunkles Karten-Register, Liste, Galerie, Karte)
- [x] Echte Fotos statt Stock/KI
- [x] Mobile eigenständig gestaltet (Daumenleiste, Vollbild-Navigation, Sprungleiste in der Karte)

## 3. Designsystem

**Farben** (`src/app/globals.css`, `@theme`)

| Token | Wert | Herleitung / Einsatz |
|---|---|---|
| paper | #F3EDE2 | ungebleichtes Leinen – Grund |
| paper-2 | #E9E0CF | abgesetzte Flächen |
| ink | #1F1C19 | warmes Anthrazit – Text (Kontrast 15:1) |
| ink-soft | #4A443D | Sekundärtext (8:1) |
| wine / wine-deep | #6B1F2A / #4A141C | Saperavi-Rotwein – Primäraktion, Kartenband |
| brass / brass-ink / brass-light | #A07A38 / #7A5A22 / #D2AE6A | „Goldenes Vlies“ – Linien, Kicker; brass-ink für kleine Schrift auf Papier (AA), brass-light auf Dunkel |
| moss | #4E5A3C | Kennzeichnung vegan/scharf |
| line | #CFC3AD | Haarlinien |

**Typografie** – Newsreader (Serif mit optischen Größen, Headlines), Hanken Grotesk (Fließtext, sachlich, gut lesbar
bei 17 px), Noto Serif Georgian (georgischer Name). Alle SIL OFL 1.1, selbst gehostet, nur Latin-Subset + Georgisch.
Skala: Display clamp(2.25–4.25 rem), Titel clamp(1.75–2.75 rem), Text 1.0625 rem / 1.6, Kicker 0.75 rem Versalien +0.16 em.

**Signatur-Elemente**
- „ოქროს საწმისი“ (Golden Fleece auf Georgisch) senkrecht neben dem Hero-Bild und groß im Namensblock.
- Georgische Buchstaben ა ბ გ დ … als Zählung in Listen (Karte, Angebote, Mobilmenü) statt Icons/Ziffern.
- Fakten-Leiste unter dem Hero wie ein Zeitungskopf (Adresse · Zeiten · Telefon).
- Speisekarte gesetzt wie eine gedruckte Karte: Name links, Preis rechts in Tabellenziffern, Haarlinien.

**Raster/Abstand** – 12-Spalten-Raster ab 768 px, max. 78 rem, Ränder 20/40 px; vertikaler Rhythmus 64/96/112 px.
**Komponenten** – Button (primär weinrot, sekundär Kontur), Pfeil-Link mit Messing-Unterstreichung, Kicker, Haarlinie, Platzhalter.

## 4. Design-Audit-Bericht (iterativ, im Browser geprüft)

Konkrete Stellen, die zunächst generisch oder fehlerhaft wirkten – und was geändert wurde:

| # | Befund im ersten Entwurf | Maßnahme | Status |
|---|---|---|---|
| 1 | Hero-Headline als typischer Slogan-Kandidat („Authentische georgische Küche …“) | durch Ortsangabe ersetzt: „Georgische Küche an der Ecke Mainzer und Scharnweberstraße.“ | behoben |
| 2 | Angebote (Außenbereich, Feiern …) als 2×2-Kartenraster mit Icons geplant | Haarlinien-Liste mit georgischen Buchstaben, keine Icons | behoben |
| 3 | Über-uns drohte erfundene Gründungsgeschichte zu brauchen | Text über die Herkunft des Namens (Argonauten/Kolchis) + Gerichte von der Karte – nur belegbare Aussagen | behoben |
| 4 | Galerie-Raster mit Lücken (unregelmäßige Kacheln) | festes 3-Spalten-Raster mit dichtem Fluss, ein hohes + ein breites Bild | behoben |
| 5 | Kartenhinweis lag über der Skizze und verdeckte Straßennamen | Hinweis unter die Skizze; Markierung auf die Kreuzung selbst gesetzt (keine geratene Ecke) | behoben |
| 6 | Mobil: Wortmarke + georgischer Name brach unschön um, Header bei 320 px zweizeilig | georgischer Name im Header erst ab Tablet, kompaktere Bedienelemente | behoben |
| 7 | Senkrechter georgischer Schriftzug berührte auf dem iPad den Fließtext; Kontrast zu schwach (axe) | erst ab 1024 px, größerer Spaltenabstand, dunkleres Messing | behoben |
| 8 | Mobilmenü-Overlay unsichtbar (backdrop-filter am Header) – typischer „Effekt ohne Zweck“ | Blur entfernt, deckender Header | behoben |
| 9 | Querformat Smartphone: Header + Leiste nahmen ⅓ der Höhe | Header nicht sticky und Leiste ausgeblendet bei ≤ 480 px Höhe | behoben |

Bewertung (Selbsteinschätzung, kein externes Review):

| Kriterium | Einschätzung |
|---|---|
| Eigenständigkeit | Georgische Typografie, Leinen/Wein/Messing, Zeitungs-Faktenleiste – nicht vorlagentypisch |
| Authentizität | Alle Inhalte aus offiziellen Quellen; keine erfundenen Aussagen |
| Typografie | bewusste Paarung, optische Größen, Tabellenziffern, Silbentrennung |
| Farbe | begründete Palette, Kontraste AA (axe ohne Befund) |
| Bildsprache | echte Fotos; Qualität (Smartphone, Kunstlicht) ist der schwächste Punkt → Shotlist |
| Layout / Hierarchie | asymmetrisch, je Abschnitt eigener Aufbau, klare erste Aktion |
| Text | sachlich, konkret, ohne Superlative |
| Responsiveness / Mobile | eigene Mobilmuster, 9 Viewports + 200 % Schrift ohne Überlauf |
| Konsistenz | ein Token-Set, wiederkehrende Kicker/Haarlinien/Buchstabenzählung |
| Abgrenzung KI-Muster | Checkliste oben vollständig erfüllt |

Offen: Vergleich mit Referenzseiten erfolgte nur über deren Beschreibungen in Roundups, nicht durch eigenes
Vermessen. Ein Logo fehlt (Textwortmarke als Übergang).
