"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { MASTERED_BOX, nextReview } from "@/lib/leitner";

const wordId = z.string().min(1);
const direction = z.enum(["EN_AR", "AR_EN"]);

export async function saveWord(id: string) {
  const user = await requireUser();
  const parsedId = wordId.parse(id);
  const word = await prisma.word.findUnique({ where: { id: parsedId }, select: { english: true } });
  if (!word) return { ok: false as const };

  const existing = await prisma.userWord.findUnique({ where: { userId_wordId: { userId: user.id, wordId: parsedId } } });
  if (!existing) {
    await prisma.$transaction([
      // A saved word is reviewed in both directions, each on its own schedule.
      prisma.userWord.create({
        data: {
          userId: user.id,
          wordId: parsedId,
          reviews: { create: [{ direction: "EN_AR" }, { direction: "AR_EN" }] },
        },
      }),
      prisma.activity.create({
        data: { userId: user.id, type: "WORD_SAVED", label: word.english, href: "/vocabulary?mine=1" },
      }),
    ]);
  }
  return { ok: true as const };
}

export async function removeWord(id: string) {
  const user = await requireUser();
  // Its progress in both directions goes with it (cascade).
  await prisma.userWord.deleteMany({ where: { userId: user.id, wordId: wordId.parse(id) } });
  return { ok: true as const };
}

/** Records a flashcard answer in one direction and schedules that direction's next review. */
export async function reviewWord(input: { wordId: string; direction: "EN_AR" | "AR_EN"; knew: boolean }) {
  const user = await requireUser();
  const parsed = z.object({ wordId, direction, knew: z.boolean() }).safeParse(input);
  if (!parsed.success) return { ok: false as const };
  const { wordId: id, direction: dir, knew } = parsed.data;

  const saved = await prisma.userWord.findUnique({
    where: { userId_wordId: { userId: user.id, wordId: id } },
    select: { word: { select: { english: true } }, reviews: { select: { direction: true, box: true } } },
  });
  const current = saved?.reviews.find((r) => r.direction === dir);
  if (!saved || !current) return { ok: false as const };

  const now = new Date();
  const { box, dueAt } = nextReview(current.box, knew, now);
  const other = saved.reviews.find((r) => r.direction !== dir);
  const wordMastered = box >= MASTERED_BOX && (other?.box ?? 0) >= MASTERED_BOX;

  await prisma.$transaction([
    prisma.wordReview.update({
      where: { userId_wordId_direction: { userId: user.id, wordId: id, direction: dir } },
      data: { box, dueAt, reviewCount: { increment: 1 }, lastReviewedAt: now },
    }),
    prisma.userWord.update({
      where: { userId_wordId: { userId: user.id, wordId: id } },
      data: { status: wordMastered ? "MASTERED" : "LEARNING" },
    }),
    prisma.activity.create({
      data: { userId: user.id, type: "WORD_REVIEWED", label: saved.word.english, href: "/vocabulary/review" },
    }),
  ]);
  return { ok: true as const, box, mastered: box >= MASTERED_BOX, wordMastered };
}
