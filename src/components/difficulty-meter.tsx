import type { Difficulty } from "@/generated/prisma/enums";
import { cn } from "@/lib/cn";

const LEVEL_DOTS: Record<Difficulty, number> = { BEGINNER: 1, INTERMEDIATE: 2, ADVANCED: 3 };

/** Three bars for the level, with its name beside them, so colour is never the only cue. */
export function DifficultyMeter({ difficulty, label, className }: { difficulty: Difficulty; label: string; className?: string }) {
  const level = LEVEL_DOTS[difficulty];
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span className="flex gap-0.5" aria-hidden>
        {[1, 2, 3].map((n) => (
          <span key={n} className={cn("h-2.5 w-1 rounded-full", n <= level ? "bg-teal-600" : "bg-faint")} />
        ))}
      </span>
      {label}
    </span>
  );
}
