import { test } from "node:test";
import assert from "node:assert/strict";
import { preferredLocale } from "./locale.ts";

const cases: Array<[string | null | undefined, "es" | "en"]> = [
  ["en-US,en;q=0.9", "en"],
  ["EN-gb", "en"],
  ["es-AR,es;q=0.9,en;q=0.8", "es"],
  ["es;q=0.5,en-GB;q=0.8", "en"],
  ["en;q=0.5,es;q=0.8", "es"],
  // Browser not in English: Spanish, even when English is accepted as a fallback.
  ["fr-FR,fr;q=0.9,en;q=0.8", "es"],
  ["pt-BR,en", "es"],
  // Ties keep header order.
  ["en;q=0.8,es;q=0.8", "en"],
  ["en;q=0", "es"],
  ["*", "es"],
  ["", "es"],
  [null, "es"],
  [undefined, "es"],
  ["garbage;q=abc,en", "en"],
];

for (const [header, expected] of cases) {
  test(`${JSON.stringify(header)} -> ${expected}`, () => {
    assert.equal(preferredLocale(header), expected);
  });
}
