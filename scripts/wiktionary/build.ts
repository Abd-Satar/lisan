// Step 2 of the Wiktionary import: turn .cache/wiktionary/candidates.jsonl (from fetch.mjs)
// into prisma/data/wiktionary-words.json: about 1,000 words for each of the seven fields.
//
// Usage: npx tsx scripts/wiktionary/build.ts [perField=1000]
//
// What it does, per entry:
// - picks the sense that the first Arabic translation belongs to, and takes the definition,
//   example, synonyms and antonyms from that sense;
// - sorts the word into a field from the topics and categories Wiktionary gives that sense
//   (approximate: Wiktionary's topics are not a translation syllabus);
// - leaves out vulgar, offensive, slang, obsolete and abbreviated entries, names and
//   capitalised words, and words the hand-written vocabulary already has;
// - strips Arabic diacritics so the words match the rest of the bank and plain-text search;
// - sets the level from how many languages translate the word: a rough proxy for how common it is.
//
// The output is adapted from Wiktionary and is licensed CC BY-SA 4.0, like its source.

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { vocabulary } from "../../src/content/vocabulary";

type Subject = "GENERAL" | "LITERATURE" | "MEDIA" | "BUSINESS" | "ACADEMIC" | "SCIENTIFIC" | "CULTURAL";
type Level = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

type Sense = {
  glosses: string[];
  tags: string[];
  topics: string[];
  categories: string[];
  examples: string[];
  synonyms: string[];
  antonyms: string[];
};
type Candidate = {
  word: string;
  pos: "noun" | "verb" | "adj" | "adv";
  translationCount: number;
  ipa: { ipa: string; tags: string[] }[];
  synonyms: string[];
  antonyms: string[];
  senses: Sense[];
  arabic: { word: string; sense: string; tags: string[]; roman: string }[];
};

export type ImportedWord = {
  slug: string;
  english: string;
  arabic: string;
  arabicAlt: string[];
  partOfSpeech: string;
  definition: string;
  exampleEn: string | null;
  ipa: string | null;
  synonyms: string[];
  antonyms: string[];
  subject: Subject;
  level: Level;
};

const PER_FIELD = Number(process.argv[2] ?? 1000);
const INPUT = path.resolve(".cache/wiktionary/candidates.jsonl");
const OUTPUT = path.resolve("prisma/data/wiktionary-words.json");

