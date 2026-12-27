# LISAN · لسان

**Learn to translate. Think like a translator.**

LISAN is a translation-learning platform for Arabic–English translation students. It is built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4, Prisma ORM 7, PostgreSQL (Supabase) and Better Auth. It is an installable, mobile-first PWA.

## What's included

| Area | What it does |
| --- | --- |
| **Dashboard** | Greeting in English and Arabic, daily goal ring, learning streak (in the learner's own time zone), totals, a weekly progress chart, a daily challenge shared by everyone, recommended exercises and recent activity. |
| **Translation Lab** | 42 seeded exercises, in both directions, at three levels and across seven subjects (at least one for every subject, level and direction), listed in a new random order on every visit. Filters for direction, level and subject. Each exercise has a brief, a source text and a translation box with an auto-saved draft. Each submission is graded (see *Grading* below). Review shows the grade, the model and alternative translations, the translation choices a professional would weigh (literal renderings to avoid are flagged), a key-term check that ignores Arabic spelling variants, and a self-assessment. |
| **Vocabulary Builder** | About 7,000 words, roughly 1,000 in each of the seven fields: 30 written by the LISAN team (Arabic equivalents, definition, bilingual examples, IPA and a syllable guide, synonyms, antonyms and a translator's note) and 7,000 adapted from Wiktionary (see *Word bank* below). Every word has a Listen button (browser speech). Search in English or Arabic with the best matches first, filters, pages of 24, saved words, and flashcard review in both directions (English → Arabic, Arabic → English or mixed), each direction on its own Leitner spaced-repetition schedule. A word counts as mastered once it is mastered both ways. |
| **Translator** | Translates words, sentences, anecdotes and short stories (up to 4,000 characters) between English and Arabic, picking the direction from the script you type. Words and short phrases are looked up in the word bank, with cards you can save for review, and work without any AI set up. With Claude set up (see *Grading*), texts come back with other renderings and up to four translator's notes on the choices worth learning (idioms, register, cultural references, false friends). Each learner's AI translations are kept in a list they can reopen or clear; up to 30 an hour. |
| **Accounts** | Email and password sign-up and sign-in (Better Auth), password reset by email, protected routes, and a profile with name, daily goal, level and time zone. In production, sign-in, sign-up and password reset are rate limited per IP address, with counters in the database. |
| **PWA** | Web app manifest, icons (including maskable), a service worker with an offline page, and cached static assets. |

The key-term check is a guide, not a grade. A correct translation can use words that aren't on the list, so learners always compare their version with the suggestions.

## Grading

Every translation gets a score from 0 to 100 and a level: Needs work, Developing, Competent, Proficient or Professional. The score combines four criteria, each scored 1–5: meaning (40%), grammar and fluency (25%), terminology (20%), and register and style (15%). Meaning caps the score, so a fluent mistranslation stays at Needs work. The scale is in `src/lib/grade.ts`.

- **AI grading (optional).** With `ANTHROPIC_API_KEY` set, the Lab asks Claude (`claude-opus-5-5`, `src/lib/grade-ai.ts`) to grade each translation against the source, the brief and the reference translations. Claude returns the four scores, a short summary, what works, what to improve and a minimally revised version, in the learner's interface language. The automatic grade shows first; the AI grade replaces it when it arrives, usually within a few seconds. Each learner can request up to 30 AI grades an hour. **Learners' translations are sent to Anthropic's API**, so tell learners before you turn it on. Set `LISAN_AI="off"` to turn AI grading and the Translator's AI translation off without removing the key. For local development you can sign in with `ant auth login` instead of creating a key, and set `LISAN_AI="on"`.
- **Automatic estimate (always available).** Without a key, or when the API fails, `src/lib/grade-auto.ts` estimates the grade. It uses chrF character n-gram similarity to the nearest reference translation, the key-term check, whether the text is in the target language, its length relative to the reference, and literal renderings the exercise marks to avoid. It cannot recognise a good translation worded differently from the references, and the interface says so.

Grades are stored on each attempt (`grade`, `gradeSource`, `gradeDetail`).

## Local development

Requirements: Node.js 20.19 or later (developed on Node 24).

```bash
npm install                                 # also runs `prisma generate`
npx prisma dev --name lisan --detach        # local Postgres; prints a postgres:// URL
cp .env.example .env                        # then edit the values (see below)
npm run db:migrate                          # create the tables
npm run db:seed                             # load exercises and vocabulary
npm run dev                                 # http://localhost:3000
```

For the local `prisma dev` database:

- Set `DATABASE_URL` to the `postgres://…` URL that `npx prisma dev ls` shows.
- Set `DATABASE_POOL_MAX=1`, because that server accepts one connection at a time.
- Set `SHADOW_DATABASE_URL` to the same URL with the port number plus one (for example 51217 → 51218). The local server holds a single database, so `prisma migrate dev` needs its separate shadow port.
- The local server stops when the computer restarts. Run `npx prisma dev start lisan` to bring it back.

Without `RESEND_API_KEY`, password-reset emails are printed in the terminal running the app, so you can copy the link. Generate `BETTER_AUTH_SECRET` with `npx @better-auth/cli secret`, or use any random string of 32 or more characters.

Useful scripts: `npm run typecheck`, `npm run lint`, `npm run db:studio`, `npm run icons` (regenerates the icons from `src/app/icon.svg`).

## Tests

```bash
npm run test:unit                          # key-term checker, streak and date logic
npx playwright install chromium            # once; or set PLAYWRIGHT_CHANNEL=chrome or msedge
npm run test:e2e                           # builds the app and runs browser tests on port 3100
```

The browser tests use the database in `DATABASE_URL` and create a fresh account for each test, so point it at a development database, never production. They cover sign-up, sign-in, sign-out, password reset, the Translation Lab in both directions, vocabulary saving and review, the profile, and the mobile layout. The unit tests also check that every model translation passes its own key-term check, which catches content mistakes when you add exercises, and that every subject, level and direction has an exercise with an Arabic title and brief (`src/content/exercises.test.ts`).

## Connecting Supabase

1. Create a Supabase project. Under **Connect → ORMs → Prisma**, copy the connection strings.
2. In `.env` (and later in Vercel), set:
   - `DATABASE_URL`: the **transaction pooler** URL (port 6543) with `?pgbouncer=true`. The app uses it at runtime.
   - `DIRECT_URL`: the **session pooler** or direct URL (port 5432). Prisma migrations and the seed use it (see `prisma.config.ts`).

   Connections to Supabase always use SSL and verify the server against Supabase's root certificate (`src/lib/supabase-ca.ts`, from **Project Settings → Database → SSL Configuration**; it is public and valid until April 2031). Without it, node-postgres rejects Supabase's certificate as self-signed. For another provider with its own certificate authority, set `DATABASE_CA_CERT` to its PEM text.
3. Apply the schema and content:
   ```bash
   npm run db:deploy
   npm run db:seed
   ```
   The seed upserts by slug, so you can re-run it after editing content without affecting learners' progress.

## Deploying to Vercel

1. Push the repository and import it in Vercel. The framework preset is Next.js and needs no build settings. `postinstall` generates the Prisma client.
2. Add these environment variables: `DATABASE_URL`, `DIRECT_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` (your production URL, e.g. `https://lisan.vercel.app`), `RESEND_API_KEY` and `EMAIL_FROM` (a sender on a domain verified in Resend; without them, password-reset emails aren't sent), `ANTHROPIC_API_KEY` for AI grading (optional), and, optionally, `DATABASE_POOL_MAX` (for example `5`).
3. Run `npm run db:deploy` against the production database whenever you add a migration.

## Backups

Supabase's free plan keeps no backups, so make your own. Set `BACKUP_DATABASE_URL` in `.env` to the production session-pooler URL (the same value as `DIRECT_URL`; only the backup script reads it), then:

```bash
npm run db:backup                                           # writes backups/lisan-supabase-<UTC time>.json.gz
npm run db:restore -- backups/<file>                        # into DATABASE_URL (local), which must be empty
npm run db:restore -- backups/<file> --replace              # empties the target first
```

- **What's in a backup.** Every table in one consistent snapshot, except sign-in sessions, password-reset tokens and rate-limit counters, so after a restore everyone signs in again. It takes a few seconds and about 1 MB.
- **Keep it private.** It holds learners' names, emails and password hashes. `backups/` is git-ignored; don't put it in a shared folder. Keep a few recent files and delete older ones.
- **How often.** Weekly, and before any risky change such as a new migration.
- **Restore safety.** The restore needs the target to have exactly the backup's migrations, refuses a database that already has data unless you pass `--replace`, and refuses one that isn't on this computer unless you pass `--production`. It runs in one transaction and compares every row with the backup before committing. A restore into production looks like this (PowerShell):
  ```powershell
  $env:RESTORE_DATABASE_URL = "<the Supabase session-pooler URL>"
  npm run db:restore -- backups\<file> --replace --production
  Remove-Item Env:RESTORE_DATABASE_URL
  ```
  Try it on the local database first.

## Word bank

Besides the 30 words in `src/content/vocabulary.ts`, the bank holds 7,000 words adapted from [English Wiktionary](https://en.wiktionary.org/), 1,000 per field, in `prisma/data/wiktionary-words.json`. The seed loads them with the rest.

- **Licence.** Wiktionary content is shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The Vocabulary Builder credits it: each such word links to its Wiktionary entry, and the page carries a licence note. `prisma/data/wiktionary-words.json` stays under CC BY-SA 4.0; keep the credit if you reuse or change it. The rest of LISAN is not affected.
- **What each word has.** An Arabic equivalent and alternatives, an English definition, the part of speech, and where Wiktionary has them, IPA (about 80% of words), an English example (about 45%), synonyms and antonyms. There are no Arabic example sentences or syllable guides; the cards leave those out.
- **Fields and levels are approximate.** A word is sorted by the topics and categories Wiktionary gives the sense it is taught with, then by keywords in its definition. Its level comes from how many languages translate it, a rough proxy for how common it is. A lecturer should review the lists before relying on them for teaching.
- **Left out.** Vulgar, offensive, slang, obsolete and abbreviated senses, capitalised words and names. Arabic vowel marks are removed, so the words match the rest of the bank and plain-text search.

To rebuild the list, for example with a different number of words per field:

```bash
node scripts/wiktionary/fetch.mjs            # streams about 2.9 GB from kaikki.org (a Wiktionary extract) and keeps English entries with Arabic translations in .cache/ (about 90 MB, git-ignored)
npx tsx scripts/wiktionary/build.ts 1000     # picks the words: writes prisma/data/wiktionary-words.json
npm run db:seed                              # loads them; words no learner has saved and the new list leaves out are removed
```

## Project structure

```
prisma/
  schema.prisma          Auth tables + Exercise, Attempt, Word, UserWord, WordReview, Translation, Activity
  seed.ts                Loads src/content and prisma/data into the database
  data/                  wiktionary-words.json: the imported word bank (CC BY-SA 4.0)
scripts/wiktionary/      Fetches and builds the Wiktionary word bank
scripts/backup/          npm run db:backup and db:restore (+ unit tests)
src/
  app/
    page.tsx             Landing page
    (auth)/              Sign in, sign up, forgot and reset password (split-screen layout)
    (app)/               Signed-in area: dashboard, lab, vocabulary, profile
    actions/             Server Actions (each one re-checks the session)
    api/auth/[...all]/   Better Auth handler
    manifest.ts, icon.svg, apple-icon.png, favicon.ico, offline/
  components/            Navigation, cards, charts, bidirectional text, logo
  content/               Exercise and vocabulary content (edit here, then re-seed)
  lib/                   auth, email, prisma, session, data access, evaluation, grading, dates, labels (+ unit tests)
  proxy.ts               Early redirect for signed-out visitors (an optimistic cookie check)
public/sw.js             Service worker
tests/e2e/               Playwright browser tests
```

## Design system

- **Colour:** deep navy `#14243A` (ink and primary), teal `#159A91` (accent; `#0F7C74` for text and filled buttons, to meet AA contrast), warm cream `#F7F5EF` (canvas) and white (cards). Amber `#B8741F` is the second chart series. The palette has been checked for colour-vision deficiency.
- **Light and dark themes:** components use semantic tokens (`canvas`, `surface`, `ink`, `muted`, `line`, `accent`, `strong`, `panel`, `series-1/2`…) defined in `@theme` and redefined under `[data-theme="dark"]` in `src/app/globals.css`. Dark values are chosen for the dark canvas, and the chart pair was validated separately for it. An inline script in the root layout (`src/lib/theme.ts`) sets `data-theme` before the first paint, so there is no flash. Learners choose light, dark or system on their profile (stored in `localStorage`), or flip it from the header.
- **Type:** IBM Plex Sans Arabic for the interface (one family for both scripts), Newsreader for English headings and reading text, and Noto Naskh Arabic for Arabic headings and reading text. Arabic content marked `lang="ar"` inside a page switches to Naskh with a taller line height.
- **Tokens and components:** see `@theme` and `@layer components` in `src/app/globals.css` (`.card`, `.btn-*`, `.chip`, `.input`, `.eyebrow`).

## Two languages

- Every page lives under `/en` or `/ar` (`src/app/[lang]`). The root layout sets `<html lang dir>`, so the Arabic interface is fully right-to-left: logical spacing (`ms-`, `ps-`, `start-`), mirrored arrows (`rtl:-scale-x-100`) and a sidebar on the right.
- `src/proxy.ts` sends any path without a locale to the visitor's language: the last one they used (the `lisan-locale` cookie), otherwise their browser's `Accept-Language`.
- Interface text is in `src/i18n/dictionaries/en.ts` and `ar.ts` (same shape, checked by a unit test). Server Components call `getI18n()` (`src/i18n/server.ts`, which reads the locale with `next/root-params`); Client Components call `useI18n()`. Plurals use `Intl.PluralRules`, so Arabic gets its dual and its 3–10 and 11+ forms.
- Headings carry an accent in the other language, taken from the other dictionary.
- Exercises have Arabic titles, briefs and technique names (`src/content/exercises-ar.ts`, columns `titleAr`, `briefAr`, `techniqueAr`). Translation-choice notes are written in both languages (`note` and `noteAr` on each option in `src/content/exercises.ts` and `exercises-more.ts`); the Arabic interface shows the Arabic one. AI grades and translator's notes come back in the interface language. The 30 hand-written words have Arabic definitions too (`definitionAr` in `src/content/vocabulary.ts`); the 7,000 Wiktionary definitions are still English only, and the Arabic interface shows them in English.
- The password-reset email goes out in the language the learner was using.
- Text that sets its own direction (an English line in the Arabic interface, or the reverse) carries `lang` and `dir`, through `BidiText` or directly.

## Notes

- The app follows Next.js 16 Cache Components: session reads stream in behind `<Suspense>`, and the shell of each page is prerendered.
- Streaks and the daily goal reset at local midnight in the time zone on the learner's profile. Sign-up records the browser's time zone, and it defaults to `Africa/Cairo`.
