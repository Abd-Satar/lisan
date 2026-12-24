import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { pgConfig } from "../src/lib/db-config";
import type { Difficulty, Subject } from "../src/generated/prisma/enums";
import { exercises } from "../src/content/exercises";
import { exercisesAr } from "../src/content/exercises-ar";
import { vocabulary } from "../src/content/vocabulary";

const prisma = new PrismaClient({
  adapter: new PrismaPg(pgConfig(process.env.DIRECT_URL ?? process.env.DATABASE_URL)),
});

/** A word adapted from Wiktionary by scripts/wiktionary/build.ts (CC BY-SA 4.0). */
type ImportedWord = {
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
  level: Difficulty;
};

const WIKTIONARY_FILE = path.join(import.meta.dirname, "data", "wiktionary-words.json");
const CHUNK = 500;

function chunks<T>(items: T[], size = CHUNK) {
  return Array.from({ length: Math.ceil(items.length / size) }, (_, i) => items.slice(i * size, (i + 1) * size));
}

async function seedWiktionary() {
  if (!fs.existsSync(WIKTIONARY_FILE)) return 0;
  const imported = (JSON.parse(fs.readFileSync(WIKTIONARY_FILE, "utf8")) as ImportedWord[]).map((w) => ({
    ...w,
    source: "WIKTIONARY" as const,
  }));
  const wanted = new Set(imported.map((w) => w.slug));
  const existing = new Set(
    (await prisma.word.findMany({ where: { slug: { in: [...wanted] } }, select: { slug: true } })).map((w) => w.slug),
  );

  // New words in bulk; words already there are updated in batches. Either way user progress is kept.
  for (const batch of chunks(imported.filter((w) => !existing.has(w.slug)))) {
    await prisma.word.createMany({ data: batch, skipDuplicates: true });
  }
  for (const batch of chunks(imported.filter((w) => existing.has(w.slug)), 250)) {
    // A cold or remote database can take longer than Prisma's 5-second default for 250 updates.
    await prisma.$transaction(
      batch.map(({ slug, ...data }) => prisma.word.update({ where: { slug }, data })),
      { timeout: 60_000 },
    );
  }

  // A re-run of the import can drop words; remove those, unless a learner has saved them.
  const { count } = await prisma.word.deleteMany({
    where: { source: "WIKTIONARY", slug: { notIn: [...wanted] }, learners: { none: {} } },
  });
  if (count) console.log(`Removed ${count} Wiktionary words that are no longer in the import.`);
  return imported.length;
}

async function main() {
  // Upsert by slug, so re-running the seed updates content without touching user progress.
  for (const { slug, ...rest } of exercises) {
    const data = { ...rest, ...exercisesAr[slug] };
    await prisma.exercise.upsert({ where: { slug }, create: { slug, ...data }, update: data });
  }
  for (const { slug, ...data } of vocabulary) {
    await prisma.word.upsert({ where: { slug }, create: { slug, ...data }, update: data });
  }
  const imported = await seedWiktionary();
  console.log(
    `Seeded ${exercises.length} exercises, ${vocabulary.length} LISAN words and ${imported} words from Wiktionary.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
