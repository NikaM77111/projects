/**
 * End-to-end tests against the production build (run `npm run build` first).
 * Starts: a local SMTP sink, one server WITH SMTP config and one WITHOUT.
 * Uses the globally installed Playwright/Chromium. Output: tests/e2e/report.json + screenshots.
 *
 *   npm run build && npm run test:e2e
 */
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
import { SMTPServer } from "smtp-server";

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require("playwright"); } catch { playwright = createRequire("/opt/node-tools/")("playwright"); }
const { chromium, devices } = playwright;
const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

const ROOT = new URL("../../", import.meta.url).pathname;
const SHOTS = `${ROOT}tests/e2e/screenshots`;
mkdirSync(SHOTS, { recursive: true });

const results = [];
let failed = 0;
async function check(name, fn) {
  try {
    const detail = await fn();
    results.push({ name, status: "PASS", detail: detail ?? null });
    console.log(`  ✔ ${name}${detail ? ` – ${typeof detail === "string" ? detail : JSON.stringify(detail)}` : ""}`);
  } catch (e) {
    failed++;
    results.push({ name, status: "FAIL", detail: String(e?.message ?? e) });
    console.log(`  ✘ ${name}\n      ${String(e?.message ?? e).split("\n").join("\n      ")}`);
  }
}
const assert = (c, m) => { if (!c) throw new Error(m); };

// ── SMTP sink ───────────────────────────────────────────────
const mails = [];
const smtp = new SMTPServer({
  authOptional: true, disabledCommands: ["STARTTLS"], logger: false,
  onData(stream, session, cb) {
    let raw = ""; stream.on("data", (d) => (raw += d)); stream.on("end", () => { mails.push({ raw, rcpt: session.envelope.rcptTo.map((r) => r.address) }); cb(); });
  },
});
await new Promise((r) => smtp.listen(2526, "127.0.0.1", r));

// ── servers ─────────────────────────────────────────────────
// Fail fast if a stale server still holds a test port (it would serve an old build)
for (const port of [3100, 3101]) {
  const busy = await fetch(`http://localhost:${port}/`).then(() => true, () => false);
  if (busy) { console.error(`Port ${port} is already in use – stop the old server first.`); process.exit(2); }
}
const NEXT_BIN = `${ROOT}node_modules/next/dist/bin/next`;
const servers = [];
function startServer(port, extraEnv) {
  const p = spawn(process.execPath, [NEXT_BIN, "start", "-p", String(port)], {
    cwd: ROOT, env: { ...process.env, NODE_ENV: "production", SITE_URL: `http://localhost:${port}`, ...extraEnv }, stdio: ["ignore", "pipe", "pipe"],
  });
  let log = ""; p.stdout.on("data", (d) => (log += d)); p.stderr.on("data", (d) => (log += d));
  p.getLog = () => log;
  servers.push(p);
  return p;
}
const withMail = startServer(3100, {
  SMTP_HOST: "127.0.0.1", SMTP_PORT: "2526", CONTACT_FROM: "website@golden-fleece.test", CONTACT_TO: "inbox@golden-fleece.test",
  SMTP_ALLOW_INSECURE_FOR_TESTS: "true", E2E: "1",
});
const noMail = startServer(3101, { SMTP_HOST: "", CONTACT_FROM: "" });
for (const port of [3100, 3101]) {
  for (let i = 0; i < 60; i++) { try { await fetch(`http://localhost:${port}/de`); break; } catch { await sleep(500); } }
}
const B = "http://localhost:3100";
const browser = await chromium.launch();

const PAGES_DE = ["/de", "/de/speisekarte", "/de/reservierung", "/de/kontakt", "/de/impressum", "/de/datenschutz"];
const PAGES_EN = ["/en", "/en/menu", "/en/reservations", "/en/contact", "/en/imprint", "/en/privacy"];
const ALL = [...PAGES_DE, ...PAGES_EN];

async function newCtx(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...opts });
  const external = [];
  ctx.on("request", (r) => { const h = new URL(r.url()).hostname; if (h !== "localhost") external.push(r.url()); });
  return { ctx, external };
}