// Topic and category names (lower-cased) that place a sense in a field. Legal terms go to
// Business, where the Lab keeps its legal texts; news, politics and the military go to Media.
const FIELD_TERMS: Record<Exclude<Subject, "GENERAL">, string[]> = {
  SCIENTIFIC: [
    "natural-sciences", "physical-sciences", "mathematics", "engineering", "medicine", "biology", "chemistry",
    "physics", "anatomy", "botany", "pathology", "zoology", "geology", "astronomy", "electrical-engineering",
    "geometry", "computing", "programming", "electromagnetism", "electricity", "energy", "microbiology",
    "biochemistry", "genetics", "ecology", "meteorology", "electronics", "pharmacology", "physiology",
    "mineralogy", "organic-chemistry", "algebra", "calculus", "computer-science", "immunology", "virology",
    "neuroscience", "neurology", "cardiology", "surgery", "dentistry", "optics", "mechanics", "thermodynamics",
    "diseases", "entomology", "ornithology", "ichthyology", "mycology", "units of measure", "chemical elements",
    "sciences", "climatology", "oceanography", "paleontology", "cytology", "hematology", "oncology", "veterinary",
  ],
  ACADEMIC: [
    "human-sciences", "linguistics", "philosophy", "logic", "psychology", "history", "education", "grammar",
    "phonology", "phonetics", "sociology", "anthropology", "archaeology", "statistics", "geography", "semantics",
    "morphology", "syntax", "academia", "epistemology", "ethics", "pedagogy", "lexicography", "pragmatics",
    "translation studies", "historiography", "demography", "cartography", "research", "universities",
    "translation-studies", "social-science", "thinking", "languages", "writing systems", "punctuation marks", "schools",
    "systems theory", "evolutionary theory", "orthography", "linguistic-morphology", "taxonomy",
  ],
  MEDIA: [
    "media", "journalism", "broadcasting", "television", "film", "publishing", "internet", "communications",
    "politics", "government", "military", "war", "telecommunications", "radio", "photography", "social-media",
    "crime", "law enforcement", "elections", "newspapers", "diplomacy", "international relations", "terrorism",
    "espionage", "propaganda", "public relations", "cinematography", "video", "law-enforcement", "criminology",
    "forms of government", "heads of state", "capital punishment", "prison", "criminals", "murder", "violence",
    "human migration", "forms of discrimination", "artillery", "weaponry", "journalism", "television", "comics",
  ],
  BUSINESS: [
    "business", "finance", "economics", "commerce", "trade", "accounting", "marketing", "banking", "law",
    "insurance", "management", "real-estate", "stock-market", "taxation", "advertising", "currencies", "money",
    "contract law", "criminal law", "legal", "investment", "employment", "industry", "manufacturing", "retail",
    "shipping", "logistics", "property law", "labour", "bookkeeping", "auditing", "tax", "occupations", "wealth",
    "shops", "healthcare occupations", "real estate", "numismatics",
  ],
  LITERATURE: [
    "literature", "poetry", "rhetoric", "fiction", "drama", "theater", "prosody", "narratology", "stock characters",
    "science fiction", "literary genres", "emotions", "fantasy", "storytelling", "writing", "figures of speech",
    "science-fiction", "personality", "love", "fear", "happiness", "sadness", "anger", "pain", "comedy", "books",
    "fictional abilities", "authorship", "appearance", "death", "beauty", "mythology", "folklore",
  ],
  CULTURAL: [
    "religion", "christianity", "islam", "judaism", "buddhism", "hinduism", "mysticism", "music", "arts", "art",
    "food", "foods", "cooking", "clothing", "fashion", "heraldry", "monarchy", "nobility", "architecture",
    "mythology", "mythological creatures", "dance", "folklore", "culture", "festivals", "holidays", "theology",
    "musical instruments", "musical genres", "spices and herbs", "fruits", "vegetables", "headwear", "beverages",
    "desserts", "breads", "family", "marriage", "weddings", "funerals", "customs", "etiquette", "sculpture",
    "painting", "crafts", "textiles", "jewelry", "cuisine", "baking", "tea", "coffee", "nationalities",
    "catholicism", "roman-catholicism", "roman catholicism", "biblical", "ecclesiastical", "religious occupations", "meats",
    "cheeses", "sweets", "cakes and pastries", "grains", "herbs", "spices", "milk", "food and drink", "footwear",
    "male family members", "female family members", "ottoman empire", "demonyms", "ethnonyms", "occult", "astrology",
  ],
};
// Ties go to the more specific field.
const FIELD_ORDER: Exclude<Subject, "GENERAL">[] = [
  "LITERATURE", "BUSINESS", "MEDIA", "ACADEMIC", "CULTURAL", "SCIENTIFIC",
];
const TERM_FIELD = new Map<string, Exclude<Subject, "GENERAL">>();
for (const field of FIELD_ORDER) for (const term of FIELD_TERMS[field]) if (!TERM_FIELD.has(term)) TERM_FIELD.set(term, field);

// Topics that are specialised but belong to none of the seven fields: such a sense is skipped
// rather than counted as general vocabulary.
const OFF_FIELD = new Set([
  "nautical", "sports", "ball-games", "card-games", "board-games", "video-games", "games", "cricket", "baseball",
  "golf", "chess", "poker", "soccer", "football", "martial-arts", "hobbies", "lifestyle", "transport", "aviation",
  "aeronautics", "aerospace", "railways", "rail-transport", "mining", "automotive", "fishing", "horticulture",
  "agriculture", "hunting", "equestrianism", "firearms", "weapons", "sex", "genitalia", "bdsm", "gambling",
  "wrestling", "tennis", "rugby", "basketball", "hockey", "cycling", "sailing", "climbing", "skiing", "boxing",
]);

