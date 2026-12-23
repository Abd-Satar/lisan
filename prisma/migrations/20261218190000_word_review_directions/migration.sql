-- Flashcard progress moves from user_word to word_review, one row per direction.

-- CreateTable
CREATE TABLE "word_review" (
    "userId" TEXT NOT NULL,
    "wordId" TEXT NOT NULL,
    "direction" "Direction" NOT NULL,
    "box" INTEGER NOT NULL DEFAULT 0,
    "dueAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewCount" INTEGER NOT NULL DEFAULT 0,
    "lastReviewedAt" TIMESTAMP(3),

    CONSTRAINT "word_review_pkey" PRIMARY KEY ("userId","wordId","direction")
);

-- CreateIndex
CREATE INDEX "word_review_userId_direction_dueAt_idx" ON "word_review"("userId", "direction", "dueAt");

-- AddForeignKey
ALTER TABLE "word_review" ADD CONSTRAINT "word_review_userId_wordId_fkey" FOREIGN KEY ("userId", "wordId") REFERENCES "user_word"("userId", "wordId") ON DELETE CASCADE ON UPDATE CASCADE;

-- Every review so far showed the English word first, so existing progress becomes English → Arabic progress.
INSERT INTO "word_review" ("userId", "wordId", "direction", "box", "dueAt", "reviewCount", "lastReviewedAt")
SELECT "userId", "wordId", 'EN_AR'::"Direction", "box", "dueAt", "reviewCount", "lastReviewedAt"
FROM "user_word";

-- Arabic → English starts fresh, due at once.
INSERT INTO "word_review" ("userId", "wordId", "direction", "box", "dueAt", "reviewCount", "lastReviewedAt")
SELECT "userId", "wordId", 'AR_EN'::"Direction", 0, CURRENT_TIMESTAMP, 0, NULL
FROM "user_word";

-- Mastered now means mastered in both directions, and no word has been reviewed Arabic → English yet.
UPDATE "user_word" SET "status" = 'LEARNING' WHERE "status" = 'MASTERED';

-- DropIndex
DROP INDEX "user_word_userId_dueAt_idx";

-- AlterTable
ALTER TABLE "user_word" DROP COLUMN "box",
DROP COLUMN "dueAt",
DROP COLUMN "lastReviewedAt",
DROP COLUMN "reviewCount";
