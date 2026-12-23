-- CreateEnum
CREATE TYPE "WordSource" AS ENUM ('LISAN', 'WIKTIONARY');

-- AlterTable
ALTER TABLE "word" ADD COLUMN     "source" "WordSource" NOT NULL DEFAULT 'LISAN',
ALTER COLUMN "exampleEn" DROP NOT NULL,
ALTER COLUMN "exampleAr" DROP NOT NULL,
ALTER COLUMN "ipa" DROP NOT NULL,
ALTER COLUMN "pronunciation" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "word_subject_source_idx" ON "word"("subject", "source");

