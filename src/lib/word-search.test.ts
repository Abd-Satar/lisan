import { test } from "node:test";
import assert from "node:assert/strict";
import { compareForQuery, matchRank, normalizeQuery, parsePage } from "./word-search";

const word = (english: string, arabic: string, extra: Partial<{ arabicAlt: string[]; source: "LISAN" | "WIKTIONARY"; level: "BEGINNER" | "INTERMEDIATE" | "ADVANCED" }> = {}) => ({
  english,
  arabic,
  arabicAlt: extra.arabicAlt ?? [],
  source: extra.source ?? "WIKTIONARY",
  level: extra.level ?? "BEGINNER",
});

test("normalizeQuery trims, strips Arabic vowel marks and drops empty searches", () => {
  assert.equal(normalizeQuery("  مِيرَاث  "), "ميراث");
  assert.equal(normalizeQuery("   "), undefined);
  assert.equal(normalizeQuery(undefined), undefined);
  assert.equal(normalizeQuery("a".repeat(80))?.length, 60);
});

test("parsePage accepts whole numbers from 1", () => {
  assert.equal(parsePage("3"), 3);
  assert.equal(parsePage("0"), 1);
  assert.equal(parsePage("-2"), 1);
  assert.equal(parsePage("2.5"), 1);
  assert.equal(parsePage("abc"), 1);
  assert.equal(parsePage(undefined), 1);
});

test("matchRank puts the headword before words that merely contain the search", () => {
  assert.equal(matchRank(word("market", "سوق"), "Market"), 0);
  assert.equal(matchRank(word("marketing", "تسويق"), "market"), 1);
  assert.equal(matchRank(word("black market", "سوق سوداء"), "market"), 2);
  assert.equal(matchRank(word("bazaar", "بازار"), "market"), 3);
  assert.equal(matchRank(word("heritage", "تراث", { arabicAlt: ["إرث"] }), "إرث"), 0);
});

test("compareForQuery ranks by match, then LISAN entries, level and alphabet", () => {
  const words = [
    word("bazaar", "بازار"),
    word("black market", "سوق سوداء"),
    word("market", "سوق", { level: "ADVANCED" }),
    word("marketing", "تسويق", { source: "LISAN" }),
    word("market share", "حصة سوقية", { level: "INTERMEDIATE" }),
  ];
  const sorted = [...words].sort(compareForQuery("market")).map((w) => w.english);
  assert.deepEqual(sorted, ["market", "marketing", "market share", "black market", "bazaar"]);
});
