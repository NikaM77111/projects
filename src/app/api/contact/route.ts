import { NextResponse, type NextRequest } from "next/server";
import { createRateLimiter, normalize, validate } from "@/lib/contact-validation";
import { mailerConfigured, sendContactMail } from "@/lib/mailer";
import { siteUrl } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const limiter = createRateLimiter(5, 10 * 60 * 1000); // 5 per 10 min per client
const MIN_FILL_MS = 3000;
const MAX_BODY = 16 * 1024;

const json = (body: unknown, status: number) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const allowed = new Set([new URL(siteUrl()).origin, req.nextUrl.origin]);
  return allowed.has(origin);
}

export async function POST(req: NextRequest) {
  // CSRF: only same-origin JSON requests (cross-site forms cannot send application/json without CORS preflight)
  if (!sameOrigin(req) || !req.headers.get("content-type")?.startsWith("application/json")) {
    return json({ ok: false, error: "forbidden" }, 403);
  }
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > MAX_BODY) return json({ ok: false, error: "invalid" }, 413);

  // IP is used transiently for rate limiting only and never logged or stored beyond the window
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (!limiter(ip)) return json({ ok: false, error: "rate_limited" }, 429);

  let raw: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY) return json({ ok: false, error: "invalid" }, 413);
    raw = JSON.parse(text) as Record<string, unknown>;
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error();
  } catch {
    return json({ ok: false, error: "invalid" }, 400);
  }

  // Spam traps: honeypot field must be empty, form must not be submitted implausibly fast.
  // Nothing is sent; the generic "invalid" answer reveals no detail about which trap fired.
  const startedAt = Number(raw.startedAt);
  if ((typeof raw.website === "string" && raw.website.length > 0) || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return json({ ok: false, error: "invalid" }, 400);
  }

  const input = normalize(raw);
  const fields = validate(input);
  if (fields.length) return json({ ok: false, error: "invalid", fields }, 422);

  if (!mailerConfigured()) return json({ ok: false, error: "not_configured" }, 503);

  const locale = raw.locale === "en" ? "en" : "de";
  try {
    await sendContactMail(input, locale);
  } catch (err) {
    // Log only the error class/code – never message content, addresses or credentials
    const code = (err as { code?: string })?.code ?? (err as Error)?.name ?? "Error";
    console.error(`[contact] delivery failed: ${code}`);
    return json({ ok: false, error: "send_failed" }, 502);
  }
  return json({ ok: true }, 200);
}

export function GET() {
  return json({ ok: false, error: "method_not_allowed" }, 405);
}