console.log("\nRouting & links");
await check("/ redirects to preferred language (de, en)", async () => {
  const de = await fetch(`${B}/`, { redirect: "manual", headers: { "accept-language": "de-DE,de;q=0.9" } });
  const en = await fetch(`${B}/`, { redirect: "manual", headers: { "accept-language": "en-US,en;q=0.9" } });
  const fr = await fetch(`${B}/`, { redirect: "manual", headers: { "accept-language": "fr" } });
  assert(de.headers.get("location")?.endsWith("/de"), "de " + de.headers.get("location"));
  assert(en.headers.get("location")?.endsWith("/en"), "en " + en.headers.get("location"));
  assert(fr.headers.get("location")?.endsWith("/de"), "fallback " + fr.headers.get("location"));
});
await check("all 12 pages return 200", async () => {
  for (const p of ALL) { const r = await fetch(B + p); assert(r.status === 200, `${p} → ${r.status}`); }
  return `${ALL.length} pages`;
});
await check("internal folder URL redirects to localized slug (/de/menu → /de/speisekarte)", async () => {
  const r = await fetch(`${B}/de/menu`, { redirect: "manual" });
  assert(r.status === 308 && r.headers.get("location")?.endsWith("/de/speisekarte"), `${r.status} ${r.headers.get("location")}`);
});
await check("unknown page returns 404", async () => {
  const r = await fetch(`${B}/de/gibt-es-nicht`); assert(r.status === 404, String(r.status));
});
await check("every internal link on every page resolves (no 404)", async () => {
  const { ctx } = await newCtx(); const page = await ctx.newPage(); const seen = new Set();
  for (const p of ALL) {
    await page.goto(B + p);
    for (const h of await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")))) {
      if (h.startsWith("/")) seen.add(h.split("#")[0]);
    }
  }
  for (const h of seen) { const r = await fetch(B + h); assert(r.status === 200, `${h} → ${r.status}`); }
  await ctx.close();
  return `${seen.size} unique internal links`;
});
await check("menu anchors exist for every section link", async () => {
  const { ctx } = await newCtx(); const page = await ctx.newPage();
  await page.goto(`${B}/de`);
  const hashes = await page.$$eval('a[href*="/de/speisekarte#"]', (as) => as.map((a) => a.getAttribute("href").split("#")[1]));
  await page.goto(`${B}/de/speisekarte`);
  for (const h of hashes) assert(await page.$(`#${h}`), `missing #${h}`);
  const items = await page.$$eval("main li h3", (els) => els.length);
  await ctx.close();
  return `${hashes.length} sections, ${items} dishes rendered`;
});
await check("tel:, mailto: and external links are well-formed", async () => {
  const { ctx } = await newCtx(); const page = await ctx.newPage(); await page.goto(`${B}/de/reservierung`);
  const tel = await page.$$eval('a[href^="tel:"]', (a) => a.map((x) => x.getAttribute("href")));
  const mail = await page.$$eval('a[href^="mailto:"]', (a) => a.map((x) => x.getAttribute("href")));
  const ext = await page.$$eval('a[target="_blank"]', (a) => a.map((x) => [x.getAttribute("href"), x.getAttribute("rel")]));
  assert(tel.every((t) => t === "tel:+4917655439621"), JSON.stringify(tel));
  assert(mail.length && mail.every((m) => m.startsWith("mailto:goldenfleece.berlin@gmail.com")), JSON.stringify(mail));
  assert(ext.every(([, rel]) => rel?.includes("noopener")), JSON.stringify(ext));
  assert(ext.some(([h]) => h.startsWith("https://reservation.dish.co/widget/")), "DISH reservation link missing");
  await ctx.close();
});
await check("language switch keeps the page (DE Speisekarte → EN menu)", async () => {
  const { ctx } = await newCtx(); const page = await ctx.newPage(); await page.goto(`${B}/de/speisekarte`);
  await page.locator('header nav a[hreflang="en"]').click(); await page.waitForURL("**/en/menu");
  assert(await page.getAttribute("html", "lang") === "en", "html lang not en");
  await ctx.close();
});

