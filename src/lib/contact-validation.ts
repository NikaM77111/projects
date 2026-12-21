/** Pure validation for the contact form – shared by server route and unit tests. */

export interface ContactInput {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export type FieldError = "name" | "email" | "phone" | "message";

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
const PHONE_RE = /^[+()0-9\s/-]{5,30}$/;
// Control characters except tab/newline (used to block header injection and junk)
const CTRL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(CTRL_RE, "").replace(/\r\n?/g, "\n").trim().slice(0, max + 1) : "";

export function normalize(raw: Record<string, unknown>): ContactInput {
  return {
    name: clean(raw.name, 100).replace(/\s+/g, " "),
    email: clean(raw.email, 254).replace(/\s+/g, ""),
    phone: clean(raw.phone, 30),
    message: clean(raw.message, 3000),
  };
}

export function validate(input: ContactInput): FieldError[] {
  const errors: FieldError[] = [];
  if (input.name.length < 2 || input.name.length > 100 || /[\n]/.test(input.name)) errors.push("name");
  if (input.email.length > 254 || !EMAIL_RE.test(input.email)) errors.push("email");
  if (input.phone && !PHONE_RE.test(input.phone)) errors.push("phone");
  if (input.message.length < 10 || input.message.length > 3000) errors.push("message");
  return errors;
}

/** Simple fixed-window limiter. In-memory: per server instance (documented limitation). */
export function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, { count: number; reset: number }>();
  return (key: string, now = Date.now()): boolean => {
    if (hits.size > 5000) for (const [k, v] of hits) if (v.reset <= now) hits.delete(k);
    const entry = hits.get(key);
    if (!entry || entry.reset <= now) {
      hits.set(key, { count: 1, reset: now + windowMs });
      return true;
    }
    entry.count += 1;
    return entry.count <= limit;
  };
}
