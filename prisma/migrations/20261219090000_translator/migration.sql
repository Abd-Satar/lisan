-- CreateTable
CREATE TABLE "translation" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "direction" "Direction" NOT NULL,
    "sourceText" TEXT NOT NULL,
    "translation" TEXT NOT NULL,
    "alternatives" TEXT[],
    "notes" JSONB NOT NULL,
    "notesLocale" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "translation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "translation_userId_createdAt_idx" ON "translation"("userId", "createdAt");

-- AddForeignKey
ALTER TABLE "translation" ADD CONSTRAINT "translation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