const EXCLUDED_TAGS = new Set([
  "vulgar", "offensive", "derogatory", "slur", "ethnic", "slang", "obsolete", "rare", "form-of", "alt-of",
  "misspelling", "abbreviation", "initialism", "acronym", "nonstandard", "dialectal", "colloquial", "humorous",
  "euphemistic", "pejorative", "Internet", "dated",
]);
// Senses in a literary or older register count as Literature rather than being left out.
const LITERARY_TAGS = new Set(["literary", "poetic", "archaic", "figuratively"]);
// A word with any sense like this is left out altogether, so learners never stumble on it.
const RISKY_TAGS = new Set(["vulgar", "offensive", "slur", "ethnic", "derogatory"]);
const RISKY_CATEGORIES = /^(sex|genitalia|sexuality|sexual|prostitution|pornography|bdsm|lgbtq|ethnic slurs|insults|swear)/i;

const POS_NAME: Record<Candidate["pos"], string> = { noun: "noun", verb: "verb", adj: "adjective", adv: "adverb" };

const ARABIC_DIACRITICS = /[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g; // harakat, superscript alef, Quranic marks, tatweel
const ARABIC_WORD = /^[\u0621-\u064A\u0671-\u06D3]+(?: [\u0621-\u064A\u0671-\u06D3]+){0,3}$/;
const ENGLISH_WORD = /^[a-z][a-z'-]*(?: [a-z][a-z'-]*){0,2}$/;

function cleanArabic(word: string) {
  const plain = word.replace(ARABIC_DIACRITICS, "").replace(/\u0671/g, "\u0627").replace(/\s+/g, " ").trim();
  // Two spellings that differ only in vowels collapse to the same word ("مَيْت مَيِّت"): keep one.
  return [...new Set(plain.split(" "))].join(" ");
}

function tokens(text: string) {
  return new Set(
    text
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter((t) => t.length > 2),
  );
}

/** The sense a translation group belongs to: the one whose gloss shares most words with the group's label. */
function senseFor(entry: Candidate, label: string): Sense | undefined {
  const usable = entry.senses.filter((s) => s.glosses.length && !s.tags.some((t) => t === "form-of" || t === "alt-of"));
  if (!usable.length) return undefined;
  const want = tokens(label);
  if (!want.size) return usable[0];
  let best = usable[0];
  let bestScore = 0;
  for (const sense of usable) {
    const have = tokens(sense.glosses.join(" "));
    let hit = 0;
    for (const t of want) if (have.has(t)) hit++;
    const score = hit / want.size;
    if (score > bestScore) {
      best = sense;
      bestScore = score;
    }
  }
  return best;
}

function senseTerms(sense: Sense) {
  return [...sense.topics, ...sense.categories].map((t) => t.toLowerCase());
}

type Placement = { subject: Subject; confidence: number };

/**
 * The field of the taught sense, and how sure that is: 3 from Wiktionary's topics, categories or
 * register tags, 2 or 1 from keywords in the definition, 0 for general vocabulary. "skip" when the
 * topic is specialised but outside the seven fields.
 */
function fieldOf(chosen: Sense): Placement | "skip" {
  const score = new Map<Exclude<Subject, "GENERAL">, number>();
  const add = (field: Exclude<Subject, "GENERAL">, n: number) => score.set(field, (score.get(field) ?? 0) + n);
  const chosenTerms = senseTerms(chosen);
  for (const term of chosenTerms) {
    const field = TERM_FIELD.get(term);
    if (field) add(field, 3);
  }
  // Literary register: what students meet in novels, poetry and older prose.
  if (chosen.tags.some((t) => LITERARY_TAGS.has(t))) add("LITERATURE", 3);
  // Only the taught sense counts: "heavy" has physics senses, but learners meet it as "having great weight".
  let best: Exclude<Subject, "GENERAL"> | undefined;
  for (const field of FIELD_ORDER) {
    const s = score.get(field) ?? 0;
    if (s >= 3 && s > (best ? score.get(best)! : 0)) best = field;
  }
  if (best) return { subject: best, confidence: 3 };
  if (chosenTerms.some((t) => OFF_FIELD.has(t))) return "skip";
  // A topic we do not map (e.g. "heraldry" is mapped, "nautical" is not): only general if the sense has none.
  if (chosen.topics.length) return "skip";
  return fieldFromGloss(chosen.glosses[chosen.glosses.length - 1]) ?? { subject: "GENERAL", confidence: 0 };
}

