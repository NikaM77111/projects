import Link from "next/link";

// Rendered inside the locale layout; kept bilingual because params are not available here.
export default function NotFound() {
  return (
    <div className="wrap py-24">
      <p className="kicker">404</p>
      <h1 className="mt-4 text-display">Seite nicht gefunden</h1>
      <p lang="en" className="mt-2 text-xl text-ink-soft">Page not found</p>
      <p className="mt-8 flex gap-6">
        <Link href="/de" className="link-arrow">Zur Startseite</Link>
        <Link href="/en" lang="en" className="link-arrow">Home</Link>
      </p>
    </div>
  );
}
