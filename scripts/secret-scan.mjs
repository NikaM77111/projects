/**
 * Secret scan: source, public files and the built client output (.next/static).
 * Fails on (1) common credential patterns, (2) any value of a sensitive env var
 * found in client-reachable files, (3) NEXT_PUBLIC_ variables in source, (4) source maps.
 * Usage: npm run build && npm run scan:secrets   (set SMTP_PASS etc. to test real values)
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const SKIP = new Set(["node_modules", ".git", ".next/cache", ".next/server", ".next/build", ".next/types", ".next/diagnostics", "tests/e2e/screenshots"]);
const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name); const rel = relative(ROOT, p);
    if ([...SKIP].some((s) => rel === s || rel.startsWith(s + "/"))) continue;
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out); else if (st.size < 5_000_000) out.push(p);
  }
  return out;
};

const PATTERNS = [
  ["private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["AWS key", /AKIA[0-9A-Z]{16}/],
  ["Google API key", /AIza[0-9A-Za-z_-]{35}/],
  ["GitHub token", /gh[pousr]_[0-9A-Za-z]{36,}/],
  ["Slack token", /xox[abprs]-[0-9A-Za-z-]{10,}/],
  ["Stripe key", /sk_(live|test)_[0-9A-Za-z]{20,}/],
  ["SendGrid key", /SG\.[0-9A-Za-z_-]{20,}\.[0-9A-Za-z_-]{20,}/],
  ["Resend key", /re_[0-9A-Za-z]{20,}/],
  ["password assignment", /(SMTP_PASS|PASSWORD|SECRET)\s*[:=]\s*["'][^"'\s]{6,}["']/i],
];
const SENSITIVE_ENV = ["SMTP_PASS", "SMTP_USER", "SMTP_HOST"];

const problems = [];
const files = walk(ROOT).filter((f) => /\.(m?[jt]sx?|json|css|html|txt|md|env.*|example|ya?ml|map)$/.test(f) || f.includes(".env"));
for (const f of files) {
  const rel = relative(ROOT, f);
  if (rel === "scripts/secret-scan.mjs") continue;
  const text = readFileSync(f, "utf8");
  for (const [name, re] of PATTERNS) if (re.test(text)) problems.push(`${rel}: ${name}`);
  if (rel.startsWith("src/") && /NEXT_PUBLIC_/.test(text)) problems.push(`${rel}: NEXT_PUBLIC_ variable in source`);
  if (rel.startsWith(".env") && rel !== ".env.example") problems.push(`${rel}: env file present in project tree (must stay untracked)`);
}

const clientDirs = [join(ROOT, ".next/static"), join(ROOT, "public")].filter(existsSync);
const clientFiles = clientDirs.flatMap((d) => walk(d));
for (const f of clientFiles) {
  const rel = relative(ROOT, f);
  if (f.endsWith(".map")) problems.push(`${rel}: source map in client output`);
  if (!/\.(js|css|html|json|txt)$/.test(f)) continue;
  const text = readFileSync(f, "utf8");
  for (const k of SENSITIVE_ENV) {
    const v = process.env[k];
    if (v && v.length >= 4 && text.includes(v)) problems.push(`${rel}: contains value of ${k}`);
    if (text.includes(k)) problems.push(`${rel}: references ${k}`);
  }
  if (/nodemailer|createTransport/.test(text)) problems.push(`${rel}: server mail code in client bundle`);
}

const gi = existsSync(join(ROOT, ".gitignore")) ? readFileSync(join(ROOT, ".gitignore"), "utf8") : "";
for (const need of [".env", ".env.*", "!.env.example", ".next/"]) if (!gi.split("\n").includes(need)) problems.push(`.gitignore missing "${need}"`);

console.log(`Scanned ${files.length} project files and ${clientFiles.length} client-reachable files.`);
if (problems.length) { console.error("Secret scan FAILED:\n  " + problems.join("\n  ")); process.exit(1); }
console.log("Secret scan passed: no credentials, no server secrets or mail code in client output, no source maps.");