// Most everyday words carry no topic in Wiktionary. For those, the definition's wording is the
// best hint: "a fee paid to a bank" is business vocabulary even without a "business" topic.
const GLOSS_KEYWORDS: [Exclude<Subject, "GENERAL">, RegExp][] = [
  ["BUSINESS", /\b(money|monetary|financ\w*|business\w*|compan(y|ies)|commerc\w*|trad(e|ing|er)|market\w*|prices?|profits?|tax\w*|banks?|banking|debts?|loans?|invest\w*|employ\w*|salar(y|ies)|wages?|contracts?|lawsuit|lawyers?|court|judge|property|purchas\w*|sell(ing|er)?|sales?|goods|customers?|payments?|insur\w*|budget\w*|econom\w*|industr\w*|corporat\w*|merchant|fees?|funds?|capital|assets?|credit|shares?|rent(al|ed|ing)?|job|occupation|workers?|workplace|offices?|owners?|ownership|consumers?|suppliers?|clients?|deals?|negotiat\w*|managers?|staff|hir(e|ing)|brands?|exports?|imports?|retail\w*|wholesale\w*)\b/i],
  ["MEDIA", /\b(news|newspapers?|journalis\w*|reports?|broadcast\w*|television|radio|press|politic\w*|government\w*|army|soldiers?|military|wars?|battle|weapons?|elect\w*|votes?|voting|parliament\w*|minister\w*|president\w*|officials?|protest\w*|police|crimes?|criminals?|attacks?|enem(y|ies)|treat(y|ies)|diplomat\w*|citizens?|campaign\w*|rebel\w*|terror\w*|refugees?|announc\w*|authorit(y|ies)|policy|policies|regime|advertis\w*|nations?|national|countr(y|ies)|internet|online|websites?|celebrit\w*|audiences?|viewers?|spokes\w*|headlines?|scandals?|rumou?rs?|riot\w*|ceasefire|sanctions?|summit|embass(y|ies)|ambassador\w*|coup|invasion|invad\w*|hostages?|casualt(y|ies)|troops?|militia\w*|insurgen\w*|corrupt\w*|demonstrat(ion|ors?)|uprising|revolution\w*)\b/i],
  ["LITERATURE", /\b(poem|poet\w*|story|stories|novel\w*|tales?|fiction\w*|literary|literature|verse|characters?|narrat\w*|myth\w*|legend\w*|heroi?c?|drama\w*|trag(ic|edy)|romanc\w*|emotion\w*|feelings?|sorrow\w*|grief|griev\w*|joy\w*|love|loving|fear\w*|ang(er|ry)|beaut\w*|sad\w*|happ(y|iness)|gloom\w*|dreams?|soul|heart|longing|lonel\w*|passion\w*|pride|proud|shame\w*|cruel\w*|gentle|tender|bitter\w*|despair|hope\w*|melanchol\w*|mourn\w*|delight\w*|wonder\w*|splendo\w*|graceful|wicked|noble|brave\w*|courage\w*|weep\w*|sigh\w*|whisper\w*|imaginar\w*|magic\w*|enchant\w*|spirits?|ghosts?|knights?|castles?|kingdoms?|princes?s?|fairy|fable\w*|tears?|smil\w*|laugh\w*|frown\w*|gaz(e|ing)|glanc\w*|stare|staring|tremb\w*|shiver\w*|gloomy|shadows?|twilight|dusk|moonlight|sorrowful|mournful|tearful|wistful|yearn\w*|nostalg\w*|rage|fury|furious|jealous\w*|envy|envious|resent\w*|remorse|regret\w*|guilt\w*|innocen\w*|virtu\w*|vice|sin|sinful|dignity|honou?r\w*|betray\w*|loyal\w*|reveng\w*|vengeance|destiny|fate|doom\w*|grace|mercy|merciful|solitude|secret\w*|mysteri\w*|wander\w*|journey\w*|adventur\w*|exile\w*)\b/i],
  ["ACADEMIC", /\b(stud(y|ies|ying)|theor(y|ies|etical)|research\w*|scholar\w*|academ\w*|universit(y|ies)|students?|teach\w*|educat\w*|knowledge|scien\w*|method\w*|analys\w*|analyz\w*|argument\w*|concepts?|evidence|hypothes\w*|principles?|logic\w*|reason\w*|philosoph\w*|language|grammar\w*|linguistic\w*|history|historical|society|social|data|measure\w*|degree|essay|thesis|lecture\w*|exam\w*|course|subject|abstract|systematic|classif\w*|categor\w*|investigat\w*|experiment\w*|statistic\w*|idea|ideas|understand\w*|interpret\w*|explain\w*|explanation)\b/i],
];

