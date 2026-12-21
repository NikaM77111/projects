"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/de";
import type { FieldError } from "@/lib/contact-validation";
import { restaurant } from "@/content/restaurant";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "success" } | { kind: "error"; code: string };

export function ContactForm({ t, locale, privacyHref }: { t: Dictionary["contact"]["form"]; locale: string; privacyHref: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [fieldErrors, setFieldErrors] = useState<FieldError[]>([]);
  const startedAt = useRef<number>(0);
  const statusRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const f = (n: string) => `${id}-${n}`;

  const markStart = () => { if (!startedAt.current) startedAt.current = Date.now(); };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    // Client-side check mirrors the server, for fast feedback only – the server decides.
    const errs: FieldError[] = [];
    if (String(data.name ?? "").trim().length < 2) errs.push("name");
    if (!(form.elements.namedItem("email") as HTMLInputElement).validity.valid || !String(data.email ?? "").trim()) errs.push("email");
    if (String(data.message ?? "").trim().length < 10) errs.push("message");
    setFieldErrors(errs);
    if (errs.length) {
      setStatus({ kind: "error", code: "summary" });
      form.querySelector<HTMLElement>(`[name="${errs[0]}"]`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale, startedAt: startedAt.current || Date.now() }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: FieldError[] };
      if (res.ok && body.ok) {
        setStatus({ kind: "success" });
        form.reset();
        startedAt.current = 0;
      } else {
        if (body.fields) setFieldErrors(body.fields);
        setStatus({ kind: "error", code: body.fields?.length ? "summary" : body.error ?? "send_failed" });
      }
    } catch {
      setStatus({ kind: "error", code: "network" });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const has = (n: FieldError) => fieldErrors.includes(n);
  const errText = (code: string) => (t.errors as Record<string, string>)[code] ?? t.errors.send_failed;
  const inputCls =
    "mt-1.5 block w-full rounded-none border border-ink/40 bg-white/60 px-3.5 py-3 text-base text-ink placeholder:text-ink-soft/70 focus:border-wine focus:outline-2 focus:outline-offset-0 focus:outline-wine aria-[invalid=true]:border-error";

  if (status.kind === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border-l-2 border-ok bg-white/50 p-6">
        <p className="font-serif text-xl">{t.success}</p>
      </div>
    );
  }

  const [before, after] = t.privacy.split("{link}");
  return (
    <form noValidate onSubmit={onSubmit} onFocus={markStart} className="grid gap-5" aria-describedby={f("privacy")}>
      <div
        ref={statusRef}
        tabIndex={-1}
        role="alert"
        className={status.kind === "error" ? "border-l-2 border-error bg-white/50 px-4 py-3 text-error" : "sr-only"}
      >
        {status.kind === "error" ? (
          <>
            {errText(status.code)}
            {(status.code === "not_configured" || status.code === "send_failed") && (
              <> <a href={`mailto:${restaurant.email}`} className="underline">{restaurant.email}</a> · <a href={`tel:${restaurant.phone.href}`} className="underline">{restaurant.phone.display}</a></>
            )}
          </>
        ) : null}
      </div>

      <div>
        <label htmlFor={f("name")} className="font-semibold">{t.name}</label>
        <input id={f("name")} name="name" type="text" autoComplete="name" required minLength={2} maxLength={100}
          aria-invalid={has("name")} aria-describedby={has("name") ? f("name-err") : undefined} className={inputCls} />
        {has("name") && <p id={f("name-err")} className="mt-1 text-sm text-error">{t.errors.name}</p>}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={f("email")} className="font-semibold">{t.email}</label>
          <input id={f("email")} name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="off" spellCheck={false} required maxLength={254}
            aria-invalid={has("email")} aria-describedby={has("email") ? f("email-err") : undefined} className={inputCls} />
          {has("email") && <p id={f("email-err")} className="mt-1 text-sm text-error">{t.errors.email}</p>}
        </div>
        <div>
          <label htmlFor={f("phone")} className="font-semibold">
            {t.phone} <span className="font-normal text-ink-soft">({t.optional})</span>
          </label>
          <input id={f("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={30}
            aria-invalid={has("phone")} aria-describedby={has("phone") ? f("phone-err") : undefined} className={inputCls} />
          {has("phone") && <p id={f("phone-err")} className="mt-1 text-sm text-error">{t.errors.phone}</p>}
        </div>
      </div>
      <div>
        <label htmlFor={f("message")} className="font-semibold">{t.message}</label>
        <textarea id={f("message")} name="message" rows={6} required minLength={10} maxLength={3000}
          aria-invalid={has("message")} aria-describedby={has("message") ? f("message-err") : undefined} className={`${inputCls} resize-y`} />
        {has("message") && <p id={f("message-err")} className="mt-1 text-sm text-error">{t.errors.message}</p>}
      </div>

      {/* Honeypot – hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={f("website")}>{t.honeypot}</label>
        <input id={f("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p id={f("privacy")} className="text-sm text-ink-soft">
        {before}<Link href={privacyHref} className="underline">{t.privacyLink}</Link>{after}
      </p>
      <div>
        <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status.kind === "sending"} aria-busy={status.kind === "sending"}>
          {status.kind === "sending" ? t.sending : t.submit}
        </button>
      </div>
    </form>
  );
}
