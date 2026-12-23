"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { isValidTimezone } from "@/lib/dates";

const profileSchema = z.object({
  name: z.string().trim().min(1, "name").max(80, "name"),
  dailyGoal: z.coerce.number().int().min(1).max(20),
  level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  timezone: z.string().refine(isValidTimezone, "timezone"),
});

/** Error codes; the form shows them in the reader's language. */
export type ProfileError = "name" | "timezone" | "invalid";
export type ProfileState = { ok?: boolean; error?: ProfileError };

export async function updateProfile(_prev: ProfileState, formData: FormData): Promise<ProfileState> {
  const user = await requireUser();
  const parsed = profileSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const code = parsed.error.issues[0].message;
    return { error: code === "name" || code === "timezone" ? code : "invalid" };
  }

  await prisma.user.update({ where: { id: user.id }, data: parsed.data });
  revalidatePath("/", "layout");
  return { ok: true };
}
