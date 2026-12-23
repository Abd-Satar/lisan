// Step 1 of the Wiktionary import: download kaikki.org's extract of English Wiktionary
// (nouns, verbs, adjectives, adverbs), keep only English entries with an Arabic translation,
// and write the fields the build step needs to .cache/wiktionary/candidates.jsonl.
//
// The source files are about 2.9 GB in all, so they are streamed and filtered on the fly,
// never saved. Usage: node scripts/wiktionary/fetch.mjs
//
// Wiktionary content is licensed CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { Readable } from "node:stream";
import { createGunzip } from "node:zlib";

const POS = ["noun", "verb", "adj", "adv"];
const url = (pos) => `https://kaikki.org/dictionary/English/pos-${pos}/kaikki.org-dictionary-English-by-pos-${pos}.jsonl`;
const outDir = path.resolve(".cache/wiktionary");
fs.mkdirSync(outDir, { recursive: true });
const out = fs.createWriteStream(path.join(outDir, "candidates.jsonl"));

const isArabic = (t) => t && (t.lang_code === "ar" || t.code === "ar");
const names = (list) => (list ?? []).map((c) => (typeof c === "string" ? c : c?.name)).filter(Boolean);
const words = (list) => (list ?? []).map((s) => s?.word).filter(Boolean);

function compact(entry) {
  const entryTranslations = entry.translations ?? [];
  const senseTranslations = (entry.senses ?? []).flatMap((s) => s.translations ?? []);
  const all = [...entryTranslations, ...senseTranslations];
  const arabic = all.filter(isArabic);
  if (!arabic.length) return null;
  return {
    word: entry.word,
    pos: entry.pos,
    // How many translations the entry has in all languages: a rough measure of how common it is.
    translationCount: all.length,
    ipa: (entry.sounds ?? []).filter((s) => s.ipa).map((s) => ({ ipa: s.ipa, tags: s.tags ?? [] })),
    synonyms: words(entry.synonyms),
    antonyms: words(entry.antonyms),
    senses: (entry.senses ?? []).map((s) => ({
      glosses: s.glosses ?? [],
      tags: s.tags ?? [],
      topics: s.topics ?? [],
      categories: names(s.categories),
      examples: (s.examples ?? []).map((e) => e.text).filter(Boolean),
      synonyms: words(s.synonyms),
      antonyms: words(s.antonyms),
    })),
    arabic: arabic.map((t) => ({ word: t.word, sense: t.sense ?? "", tags: t.tags ?? [], roman: t.roman ?? "" })),
  };
}

let kept = 0;
for (const pos of POS) {
  const res = await fetch(url(pos), { headers: { "accept-encoding": "gzip" } });
  if (!res.ok || !res.body) throw new Error(`${pos}: HTTP ${res.status}`);
  // fetch decompresses gzip transfer encoding itself; guard against a raw .gz body too.
  let stream = Readable.fromWeb(res.body);
  if (res.headers.get("content-type")?.includes("gzip")) stream = stream.pipe(createGunzip());
  const lines = readline.createInterface({ input: stream, crlfDelay: Infinity });
  let seen = 0;
  for await (const line of lines) {
    seen++;
    if (!line.includes('"ar"')) continue; // cheap pre-filter before parsing
    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      continue;
    }
    if (entry.lang_code !== "en") continue;
    const record = compact(entry);
    if (!record) continue;
    out.write(JSON.stringify(record) + "\n");
    kept++;
  }
  console.log(`${pos}: ${seen} entries read, ${kept} kept so far`);
}
out.end();
console.log(`Done: ${kept} English entries with Arabic translations in .cache/wiktionary/candidates.jsonl`);
