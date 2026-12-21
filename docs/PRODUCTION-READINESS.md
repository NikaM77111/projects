# Production Readiness Report

Stand: 21.12.2026 · Grundlage: tatsächlich durchgeführte Prüfungen (siehe `TEST-REPORT.md`).
Statuswerte ausschließlich: BESTANDEN · NICHT BESTANDEN · NICHT GETESTET · BETREIBER MUSS ANGABEN BESTÄTIGEN · EXTERNE KONFIGURATION ERFORDERLICH

| Bereich | Status | Begründung |
|---|---|---|
| Design | BESTANDEN | Im Browser auf 9 Viewports geprüft, 9 Audit-Befunde behoben (`DESIGN.md`). Selbstbewertung, kein externes Review. |
| Responsiveness | BESTANDEN | 9 Viewports × 12 Seiten ohne Überlauf; 320 px mit 200 % Schrift ohne Überlauf. |
| Mobile UX | BESTANDEN | Mobile Audit mit 10 behobenen Problemen; Touch-Ziele ≥ 44 px; nur Emulation, keine echten Geräte. |
| Navigation | BESTANDEN | Alle Links erreichbar, Mobilmenü inkl. Tastatur/Escape/Fokus, Sprachwechsel. |
| Speisekarte | BETREIBER MUSS ANGABEN BESTÄTIGEN | Technisch vollständig (48 Gerichte, Allergene, Anker). Aktualität und 8 Widersprüche im Original-PDF klären. |
| Reservierung | BETREIBER MUSS ANGABEN BESTÄTIGEN | Offizieller DISH-Reservierungslink + Telefon/E-Mail; keine simulierten Buchungen. Fortbestand des DISH-Zugangs bestätigen; Buchung selbst nicht getestet. |
| Kontaktformular | BESTANDEN | Validierung, Spam-/CSRF-/Rate-Limit-Schutz, ehrliche Fehler- und Erfolgszustände – getestet. |
| E-Mail-Versand | EXTERNE KONFIGURATION ERFORDERLICH | Mit lokalem SMTP-Server real getestet; produktive SMTP-Zugangsdaten fehlen. |
| Cookie-Consent | BESTANDEN | Alle 6 Szenarien im Netzwerkverkehr geprüft; keine Cookies, kein Tracking, Karte nur nach Einwilligung. |
| Datenschutz | BETREIBER MUSS ANGABEN BESTÄTIGEN | Erklärung passt zur Implementierung; Hoster, SMTP-Dienst, DISH-Rolle, Gmail-AVV offen; juristische Prüfung nötig. |
| Impressum | BETREIBER MUSS ANGABEN BESTÄTIGEN | Name/Anschrift/Kontakt aus altem Impressum; Rechtsform und ggf. USt-IdNr. fehlen; Platzhalter-Steuernummer nicht übernommen. |
| API-Key-Sicherheit | BESTANDEN | Secrets nur serverseitig; Secret-Scan inkl. Canary-Build bestanden; `.gitignore`/`.env.example` korrekt. |
| IT-Sicherheit | BESTANDEN | Header, CSP mit Nonce, CSRF, Validierung, Rate-Limit getestet; 0 Audit-Befunde. HTTPS auf echter Domain noch nicht prüfbar. |
| SEO | BESTANDEN | Titel/Descriptions je Seite und Sprache, Canonical + hreflang, Open Graph, Sitemap, robots.txt, schema.org Restaurant nur mit verifizierten Angaben (keine Bewertungen). `SITE_URL` muss gesetzt werden. |
| Accessibility | BESTANDEN | axe-core WCAG 2.2 A/AA: 0 Verstöße (24 Kombinationen), Tastatur, Skip-Link, Fokus, reduzierte Bewegung. Manueller Screenreader-Test NICHT GETESTET. |
| Performance | BESTANDEN | Labor (gedrosselt): LCP 0,8–1,6 s, CLS ≤ 0,03. Felddaten erst nach Livegang. |
| Build und Tests | BESTANDEN | TypeScript, ESLint, 10 Unit-Tests, Build, 38 E2E-Tests grün. |

## Vor dem Livegang zwingend

1. Angaben aus `OPEN-ITEMS.md` Teil A und B durch den Betreiber bestätigen bzw. ergänzen (gelbe Markierungen im Impressum/Datenschutz entfernen).
2. Juristische Prüfung von Impressum und Datenschutzerklärung.
3. Hoster und SMTP-Dienst wählen, Environment Variables setzen, deployen, Formular real testen.
4. Schriftliche Bestätigung der Bildrechte aufbewahren.

**Es wird ausdrücklich nicht behauptet, dass die Website rechtskonform ist.** Die technische Umsetzung ersetzt keine Rechtsberatung.
