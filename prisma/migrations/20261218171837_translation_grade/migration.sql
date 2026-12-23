-- CreateEnum
CREATE TYPE "GradeSource" AS ENUM ('AUTO', 'AI');

-- AlterTable
ALTER TABLE "attempt" ADD COLUMN     "grade" INTEGER,
ADD COLUMN     "gradeDetail" JSONB,
ADD COLUMN     "gradeSource" "GradeSource";
