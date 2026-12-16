import assert from "node:assert/strict";
import { test } from "node:test";
import en from "./en.js";
import it from "./it.js";

// Riduce i testi alla sola struttura: chiavi, lunghezza degli elenchi, testo presente.
const shape = (value) =>
  typeof value === "string"
    ? value.trim().length > 0
    : Array.isArray(value)
      ? value.map(shape)
      : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]));

test("italiano e inglese hanno gli stessi testi", () => {
  assert.deepEqual(shape(en), shape(it));
});
