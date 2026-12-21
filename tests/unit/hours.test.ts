import { test } from "node:test";
import assert from "node:assert/strict";
import { berlinNow, openState, groupedHours } from "../../src/lib/hours.ts";

test("berlinNow uses Europe/Berlin regardless of host timezone", () => {
  // 2026-12-21 16:30 UTC = 17:30 in Berlin (CET, UTC+1), a Monday
  const r = berlinNow(new Date("2026-12-21T16:30:00Z"));
  assert.deepEqual(r, { day: "mo", minutes: 17 * 60 + 30 });
  // Summer time: 2026-07-04 10:00 UTC = 12:00 CEST, Saturday
  assert.deepEqual(berlinNow(new Date("2026-07-04T10:00:00Z")), { day: "sa", minutes: 12 * 60 });
});

test("openState for weekdays and weekends", () => {
  assert.deepEqual(openState(new Date("2026-12-21T16:30:00Z")), { kind: "open", closes: "22:00" }); // Mo 17:30
  assert.deepEqual(openState(new Date("2026-12-21T10:00:00Z")), { kind: "later", opens: "17:00" }); // Mo 11:00
  assert.deepEqual(openState(new Date("2026-12-21T21:30:00Z")), { kind: "closed", nextDay: "tu", opens: "17:00" }); // Mo 22:30
  assert.deepEqual(openState(new Date("2026-12-25T22:00:00Z")), { kind: "closed", nextDay: "sa", opens: "12:00" }); // Fr 23:00
  assert.deepEqual(openState(new Date("2026-12-26T11:00:00Z")), { kind: "open", closes: "22:00" }); // Sa 12:00
});

test("grouped hours match the central data", () => {
  assert.deepEqual(groupedHours(), [
    { from: "mo", to: "fr", opens: "17:00", closes: "22:00" },
    { from: "sa", to: "su", opens: "12:00", closes: "22:00" },
  ]);
});
