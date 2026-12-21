import { restaurant } from "@/content/restaurant";
import { Todo } from "./Todo";

const a = restaurant.address;

export function ImprintDe() {
  return (
    <>
      <h2>Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)</h2>
      <p>
        {restaurant.operator.name}
        <br />
        {restaurant.name}
        <br />
        {a.street}
        <br />
        {a.postalCode} {a.city}
        <br />
        Deutschland
      </p>
      <p>
        Rechtsform: <Todo>vom Betreiber zu bestätigen (z. B. Einzelunternehmen)</Todo>
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon: <a href={`tel:${restaurant.phone.href}`}>{restaurant.phone.display}</a>
        <br />
        E-Mail: <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
      </p>

      <h2>Umsatzsteuer-Identifikationsnummer / Wirtschafts-Identifikationsnummer</h2>
      <p>
        <Todo>
          Nur angeben, falls vorhanden: USt-IdNr. gemäß § 27a UStG bzw. Wirtschafts-Identifikationsnummer gemäß § 139c AO.
          Eine Steuernummer ist keine Pflichtangabe. Die auf der bisherigen Website genannte „Lokale Steuernummer
          DE123456789“ wurde bewusst nicht übernommen.
        </Todo>
      </p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen. <Todo>vom Betreiber zu bestätigen (§ 36 VSBG)</Todo>
      </p>

      <h2>Bildnachweise und Schriften</h2>
      <p>
        Fotografien: Golden Fleece Friedrichshain <Todo>Urheber/Fotograf ergänzen, falls Namensnennung gewünscht</Todo>
        <br />
        Schriften: Newsreader, Hanken Grotesk und Noto Serif Georgian, jeweils unter der SIL Open Font License 1.1, lokal
        ausgeliefert.
      </p>
    </>
  );
}

export function ImprintEn() {
  return (
    <>
      <h2>Information pursuant to § 5 German Digital Services Act (DDG)</h2>
      <p>
        {restaurant.operator.name}
        <br />
        {restaurant.name}
        <br />
        {a.street}
        <br />
        {a.postalCode} {a.city}
        <br />
        Germany
      </p>
      <p>
        Legal form: <Todo>to be confirmed by the operator (e.g. sole proprietorship)</Todo>
      </p>
      <h2>Contact</h2>
      <p>
        Phone: <a href={`tel:${restaurant.phone.href}`}>{restaurant.phone.display}</a>
        <br />
        Email: <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
      </p>
      <h2>VAT ID / business ID</h2>
      <p>
        <Todo>Only if one exists: VAT ID (§ 27a UStG) or business identification number (§ 139c AO).</Todo>
      </p>
      <h2>Consumer dispute resolution</h2>
      <p>
        We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration
        board. <Todo>to be confirmed by the operator</Todo>
      </p>
      <h2>Image credits and fonts</h2>
      <p>
        Photographs: Golden Fleece Friedrichshain <Todo>add photographer if attribution is wanted</Todo>
        <br />
        Fonts: Newsreader, Hanken Grotesk and Noto Serif Georgian, SIL Open Font License 1.1, served locally.
      </p>
    </>
  );
}