function fieldFromGloss(gloss: string): Placement | undefined {
  let best: Exclude<Subject, "GENERAL"> | undefined;
  let bestHits = 0;
  let tied = false;
  for (const [field, re] of GLOSS_KEYWORDS) {
    const hits = gloss.match(new RegExp(re.source, "gi"))?.length ?? 0;
    if (hits > bestHits) {
      best = field;
      bestHits = hits;
      tied = false;
    } else if (hits && hits === bestHits) tied = true;
  }
  // A definition that points two ways equally ("a legal story") stays general.
  if (!best || tied) return undefined;
  return { subject: best, confidence: Math.min(bestHits, 2) };
}

function pickIpa(list: Candidate["ipa"]) {
  const phonemic = list.filter((p) => /^\/[^/]+\/$/.test(p.ipa) && p.ipa.length <= 40);
  const by = (re: RegExp) => phonemic.find((p) => p.tags.some((t) => re.test(t)));
  return (by(/Received-Pronunciation|^UK$/) ?? by(/General-American|^US$/) ?? phonemic[0])?.ipa ?? null;
}

function pickExample(word: string, sense: Sense) {
  const stem = word.split(" ")[0];
  const root = stem.length > 4 ? stem.slice(0, stem.length - 2) : stem;
  const re = new RegExp(`\\b${root.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i");
  const fits = sense.examples
    .map((e) => e.replace(/^["“'‘]+|["”'’]+$/g, "").trim())
    .filter((e) => e.length >= 20 && e.length <= 150 && !/[\n[\]|{}<>_]|…|\.\.\./.test(e) && re.test(e))
    .filter((e) => /^[A-Z"“‘']/.test(e) && /[.!?"”’']$/.test(e));
  return fits.sort((a, b) => a.length - b.length)[0] ?? null;
}

function cleanDefinition(gloss: string) {
  let d = gloss.replace(/\s+/g, " ").trim();
  if (d.length > 240) {
    const cut = d.slice(0, 240);
    const stop = Math.max(cut.lastIndexOf("; "), cut.lastIndexOf(". "));
    d = (stop > 80 ? cut.slice(0, stop) : cut.slice(0, cut.lastIndexOf(" "))) + "…";
  }
  d = d.charAt(0).toUpperCase() + d.slice(1);
  return /[.…!?)]$/.test(d) ? d : `${d}.`;
}

function relatedWords(list: string[], word: string, max: number) {
  const seen = new Set<string>([word.toLowerCase()]);
  const out: string[] = [];
  for (const w of list) {
    const k = w.toLowerCase();
    if (seen.has(k) || !/^[A-Za-z][A-Za-z' -]{1,30}$/.test(w) || w.startsWith("Thesaurus")) continue;
    seen.add(k);
    out.push(w);
    if (out.length === max) break;
  }
  return out;
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

type Built = Omit<ImportedWord, "slug" | "level"> & { pos: Candidate["pos"]; commonness: number; confidence: number };

function build(entry: Candidate): Built | null {
  const word = entry.word.trim();
  if (!ENGLISH_WORD.test(word) || word.length < 2 || word.length > 28) return null;
  if (/^un(un|bi|tri)[a-z]+ium$/.test(word)) return null; // placeholder names of chemical elements
  if (entry.senses.some((s) => s.tags.some((t) => RISKY_TAGS.has(t)) || s.categories.some((c) => RISKY_CATEGORIES.test(c)))) {
    return null;
  }

  // The first Arabic translation group decides the sense and the main Arabic equivalent.
  const arabic = entry.arabic
    .filter((t) => typeof t.word === "string")
    .map((t) => ({ ...t, clean: cleanArabic(t.word) }))
    .filter((t) => ARABIC_WORD.test(t.clean) && t.clean.length <= 40);
  if (!arabic.length) return null;
  const label = arabic[0].sense;
  const sense = senseFor(entry, label);
  if (!sense || sense.tags.some((t) => EXCLUDED_TAGS.has(t))) return null;

  const placement = fieldOf(sense);
  if (placement === "skip") return null;
  const { subject, confidence } = placement;

  const group = arabic.filter((t) => t.sense === label).map((t) => t.clean);
  const main = group[0];
  const arabicAlt = [...new Set(group.slice(1))].filter((w) => w !== main).slice(0, 4);

  const synonyms = relatedWords(sense.synonyms.length ? sense.synonyms : entry.synonyms.slice(0, 3), word, 5);
  const antonyms = relatedWords(sense.antonyms.length ? sense.antonyms : entry.antonyms.slice(0, 2), word, 4);

  return {
    english: word,
    arabic: main,
    arabicAlt,
    partOfSpeech: POS_NAME[entry.pos],
    definition: cleanDefinition(sense.glosses[sense.glosses.length - 1]),
    exampleEn: pickExample(word, sense),
    ipa: pickIpa(entry.ipa),
    synonyms,
    antonyms,
    subject,
    pos: entry.pos,
    commonness: entry.translationCount,
    confidence,
  };
}

async function main() {
  if (!fs.existsSync(INPUT)) throw new Error(`Missing ${INPUT}: run node scripts/wiktionary/fetch.mjs first.`);
  const handWritten = new Set(vocabulary.map((w) => w.english.toLowerCase()));
  const takenSlugs = new Set(vocabulary.map((w) => w.slug));

  // One entry per English word: the part of speech that is translated most widely.
  const byWord = new Map<string, Built>();
  const lines = readline.createInterface({ input: fs.createReadStream(INPUT), crlfDelay: Infinity });
  for await (const line of lines) {
    const built = build(JSON.parse(line) as Candidate);
    if (!built || handWritten.has(built.english)) continue;
    const prev = byWord.get(built.english);
    if (!prev || built.commonness > prev.commonness) byWord.set(built.english, built);
  }

  const pools = new Map<Subject, Built[]>();
  for (const w of byWord.values()) pools.set(w.subject, [...(pools.get(w.subject) ?? []), w]);

  const out: ImportedWord[] = [];
  const report: string[] = [];
  for (const subject of ["GENERAL", "LITERATURE", "MEDIA", "BUSINESS", "ACADEMIC", "SCIENTIFIC", "CULTURAL"] as Subject[]) {
    // Surest matches first, then the most widely translated; levels then follow commonness alone.
    const pool = (pools.get(subject) ?? []).sort(
      (a, b) => b.confidence - a.confidence || b.commonness - a.commonness || a.english.localeCompare(b.english),
    );
    const chosen = pool
      .slice(0, PER_FIELD)
      .sort((a, b) => b.commonness - a.commonness || a.english.localeCompare(b.english));
    report.push(`${subject.padEnd(11)} ${String(chosen.length).padStart(5)} of ${pool.length} candidates`);
    chosen.forEach((w, rank) => {
      const share = rank / chosen.length;
      const level: Level = share < 0.35 ? "BEGINNER" : share < 0.7 ? "INTERMEDIATE" : "ADVANCED";
      let slug = slugify(w.english);
      if (takenSlugs.has(slug)) slug = `${slug}-${w.pos}`;
      takenSlugs.add(slug);
      out.push({
        slug,
        english: w.english,
        arabic: w.arabic,
        arabicAlt: w.arabicAlt,
        partOfSpeech: w.partOfSpeech,
        definition: w.definition,
        exampleEn: w.exampleEn,
        ipa: w.ipa,
        synonyms: w.synonyms,
        antonyms: w.antonyms,
        subject: w.subject,
        level,
      });
    });
  }

  out.sort((a, b) => a.slug.localeCompare(b.slug));
  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  // One entry per line keeps diffs readable when the import is re-run.
  fs.writeFileSync(OUTPUT, `[\n${out.map((w) => JSON.stringify(w)).join(",\n")}\n]\n`);
  console.log(report.join("\n"));
  const withExample = out.filter((w) => w.exampleEn).length;
  const withIpa = out.filter((w) => w.ipa).length;
  console.log(`${out.length} words → ${path.relative(process.cwd(), OUTPUT)} (${withExample} with an example, ${withIpa} with IPA)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
