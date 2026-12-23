import { test } from "node:test";
import assert from "node:assert/strict";
import { localePath, negotiateLocale, stripLocale } from "./config";
import { fmt, plural } from "./format";
import { en } from "./dictionaries/en";
import { ar } from "./dictionaries/ar";

test("localePath and stripLocale round-trip app paths", () => {
  assert.equal(localePath("ar", "/lab"), "/ar/lab");
  assert.equal(localePath("en", "/"), "/en");
  assert.equal(stripLocale("/ar/lab/friday-market"), "/lab/friday-market");
  assert.equal(stripLocale("/en"), "/");
  assert.equal(stripLocale("/ar?x=1"), "/?x=1");
  // A segment that only starts like a locale is left alone.
  assert.equal(stripLocale("/arabic"), "/arabic");
});

test("negotiateLocale prefers whichever of Arabic or English ranks higher", () => {
  assert.equal(negotiateLocale("ar-EG,ar;q=0.9,en;q=0.8"), "ar");
  assert.equal(negotiateLocale("en-US,en;q=0.9,ar;q=0.8"), "en");
  assert.equal(negotiateLocale("fr-FR,fr;q=0.9,ar;q=0.5"), "ar");
  assert.equal(negotiateLocale("fr-FR"), "en");
  assert.equal(negotiateLocale(null), "en");
});

test("Arabic plurals use the dual and the 3–10 and 11–99 forms", () => {
  const forms = ar.workspace.words;
  assert.equal(plural("ar", forms, 0), "لا كلمات");
  assert.equal(plural("ar", forms, 1), "كلمة واحدة");
  assert.equal(plural("ar", forms, 2), "كلمتان");
  assert.equal(plural("ar", forms, 5), "5 كلمات");
  assert.equal(plural("ar", forms, 11), "11 كلمة");
  assert.equal(plural("ar", forms, 100), "100 كلمة");
});

test("English plurals use one and other", () => {
  assert.equal(plural("en", en.workspace.words, 1), "1 word");
  assert.equal(plural("en", en.workspace.words, 4), "4 words");
  assert.equal(plural("en", en.lab.count, 0), "No exercises");
});

test("fmt fills placeholders and leaves unknown ones visible", () => {
  assert.equal(fmt("{a} of {b}", { a: 2, b: 3 }), "2 of 3");
  assert.equal(fmt("{a} of {b}", { a: 2 }), "2 of {b}");
});

/** Walks both dictionaries in step, so a missing or extra entry fails the test. */
function compare(a: unknown, b: unknown, path: string, problems: string[]) {
  if (typeof a === "string") {
    if (typeof b !== "string") problems.push(`${path}: Arabic is not a string`);
    else if (!b.trim()) problems.push(`${path}: Arabic is empty`);
    else {
      // The same placeholders in both languages.
      const vars = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
      if (vars(a) !== vars(b)) problems.push(`${path}: placeholders differ (${vars(a)} vs ${vars(b)})`);
    }
    return;
  }
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) problems.push(`${path}: arrays differ in length`);
    else a.forEach((item, i) => compare(item, b[i], `${path}[${i}]`, problems));
    return;
  }
  if (a && typeof a === "object") {
    const isPlural = "other" in a;
    if (isPlural) {
      // Arabic plural entries need every form used for counts above two.
      for (const form of ["one", "few", "many", "other"]) {
        if (!(form in (b as object))) problems.push(`${path}: Arabic plural lacks "${form}"`);
      }
      return;
    }
    const keysA = Object.keys(a).sort();
    const keysB = Object.keys(b as object).sort();
    if (keysA.join() !== keysB.join()) problems.push(`${path}: keys differ`);
    for (const key of keysA) compare((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key], `${path}.${key}`, problems);
  }
}

test("the Arabic dictionary covers every English entry", () => {
  const problems: string[] = [];
  compare(en, ar, "dict", problems);
  assert.deepEqual(problems, []);
});