console.log("\nSecurity headers & exposure");
await check("security headers on pages", async () => {
  const r = await fetch(`${B}/de`); const h = r.headers;
  const csp = h.get("content-security-policy") ?? "";
  for (const k of ["strict-transport-security", "x-content-type-options", "referrer-policy", "permissions-policy", "x-frame-options"]) assert(h.get(k), `missing ${k}`);
  assert(/script-src 'self' 'nonce-[^']+' 'strict-dynamic'/.test(csp), "CSP script-src nonce");
  assert(csp.includes("frame-ancestors 'none'") && csp.includes("object-src 'none'"), "CSP framing/object");
  assert(!csp.includes("unsafe-eval"), "unsafe-eval in production CSP");
  assert(!h.get("x-powered-by"), "x-powered-by present");
  const n1 = csp.match(/nonce-([^']+)/)[1]; const n2 = (await fetch(`${B}/de`)).headers.get("content-security-policy").match(/nonce-([^']+)/)[1];
  assert(n1 !== n2, "nonce not unique per request");
});
await check("no inline script runs without nonce (CSP enforced in browser)", async () => {
  const { ctx } = await newCtx(); const page = await ctx.newPage(); const violations = [];
  page.on("console", (m) => { if (/Content Security Policy/i.test(m.text())) violations.push(m.text()); });
  for (const p of ALL) await page.goto(B + p, { waitUntil: "networkidle" });
  await ctx.close();
  assert(violations.length === 0, violations.join("\n"));
});
await check("no source maps served", async () => {
  const html = await (await fetch(`${B}/de`)).text();
  const js = [...html.matchAll(/src="(\/_next\/static\/[^"]+\.js)"/g)].map((m) => m[1]);
  for (const j of js) { const r = await fetch(`${B}${j}.map`); assert(r.status === 404, `${j}.map → ${r.status}`); }
  return `${js.length} bundles checked`;
});

console.log("\nCookie consent / third parties");
await check("1. first visit: no cookies, no storage, no third-party request on any page", async () => {
  const { ctx, external } = await newCtx(); const page = await ctx.newPage();
  for (const p of ALL) await page.goto(B + p, { waitUntil: "networkidle" });
  const cookies = await ctx.cookies(); const ls = await page.evaluate(() => Object.keys(localStorage));
  assert(cookies.length === 0, "cookies: " + JSON.stringify(cookies));
  assert(ls.length === 0, "localStorage: " + ls);
  assert(external.length === 0, "external: " + external.join(", "));
  assert(!(await page.$("dialog[open]")), "a consent dialog opened unprompted");
  await ctx.close();
  return "0 cookies, 0 storage keys, 0 external requests";
});
await check("2. reject all: choice stored, map stays local", async () => {
  const { ctx, external } = await newCtx(); const page = await ctx.newPage(); await page.goto(`${B}/de/kontakt`);
  await page.getByRole("button", { name: "Datenschutz-Einstellungen" }).click();
  await page.getByRole("button", { name: "Alle ablehnen" }).click();
  const v = JSON.parse(await page.evaluate(() => localStorage.getItem("gf-consent")));
  assert(v.externalMedia === false && v.at, JSON.stringify(v));
  await page.reload({ waitUntil: "networkidle" });
  assert(!(await page.$("iframe")), "iframe present"); assert(external.length === 0, external.join());
  await ctx.close();
});
await check("3. individual consent (map switch + save) loads OSM only after consent", async () => {
  const { ctx, external } = await newCtx(); const page = await ctx.newPage(); await page.goto(`${B}/de/kontakt`, { waitUntil: "networkidle" });
  assert(external.length === 0, "before: " + external.join());
  await page.getByRole("button", { name: "Datenschutz-Einstellungen" }).click();
  await page.getByRole("switch").check();
  await page.getByRole("button", { name: "Auswahl speichern" }).click();
  await page.keyboard.press("Escape");
  await page.waitForSelector("iframe[src*='openstreetmap.org']");
  await sleep(500);
  assert(external.some((u) => u.includes("openstreetmap.org")) && external.every((u) => /openstreetmap\.org|tile\.|osm/.test(u)), "external: " + external.join());
  await ctx.close();
});
await check("4. allow all, 5. withdraw, 6. revisit", async () => {
  const { ctx } = await newCtx(); const page = await ctx.newPage(); await page.goto(`${B}/de`);
  await page.getByRole("button", { name: "Datenschutz-Einstellungen" }).click();
  await page.getByRole("button", { name: "Alle erlauben" }).click(); await page.keyboard.press("Escape");
  await page.waitForSelector("iframe[src*='openstreetmap.org']");
  await page.getByRole("button", { name: "Datenschutz-Einstellungen" }).click();
  assert(await page.getByRole("switch").isChecked(), "switch should reflect stored consent");
  await page.getByRole("button", { name: "Alle ablehnen" }).click(); await page.keyboard.press("Escape");
  await page.waitForSelector("iframe", { state: "detached" });
  // revisit in a fresh page of the same profile
  const p2 = await ctx.newPage(); const ext2 = []; p2.on("request", (r) => { if (!r.url().startsWith(B)) ext2.push(r.url()); });
  await p2.goto(`${B}/de/kontakt`, { waitUntil: "networkidle" });
  assert(!(await p2.$("iframe")) && ext2.length === 0, "after withdrawal map loaded: " + ext2.join());
  await ctx.close();
});
await check("click-to-load map without stored consent (one-off)", async () => {
  const { ctx } = await newCtx(); const page = await ctx.newPage(); await page.goto(`${B}/de/kontakt`);
  await page.getByRole("button", { name: "Interaktive Karte laden" }).click();
  await page.waitForSelector("iframe[src*='openstreetmap.org']");
  assert(await page.evaluate(() => localStorage.getItem("gf-consent")) === null, "one-off click must not store consent");
  await ctx.close();
});
await check("reject and accept are equally prominent (same button style)", async () => {
  const { ctx } = await newCtx(); const page = await ctx.newPage(); await page.goto(`${B}/de`);
  await page.getByRole("button", { name: "Datenschutz-Einstellungen" }).click();
  const a = await page.getByRole("button", { name: "Alle ablehnen" }).getAttribute("class");
  const b = await page.getByRole("button", { name: "Alle erlauben" }).getAttribute("class");
  assert(a === b, `${a} vs ${b}`); await ctx.close();
});

