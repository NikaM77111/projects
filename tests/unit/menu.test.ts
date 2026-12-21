import { test } from "node:test";
import assert from "node:assert/strict";
import { allergenLegend, menu } from "../../src/content/menu.ts";

test("menu data is complete and consistent", () => {
  const items = menu.flatMap((s) => s.items);
  assert.equal(items.length, 48);
  for (const i of items) {
    assert.ok(Number.isInteger(i.price) && i.price > 0, `price ${i.name.de}`);
    assert.ok(i.name.de && i.name.en, `name ${i.name.de}`);
    for (const a of i.allergens ?? []) assert.ok(a in allergenLegend, `allergen ${a}`);
  }
  const ids = menu.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
});
