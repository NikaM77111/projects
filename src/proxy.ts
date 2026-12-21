import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, keyForSlug, routes, type Locale } from "@/i18n/config";
import { buildCsp } from "@/lib/security";

function preferredLocale(req: NextRequest): Locale {
  const header = req.headers.get("accept-language") ?? "";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: (tag ?? "").slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { lang } of ranked) if (isLocale(lang)) return lang;
  return defaultLocale;
}

function withCsp(res: NextResponse, csp: string) {
  res.headers.set("Content-Security-Policy", csp);
  return res;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isDev = process.env.NODE_ENV === "development";
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = buildCsp(nonce, isDev);

  const segments = pathname.split("/").filter(Boolean);
  const [first, second, ...rest] = segments;

  // "/" or unknown locale prefix -> redirect to preferred locale
  if (!isLocale(first)) {
    const url = req.nextUrl.clone();
    url.pathname = `/${preferredLocale(req)}${pathname === "/" ? "" : pathname}`;
    return withCsp(NextResponse.redirect(url, 307), csp);
  }

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  if (second && rest.length === 0) {
    const key = keyForSlug(first, second);
    if (key && key !== second) {
      // localized slug -> internal folder
      const url = req.nextUrl.clone();
      url.pathname = `/${first}/${key}`;
      return withCsp(NextResponse.rewrite(url, { request: { headers: requestHeaders } }), csp);
    }
    if (!key && second in routes) {
      // internal folder name requested directly -> canonical localized URL
      const url = req.nextUrl.clone();
      url.pathname = `/${first}/${routes[second as keyof typeof routes][first]}`;
      return withCsp(NextResponse.redirect(url, 308), csp);
    }
  }

  return withCsp(NextResponse.next({ request: { headers: requestHeaders } }), csp);
}

export const config = {
  matcher: [
    // Prefetch requests must pass too, otherwise localized slugs would not be rewritten
    "/((?!api|_next/static|_next/image|favicon.ico|icon.svg|robots.txt|sitemap.xml|manifest.webmanifest|images/).*)",
  ],
};