console.log("\nContact form & API");
const validBody = (o = {}) => JSON.stringify({ name: "Test Gast", email: "gast@example.org", phone: "+49 30 123456", message: "Wir möchten am Samstag mit 12 Personen feiern. <script>alert(1)</script>", website: "", startedAt: Date.now() - 10000, locale: "de", ...o });
const post = (port, body, headers = {}) => fetch(`http://localhost:${port}/api/contact`, { method: "POST", headers: { "content-type": "application/json", origin: `http://localhost:${port}`, ...headers }, body });

await check("client-side validation shows field errors and focuses first invalid field", async () => {
  const { ctx } = await newCtx(); const page = await ctx.newPage(); await page.goto(`${B}/de/kontakt`);
  await page.getByRole("button", { name: "Nachricht senden" }).click();
  await page.getByText("Bitte korrigieren Sie die markierten Felder.").waitFor();
  const focused = await page.evaluate(() => document.activeElement?.getAttribute("name"));
  const invalid = await page.$$eval("[aria-invalid=true]", (e) => e.map((x) => x.getAttribute("name")));
  assert(focused === "name", "focused " + focused);
  assert(invalid.join() === "name,email,message", invalid.join());
  await ctx.close();
});
await check("real submission via browser → mail delivered to SMTP, success shown only afterwards", async () => {
  const before = mails.length;
  const { ctx } = await newCtx(); const page = await ctx.newPage(); await page.goto(`${B}/de/kontakt`);
  await page.getByLabel("Name").fill("Nino Testerin");
  await page.getByLabel("E-Mail-Adresse").fill("nino@example.org");
  await page.getByLabel("Nachricht").fill("Hallo, habt ihr am 3. Januar abends Platz für eine Feier mit 15 Personen?");
  await sleep(3200); // minimum fill time
  await page.getByRole("button", { name: "Nachricht senden" }).click();
  await page.getByText("Vielen Dank. Ihre Nachricht ist bei uns eingegangen").waitFor();
  await sleep(200);
  assert(mails.length === before + 1, "no mail received");
  const m = mails.at(-1);
  assert(m.rcpt.includes("inbox@golden-fleece.test"), "rcpt " + m.rcpt);
  assert(/Reply-To: .*nino@example.org/i.test(m.raw), "reply-to");
  assert(/Content-Type: text\/plain/i.test(m.raw) && !/text\/html/i.test(m.raw), "must be plain text");
  await page.screenshot({ path: `${SHOTS}/contact-success.png` });
  await ctx.close();
  return "1 mail received by SMTP sink";
});
await check("API: CSRF – foreign Origin and missing Origin rejected (403)", async () => {
  const a = await post(3100, validBody(), { origin: "https://evil.example" });
  const b = await fetch(`${B}/api/contact`, { method: "POST", headers: { "content-type": "application/json" }, body: validBody() });
  const c = await post(3100, "name=x", { "content-type": "application/x-www-form-urlencoded" });
  assert(a.status === 403 && b.status === 403 && c.status === 403, `${a.status} ${b.status} ${c.status}`);
});
await check("API: honeypot and too-fast submissions rejected, nothing sent", async () => {
  const before = mails.length;
  const a = await post(3100, validBody({ website: "http://spam" }));
  const b = await post(3100, validBody({ startedAt: Date.now() }));
  await sleep(200);
  assert(a.status === 400 && b.status === 400 && mails.length === before, `${a.status} ${b.status} mails+${mails.length - before}`);
});
await check("API: server-side validation (422 with field list), oversized body (413), malformed JSON (400)", async () => {
  const a = await post(3101, validBody({ email: "kaputt", message: "kurz" }));
  const j = await a.json();
  const b = await post(3101, JSON.stringify({ message: "x".repeat(20000) }));
  const c = await post(3101, "{not json");
  assert(a.status === 422 && j.fields.join() === "email,message", `${a.status} ${JSON.stringify(j)}`);
  assert(b.status === 413 && c.status === 400, `${b.status} ${c.status}`);
});
await check("API: header injection attempt does not create extra recipients", async () => {
  const before = mails.length;
  const r = await post(3100, validBody({ name: "Eve\r\nBcc: victim@example.org", email: "eve@example.org" }));
  await sleep(200);
  if (r.status === 200) {
    const m = mails.at(-1);
    assert(mails.length === before + 1 && m.rcpt.length === 1 && !/^Bcc:/im.test(m.raw), "injection: " + m.rcpt);
    return "sent with folded name, single recipient";
  }
  return `rejected with ${r.status}`;
});
await check("API: SMTP not configured → 503 not_configured (no false success)", async () => {
  const r = await post(3101, validBody()); const j = await r.json();
  assert(r.status === 503 && j.error === "not_configured" && j.ok === false, `${r.status} ${JSON.stringify(j)}`);
});
await check("UI: not_configured shows error with direct contact alternatives", async () => {
  const { ctx } = await newCtx(); const page = await ctx.newPage(); await page.goto(`http://localhost:3101/de/kontakt`);
  await page.getByLabel("Name").fill("Test"); await page.getByLabel("E-Mail-Adresse").fill("t@example.org");
  await page.getByLabel("Nachricht").fill("Eine Testnachricht mit Inhalt."); await sleep(3200);
  await page.getByRole("button", { name: "Nachricht senden" }).click();
  await page.getByText("Der Nachrichtenversand ist gerade nicht verfügbar").waitFor();
  assert(!(await page.getByText("Vielen Dank").count()), "false success shown");
  await page.screenshot({ path: `${SHOTS}/contact-not-configured.png` });
  await ctx.close();
});
await check("API: rate limit (429 after 5 requests / 10 min per client)", async () => {
  const codes = [];
  for (let i = 0; i < 7; i++) codes.push((await post(3101, validBody(), { "x-forwarded-for": "203.0.113.9" })).status);
  assert(codes.slice(0, 5).every((c) => c === 503) && codes.slice(5).every((c) => c === 429), codes.join());
  return codes.join(",");
});
await check("API: GET not allowed", async () => { const r = await fetch(`${B}/api/contact`); assert(r.status === 405, String(r.status)); });
await check("server logs contain no personal data from submissions", async () => {
  const log = withMail.getLog() + noMail.getLog();
  for (const s of ["nino@example.org", "gast@example.org", "Nino Testerin", "victim@example.org"]) assert(!log.includes(s), "log contains " + s);
});

