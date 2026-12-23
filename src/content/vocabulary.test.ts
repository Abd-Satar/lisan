import { test } from "node:test";
import assert from "node:assert/strict";
import { vocabulary } from "./vocabulary";

test("every hand-written word has its definition in English and Arabic", () => {
  for (const w of vocabulary) {
    assert.match(w.definition, /[A-Za-z]/, w.slug);
    const arabic = (w.definitionAr.match(/[\u0600-\u06FF]/g) ?? []).length;
    const latin = (w.definitionAr.match(/[A-Za-z]/g) ?? []).length;
    assert.ok(arabic > 10 && latin === 0, `${w.slug}: the Arabic definition should be in Arabic`);
  }
});
