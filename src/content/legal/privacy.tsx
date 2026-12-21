import { restaurant } from "@/content/restaurant";
import { CONSENT_KEY } from "@/lib/consent-key";
import { PrivacySettingsButton } from "@/components/PrivacySettingsButton";
import { Todo } from "./Todo";

const a = restaurant.address;
const STAND = "21.12.2026";

/**
 * Privacy policy – written for exactly what this codebase does (see docs/PRIVACY-CONFIG.md).
 * If a feature or provider changes, this text must change with it.
 */
export function PrivacyDe() {
  return (
    <>
      <h2>1. Verantwortlicher</h2>
      <p>
        {restaurant.operator.name}, {restaurant.name}, {a.street}, {a.postalCode} {a.city}
        <br />
        Telefon: <a href={`tel:${restaurant.phone.href}`}>{restaurant.phone.display}</a>, E-Mail:{" "}
        <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
      </p>
      <p>Ein Datenschutzbeauftragter ist nicht benannt. <Todo>vom Betreiber zu bestätigen (§ 38 BDSG)</Todo></p>

      <h2>2. Überblick</h2>
      <ul>
        <li>Diese Website setzt keine Cookies.</li>
        <li>Wir nutzen keine Analyse-, Statistik-, Tracking- oder Marketingdienste und keine Social-Media-Plugins.</li>
        <li>Schriftarten werden von unserem eigenen Server geladen; beim Seitenaufruf werden keine Daten an Google oder andere Schriftanbieter übertragen.</li>
        <li>Inhalte von Drittanbietern (Karte) werden nur nach Ihrem ausdrücklichen Klick bzw. Ihrer Einwilligung geladen.</li>
      </ul>

      <h2>3. Hosting und Server-Logfiles</h2>
      <p>
        Die Website wird gehostet bei <Todo>Hosting-Anbieter mit Anschrift ergänzen</Todo>. Beim Aufruf verarbeitet der
        Server technisch notwendige Daten: IP-Adresse, Datum und Uhrzeit, aufgerufene Adresse, übertragene Datenmenge,
        Statuscode, Browsertyp und Betriebssystem sowie die zuvor besuchte Seite (Referrer), soweit Ihr Browser sie
        übermittelt.
      </p>
      <p>
        Zweck ist die Auslieferung der Website sowie die Sicherheit und Stabilität des Betriebs (z. B. Abwehr von
        Angriffen). Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Die Logdaten werden nach{" "}
        <Todo>Speicherdauer laut Hoster ergänzen, z. B. 7 Tage</Todo> gelöscht, sofern sie nicht zur Aufklärung eines
        Sicherheitsvorfalls benötigt werden. Mit dem Hoster besteht ein Vertrag zur Auftragsverarbeitung nach Art. 28
        DSGVO. <Todo>bestätigen</Todo>
      </p>

      <h2>4. Speicherung Ihrer Datenschutz-Auswahl</h2>
      <p>
        Wenn Sie in den Datenschutz-Einstellungen eine Auswahl treffen oder beim Laden der Karte „Auswahl merken“
        anklicken, speichern wir Ihre Entscheidung im lokalen Speicher (localStorage) Ihres Browsers unter dem Schlüssel{" "}
        <code>{CONSENT_KEY}</code> (Inhalt: Ihre Auswahl und der Zeitpunkt). Die Information verlässt Ihr Gerät nicht.
        Die Speicherung ist unbedingt erforderlich, um Ihre Auswahl zu beachten (§ 25 Abs. 2 Nr. 2 TDDDG; Art. 6 Abs. 1
        lit. c i. V. m. Art. 7 Abs. 1 DSGVO). Sie können den Eintrag jederzeit über die Datenschutz-Einstellungen ändern
        oder über Ihren Browser löschen.
      </p>

      <h2>5. Kontaktformular</h2>
      <p>
        Wenn Sie uns über das Kontaktformular schreiben, verarbeiten wir Ihren Namen, Ihre E-Mail-Adresse, Ihre
        Nachricht und – falls Sie sie angeben – Ihre Telefonnummer, um Ihre Anfrage zu beantworten. Rechtsgrundlage ist
        Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Anfrage auf einen Vertrag zielt (z. B. eine Feier), im Übrigen Art. 6
        Abs. 1 lit. f DSGVO (Beantwortung von Anfragen).
      </p>
      <p>
        Die Angaben werden nicht auf dem Webserver gespeichert, sondern unmittelbar als E-Mail an unser Postfach
        übermittelt. Für den Versand nutzen wir <Todo>E-Mail-Versanddienst (SMTP) mit Anschrift ergänzen</Todo>. Unser
        Postfach {restaurant.email} wird von Google (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland)
        betrieben; dabei ist eine Übermittlung an Google LLC in den USA möglich, die unter dem EU-US Data Privacy
        Framework zertifiziert ist (Art. 45 DSGVO). <Todo>bestätigen; ggf. geschäftliches Postfach mit AV-Vertrag nutzen</Todo>
      </p>
      <p>
        Zum Schutz vor Missbrauch wird Ihre IP-Adresse kurzzeitig im Arbeitsspeicher des Servers verarbeitet, um die
        Anzahl der Anfragen zu begrenzen (höchstens 10 Minuten, keine dauerhafte Speicherung, kein Logging; Art. 6 Abs. 1
        lit. f DSGVO). Wir löschen Ihre Nachricht, sobald Ihr Anliegen erledigt ist, es sei denn, gesetzliche
        Aufbewahrungspflichten (z. B. für Handelsbriefe) stehen entgegen.
      </p>

      <h2>6. Kontakt per E-Mail oder Telefon</h2>
      <p>
        Wenn Sie uns per E-Mail oder telefonisch kontaktieren, verarbeiten wir Ihre Angaben zur Bearbeitung Ihres
        Anliegens (Art. 6 Abs. 1 lit. b bzw. f DSGVO). Für E-Mails gelten die Hinweise zu unserem Postfach in Abschnitt 5.
      </p>

      <h2>7. Online-Reservierung über DISH Reservation</h2>
      <p>
        Für Online-Reservierungen verlinken wir auf DISH Reservation, einen Dienst der DISH Digital Solutions GmbH{" "}
        <Todo>Anschrift ergänzen</Todo>. Der Reservierungsdienst ist auf unserer Website nicht eingebunden; es werden
        keine Daten an DISH übertragen, solange Sie den Link nicht anklicken. Nach dem Klick öffnet sich die Website des
        Anbieters; dort gelten dessen Datenschutzhinweise. Die Angaben Ihrer Reservierungsanfrage (z. B. Name, Kontaktdaten,
        Datum, Personenzahl) erhalten wir über DISH, um Ihre Reservierung zu bearbeiten (Art. 6 Abs. 1 lit. b DSGVO).{" "}
        <Todo>Rollenverteilung mit DISH prüfen (Auftragsverarbeitung oder eigene Verantwortlichkeit) und hier präzisieren</Todo>
      </p>

      <h2>8. Karte (OpenStreetMap)</h2>
      <p>
        Auf der Startseite und der Kontaktseite zeigen wir zunächst nur eine lokal gespeicherte Lageskizze. Erst wenn Sie
        „Interaktive Karte laden“ anklicken oder dies in den Datenschutz-Einstellungen erlaubt haben, wird eine Karte der
        OpenStreetMap Foundation (St John’s Innovation Centre, Cowley Road, Cambridge, CB4 0WS, Vereinigtes Königreich)
        geladen. Dabei werden insbesondere Ihre IP-Adresse und technische Browserdaten an die OpenStreetMap Foundation
        übertragen. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Für das
        Vereinigte Königreich besteht ein Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO).{" "}
        <Todo>Gültigkeit des Angemessenheitsbeschlusses vor Veröffentlichung prüfen</Todo> Datenschutzhinweise:{" "}
        <a href="https://osmfoundation.org/wiki/Privacy_Policy" target="_blank" rel="noopener noreferrer">osmfoundation.org/wiki/Privacy_Policy</a>.
      </p>
      <p>
        Die Links „In OpenStreetMap öffnen“ und „In Google Maps öffnen“ sind einfache Links. Daten werden erst übertragen,
        wenn Sie sie anklicken; dann gelten die Datenschutzhinweise des jeweiligen Anbieters.
      </p>

      <h2>9. Widerruf Ihrer Einwilligung</h2>
      <p>
        Sie können eine erteilte Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3 DSGVO) –
        über die <PrivacySettingsButton label="Datenschutz-Einstellungen" className="!inline !min-h-0 underline" />, die
        Sie auch im Fußbereich jeder Seite finden.
      </p>

      <h2>10. Ihre Rechte</h2>
      <p>Sie haben nach der DSGVO das Recht auf</p>
      <ul>
        <li>Auskunft über Ihre bei uns verarbeiteten Daten (Art. 15),</li>
        <li>Berichtigung unrichtiger Daten (Art. 16),</li>
        <li>Löschung (Art. 17) und Einschränkung der Verarbeitung (Art. 18),</li>
        <li>Datenübertragbarkeit (Art. 20),</li>
        <li>
          <strong>Widerspruch</strong> gegen Verarbeitungen, die auf Art. 6 Abs. 1 lit. f DSGVO beruhen, aus Gründen, die
          sich aus Ihrer besonderen Situation ergeben (Art. 21).
        </li>
      </ul>
      <p>
        Wenden Sie sich dazu formlos an die oben genannten Kontaktdaten. Außerdem können Sie sich bei einer
        Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO), zum Beispiel bei der für uns zuständigen Berliner
        Beauftragten für Datenschutz und Informationsfreiheit, Alt-Moabit 59–61, 10555 Berlin.{" "}
        <Todo>Anschrift vor Veröffentlichung prüfen</Todo>
      </p>

      <h2>11. Datensicherheit</h2>
      <p>
        Die Übertragung erfolgt verschlüsselt (HTTPS/TLS). Wir setzen technische Schutzmaßnahmen wie eine Content
        Security Policy ein, die das Nachladen nicht freigegebener fremder Inhalte unterbindet.
      </p>

      <p className="mt-10 text-sm text-ink-soft">Stand: {STAND}</p>
    </>
  );
}

