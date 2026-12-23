import { cn } from "@/lib/cn";

/** The LISAN mark: a calligraphic lam (ل) with a teal nuqta. */
export function LogoMark({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true" className={cn("size-9 shrink-0", className)}>
      <rect width="512" height="512" rx="116" fill={inverted ? "#F7F5EF" : "var(--color-logo-tile)"} />
      <path
        d="M316 108L356 82V306C356 404 290 438 204 438C120 438 70 390 62 318C61 306 77 302 81 313C98 356 140 378 204 378C270 378 316 352 316 306Z"
        fill={inverted ? "#14243A" : "#F7F5EF"}
      />
      <path d="M428 366L454 392L428 418L402 392Z" fill="#159A91" />
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {/* On dark backgrounds the tile inverts, so it doesn't disappear into the navy. */}
      <LogoMark inverted={tone === "light"} />
      <span className="flex items-baseline gap-2 leading-none">
        <span
          className={cn(
            "keep-tracking font-display text-[1.35rem] font-semibold tracking-[0.08em]",
            tone === "dark" ? "text-ink" : "text-cream-100",
          )}
        >
          LISAN
        </span>
        <span lang="ar" dir="rtl" className={cn("text-lg leading-none", tone === "dark" ? "text-accent" : "text-teal-200")}>
          لسان
        </span>
      </span>
    </span>
  );
}
