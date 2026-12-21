import { test } from "node:test";
import assert from "node:assert/strict";
import { createRateLimiter, normalize, validate } from "../../src/lib/contact-validation.ts";

const ok = { name: "Nino Beridze", email: "nino@example.org", phone: "", message: "Wir möchten im Mai feiern." };

test("accepts a valid message", () => {
  assert.deepEqual(validate(normalize(ok)), []);
});

test("rejects missing and malformed fields", () => {
  assert.deepEqual(validate(normalize({})), ["name", "email", "message"]);
  assert.ok(validate(normalize({ ...ok, email: "no-at-sign" })).includes("email"));
  assert.ok(validate(normalize({ ...ok, email: "a@b" })).includes("email"));
  assert.ok(validate(normalize({ ...ok, phone: "call me maybe" })).includes("phone"));
  assert.ok(validate(normalize({ ...ok, message: "short" })).includes("message"));
});

test("blocks header injection in name/email", () => {
  const n = normalize({ ...ok, name: "Eve\r\nBcc: victim@example.org", email: "eve@example.org\r\nBcc: x@y.z" });
  assert.ok(!/[\r\n]/.test(n.email));
  assert.ok(validate(n).includes("email"));
  // CR/LF in the name is folded to a space, so no header line can be created
  assert.ok(!/[\r\n]/.test(n.name));
});

test("strips control characters and enforces length limits", () => {
  const n = normalize({ ...ok, message: "Hallo\u0000\u0007 Welt, wie geht es?" });
  assert.equal(n.message, "Hallo Welt, wie geht es?");
  assert.ok(validate(normalize({ ...ok, message: "x".repeat(3001) })).includes("message"));
  assert.ok(validate(normalize({ ...ok, name: "x".repeat(101) })).includes("name"));
});

test("non-string input is treated as empty", () => {
  assert.deepEqual(validate(normalize({ name: 123, email: ["a"], message: { x: 1 } })), ["name", "email", "message"]);
});

test("rate limiter allows N requests per window", () => {
  const limit = createRateLimiter(2, 1000);
  assert.equal(limit("ip", 0), true);
  assert.equal(limit("ip", 10), true);
  assert.equal(limit("ip", 20), false);
  assert.equal(limit("other", 20), true);
  assert.equal(limit("ip", 1001), true);
});