console.log("\nInteraction & accessibility");
await check("mobile navigation: open, focus inside, Escape closes and returns focus, navigates", async () => {
  const ctx = await browser.newContext({ ...devices["iPhone 13"] }); const page = await ctx.newPage(); await page.goto(`${B}/de`);
  const btn = page.locator("header button[aria-expanded]");
  await btn.click(); assert(await btn.getAttribute("aria-expanded") === "true", "not expanded");
  const inPanel = await page.evaluate(() => !!document.activeElement?.closest("[id]:not([hidden])")?.querySelector("nav"));
  assert(inPanel, "focus not moved into panel");
  await page.screenshot({ path: `${SHOTS}/mobile-nav-open.png` });
  await page.keyboard.press("Escape");
  assert(await btn.getAttribute("aria-expanded") === "false", "Escape did not close");
  assert(await page.evaluate(() => document.activeElement?.getAttribute("aria-expanded") !== null), "focus not returned to toggle");
  await btn.click(); await page.getByRole("link", { name: /Speisekarte/ }).filter({ hasText: "ბ" }).click();
  await page.waitForURL("**/de/speisekarte");
  assert(await btn.getAttribute("aria-expanded") === "false", "panel stays open after navigation");
  await ctx.close();
});
await check("gallery lightbox: opens, arrow keys step, Escape closes, focus returns", async () => {
  const { ctx } = await newCtx(); const page = await ctx.newPage(); await page.goto(`${B}/de`);
  const first = page.locator("#gallery ul button").first(); await first.click();
  await page.locator("dialog[open]").waitFor();
  await page.keyboard.press("ArrowRight"); const t = await page.locator("dialog[open] [aria-live]").textContent();
  assert(t.startsWith("2"), "counter " + t);
  await page.keyboard.press("Escape"); await page.waitForSelector("dialog[open]", { state: "detached" }).catch(() => {});
  assert(!(await page.$("dialog[open]")), "still open");
  assert(await first.evaluate((el) => el === document.activeElement), "focus not returned");
  await ctx.close();
});
await check("keyboard: skip link is first focusable and targets main", async () => {
  const { ctx } = await newCtx(); const page = await ctx.newPage(); await page.goto(`${B}/de`);
  await page.keyboard.press("Tab");
  const t = await page.evaluate(() => [document.activeElement?.textContent, document.activeElement?.getAttribute("href")]);
  assert(t[1] === "#main", JSON.stringify(t)); await ctx.close();
});
const axeSummary = {};
await check("axe-core WCAG 2.2 A/AA: no violations (desktop + mobile, all pages)", async () => {
  const problems = [];
  for (const [vp, opts] of [["desktop", { viewport: { width: 1280, height: 900 } }], ["mobile", { ...devices["iPhone SE"] }]]) {
    const ctx = await browser.newContext(opts); const page = await ctx.newPage();
    for (const p of ALL) {
      await page.goto(B + p, { waitUntil: "networkidle" });
      await page.addScriptTag({ content: axeSource }).catch(async () => { await page.evaluate(axeSource); });
      const r = await page.evaluate(async () => await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }));
      axeSummary[`${vp} ${p}`] = r.violations.length;
      for (const v of r.violations) problems.push(`${vp} ${p}: ${v.id} (${v.impact}) ×${v.nodes.length} – ${v.nodes[0]?.target}`);
    }
    await ctx.close();
  }
  assert(problems.length === 0, problems.join("\n"));
  return `${Object.keys(axeSummary).length} page/viewport combinations`;
});

