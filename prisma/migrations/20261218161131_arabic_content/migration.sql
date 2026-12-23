-- AlterTable
ALTER TABLE "exercise" ADD COLUMN     "briefAr" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "techniqueAr" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "titleAr" TEXT NOT NULL DEFAULT '';

-- Activity labels now hold only the subject (an exercise title or a word); the interface adds
-- the verb in the reader's language. Strip the English verbs from rows written before this change.
UPDATE "activity"
SET "label" = substring("label" from '^(?:Translated|Saved|Reviewed) “(.*)”$')
WHERE "label" ~ '^(Translated|Saved|Reviewed) “.*”$';