export function PrivacyEn() {
  return (
    <>
      <h2>1. Controller</h2>
      <p>
        {restaurant.operator.name}, {restaurant.name}, {a.street}, {a.postalCode} {a.city}, Germany
        <br />
        Phone: <a href={`tel:${restaurant.phone.href}`}>{restaurant.phone.display}</a>, email:{" "}
        <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
      </p>
      <h2>2. Overview</h2>
      <ul>
        <li>This website does not set any cookies.</li>
        <li>We use no analytics, statistics, tracking or marketing services and no social media plugins.</li>
        <li>Fonts are served from our own server; no data is sent to Google or other font providers.</li>
        <li>Third-party content (the map) only loads after your explicit click or consent.</li>
      </ul>
      <h2>3. Hosting and server log files</h2>
      <p>
        The website is hosted by <Todo>add hosting provider</Todo>. When you visit, the server processes technically
        necessary data (IP address, date and time, requested address, amount of data, status code, browser and operating
        system, referrer) to deliver the website and keep it secure (Art. 6(1)(f) GDPR). Logs are deleted after{" "}
        <Todo>retention period</Todo>.
      </p>
      <h2>4. Storing your privacy choice</h2>
      <p>
        If you make a choice in the privacy settings or tick “Remember my choice” on the map, it is stored in your
        browser’s local storage under the key <code>{CONSENT_KEY}</code>. It never leaves your device. This storage is
        strictly necessary to respect your choice (§ 25(2) no. 2 TDDDG).
      </p>
      <h2>5. Contact form</h2>
      <p>
        We process your name, email address, message and – if provided – your phone number to answer your enquiry (Art.
        6(1)(b) or (f) GDPR). The data is not stored on the web server but sent directly as an email to our mailbox, which
        is operated by Google Ireland Limited; a transfer to Google LLC in the USA (certified under the EU-US Data Privacy
        Framework) is possible. Sending is handled by <Todo>add SMTP provider</Todo>. Your IP address is processed in
        memory for up to 10 minutes to limit abuse; it is not logged or stored.
      </p>
      <h2>6. Contact by email or phone</h2>
      <p>We process the details you give us to handle your request (Art. 6(1)(b) or (f) GDPR).</p>
      <h2>7. Online booking via DISH Reservation</h2>
      <p>
        We link to DISH Reservation, a service of DISH Digital Solutions GmbH. It is not embedded in our website; no data
        is sent to DISH unless you click the link. On the provider’s website, its privacy notice applies. We receive the
        details of your booking request in order to process it (Art. 6(1)(b) GDPR).
      </p>
      <h2>8. Map (OpenStreetMap)</h2>
      <p>
        We first show only a locally stored sketch. Only when you click “Load interactive map” or have allowed it in the
        privacy settings is a map loaded from the OpenStreetMap Foundation (Cambridge, United Kingdom); your IP address
        and technical browser data are transmitted. Legal basis: your consent (Art. 6(1)(a) GDPR, § 25(1) TDDDG). The EU
        Commission has issued an adequacy decision for the United Kingdom (Art. 45 GDPR).
      </p>
      <h2>9. Withdrawing consent</h2>
      <p>
        You can withdraw your consent at any time with effect for the future via the{" "}
        <PrivacySettingsButton label="privacy settings" className="!inline !min-h-0 underline" /> (also in the footer of
        every page).
      </p>
      <h2>10. Your rights</h2>
      <p>
        You have the right of access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction (Art. 18), data
        portability (Art. 20) and to <strong>object</strong> to processing based on Art. 6(1)(f) GDPR (Art. 21). You may
        also lodge a complaint with a supervisory authority (Art. 77), e.g. the Berlin Commissioner for Data Protection and
        Freedom of Information.
      </p>
      <h2>11. Security</h2>
      <p>All data is transmitted encrypted (HTTPS/TLS). A Content Security Policy blocks unapproved third-party content.</p>
      <p className="mt-10 text-sm text-ink-soft">Last updated: {STAND}</p>
    </>
  );
}