console.log("\nViewports");
const VPS = [
  ["320 narrow phone", { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true }],
  ["360 Android", { viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true }],
  ["iPhone 13", devices["iPhone 13"]],
  ["iPhone 13 landscape", devices["iPhone 13 landscape"]],
  ["Pixel 7", devices["Pixel 7"]],
  ["iPad Mini", devices["iPad Mini"]],
  ["iPad landscape 1024", { viewport: { width: 1024, height: 768 } }],
  ["Laptop 1366", { viewport: { width: 1366, height: 768 } }],
  ["Desktop 1920", { viewport: { width: 1920, height: 1080 } }],
];
await check("no horizontal overflow on any page/viewport", async () => {
  const bad = [];
  for (const [name, opts] of VPS) {
    const ctx = await browser.newContext(opts); const page = await ctx.newPage();
    for (const p of ALL) {
      await page.goto(B + p);
      const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (o > 0) bad.push(`${name} ${p}: +${o}px`);
    }
    const slug = name.replace(/\W+/g, "-");
    await page.goto(`${B}/de`); await page.screenshot({ path: `${SHOTS}/vp-${slug}-home.png` });
    await page.goto(`${B}/de/speisekarte`); await page.screenshot({ path: `${SHOTS}/vp-${slug}-menu.png` });
    await ctx.close();
  }
  assert(bad.length === 0, bad.join("\n"));
  return `${VPS.length} viewports × ${ALL.length} pages`;
});
await check("200% text size at 320px: no horizontal overflow", async () => {
  const ctx = await browser.newContext({ viewport: { width: 320, height: 640 }, isMobile: true }); const page = await ctx.newPage(); const bad = [];
  for (const p of ALL) {
    await page.goto(B + p); await page.addStyleTag({ content: "html{font-size:200% !important}" });
    const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (o > 0) bad.push(`${p}: +${o}px`);
  }
  await page.goto(`${B}/de/speisekarte`); await page.addStyleTag({ content: "html{font-size:200% !important}" });
  await page.screenshot({ path: `${SHOTS}/zoom200-menu.png` });
  await ctx.close(); assert(bad.length === 0, bad.join("\n"));
});
await check("touch targets ≥ 44×44 px for interactive elements (mobile, all pages)", async () => {
  const ctx = await browser.newContext({ ...devices["iPhone 13"] }); const page = await ctx.newPage(); const bad = [];
  for (const p of ALL) {
    await page.goto(B + p);
    const small = await page.$$eval("a, button, input, textarea, select", (els) => els.filter((e) => {
      const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
      if (!r.width || cs.visibility === "hidden" || e.closest("[hidden],[aria-hidden=true],.sr-only")) return false;
      if (e.matches("a") && e.closest("p, dd, .prose-legal") && cs.display === "inline") return false; // inline text links (WCAG 2.5.8 exception)
      if (e.matches('input[type="checkbox"]')) return false; // label provides target
      if (e.closest("p") && cs.display !== "flex" && cs.display !== "inline-flex" && !e.closest("nav")) return false; // inline in running text
      return r.height < 44 || (r.width < 44 && !e.matches("input, textarea"));
    }).map((e) => `${e.tagName} "${(e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 30)}" ${Math.round(e.getBoundingClientRect().width)}×${Math.round(e.getBoundingClientRect().height)}`));
    for (const s of small) bad.push(`${p}: ${s}`);
  }
  await ctx.close(); assert(bad.length === 0, bad.join("\n"));
});
await check("mobile quick bar never covers the last content (footer fully reachable)", async () => {
  const ctx = await browser.newContext({ ...devices["iPhone SE"] }); const page = await ctx.newPage(); await page.goto(`${B}/de/impressum`);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const r = await page.evaluate(() => {
    const bar = document.querySelector('nav[aria-label="Schnellaktionen"]').getBoundingClientRect();
    const links = [...document.querySelectorAll("footer a, footer button, footer p")].map((e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); });
    return { barTop: bar.top, lastBottom: Math.max(...links.map((l) => l.bottom)) };
  });
  await ctx.close(); assert(r.lastBottom <= r.barTop + 1, JSON.stringify(r));
});
await check("reduced motion respected (no smooth scroll, transitions ~0)", async () => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" }); const page = await ctx.newPage(); await page.goto(`${B}/de`);
  const s = await page.evaluate(() => [getComputedStyle(document.documentElement).scrollBehavior, getComputedStyle(document.querySelector(".btn")).transitionDuration]);
  await ctx.close(); assert(s[0] === "auto" && parseFloat(s[1]) < 0.001, JSON.stringify(s));
});

