import "server-only";
import nodemailer from "nodemailer";
import { restaurant } from "@/content/restaurant";
import type { ContactInput } from "./contact-validation";

/** Reads SMTP configuration from server-side environment variables only. */
function config() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.CONTACT_FROM;
  if (!host || !from) return null;
  return {
    host,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: user && pass ? { user, pass } : undefined,
    from,
    to: process.env.CONTACT_TO || restaurant.email,
    // Local test sink only (tests/e2e). Never set in production.
    allowInsecure: process.env.SMTP_ALLOW_INSECURE_FOR_TESTS === "true" && process.env.E2E === "1",
  };
}

export const mailerConfigured = () => config() !== null;

export async function sendContactMail(input: ContactInput, locale: string): Promise<void> {
  const c = config();
  if (!c) throw new Error("not_configured");
  const transport = nodemailer.createTransport({
    host: c.host,
    port: c.port,
    secure: c.secure,
    requireTLS: !c.secure && !c.allowInsecure,
    ignoreTLS: c.allowInsecure,
    auth: c.auth,
    disableFileAccess: true,
    disableUrlAccess: true,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    logger: false,
  });
  // Plain text only – user input is never rendered as HTML
  const text = [
    `Neue Nachricht über das Kontaktformular (${locale.toUpperCase()})`,
    "",
    `Name: ${input.name}`,
    `E-Mail: ${input.email}`,
    `Telefon: ${input.phone || "–"}`,
    "",
    input.message,
    "",
    "—",
    "Diese Nachricht wurde nicht auf dem Webserver gespeichert.",
  ].join("\n");
  await transport.sendMail({
    from: c.from,
    to: c.to,
    replyTo: { name: input.name, address: input.email },
    subject: `Kontaktformular: ${input.name}`,
    text,
  });
}