console.log("\nPerformance (lab, local server, Chromium)");
const perf = {};
await check("LCP / CLS / transferred JS on mobile emulation (4× CPU, Fast-3G-like)", async () => {
  for (const p of ["/de", "/de/speisekarte", "/de/kontakt"]) {
    const ctx = await browser.newContext({ ...devices["Pixel 7"] }); const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    let js = 0; page.on("response", async (r) => { if (r.url().endsWith(".js")) { try { js += (await r.body()).length; } catch {} } });
    await page.addInitScript(() => {
      window.__lcp = 0; window.__cls = 0;
      new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(B + p, { waitUntil: "networkidle" }); await sleep(800);
    const m = await page.evaluate(() => ({ lcp: Math.round(window.__lcp), cls: +window.__cls.toFixed(3), ttfb: Math.round(performance.getEntriesByType("navigation")[0].responseStart) }));
    perf[p] = { ...m, jsKB: Math.round(js / 1024) };
    await ctx.close();
  }
  const worst = Object.values(perf);
  assert(worst.every((m) => m.cls < 0.1), "CLS ≥ 0.1: " + JSON.stringify(perf));
  assert(worst.every((m) => m.lcp < 2500), "LCP ≥ 2.5 s: " + JSON.stringify(perf));
  return perf;
});

await browser.close();
for (const p of servers) p.kill("SIGTERM");
smtp.close();
writeFileSync(`${ROOT}tests/e2e/report.json`, JSON.stringify({ date: new Date().toISOString(), results, axeSummary, perf }, null, 2));
console.log(`\n${results.length - failed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
