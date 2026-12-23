"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

export type WeekDay = { key: string; label: string; exercises: number; reviews: number; isToday: boolean };

// Each series keeps its colour in both themes; the values are validated per theme in globals.css.
const SERIES_STYLE = [
  { key: "exercises", color: "var(--color-series-1)" },
  { key: "reviews", color: "var(--color-series-2)" },
] as const;

const PLOT_HEIGHT = 132;

function niceMax(value: number) {
  if (value <= 4) return 4;
  const step = value <= 10 ? 2 : value <= 25 ? 5 : 10;
  return Math.ceil(value / step) * step;
}

/** Stacked weekly activity columns with a hover/focus tooltip and a table view for screen readers. */
export function WeeklyChart({ days }: { days: WeekDay[] }) {
  const { t } = useI18n();
  const SERIES = SERIES_STYLE.map((s) => ({ ...s, label: s.key === "exercises" ? t.chart.exercises : t.chart.reviews }));
  const dayName = (d: WeekDay) => (d.isToday ? t.chart.today : d.label);
  const [active, setActive] = useState<string | null>(null);
  const max = niceMax(Math.max(...days.map((d) => d.exercises + d.reviews), 0));
  const ticks = [max, max / 2, 0];
  const empty = days.every((d) => d.exercises + d.reviews === 0);

  return (
    <figure>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted" aria-hidden>
        {SERIES.map((s) => (
          <li key={s.key} className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-[3px]" style={{ background: s.color }} />
            {s.label}
          </li>
        ))}
      </ul>

      <div className="relative mt-4 flex gap-3" aria-hidden>
        {/* y-axis */}
        <div className="flex flex-col justify-between text-end text-[0.68rem] text-subtle" style={{ height: PLOT_HEIGHT }}>
          {ticks.map((tick) => (
            <span key={tick} className="-translate-y-1/2 leading-none first:translate-y-0 last:translate-y-0">
              {tick}
            </span>
          ))}
        </div>

        <div className="relative flex-1">
          {/* hairline grid */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-col justify-between" style={{ height: PLOT_HEIGHT }}>
            {ticks.map((tick) => (
              <div key={tick} className="h-px bg-sunken" />
            ))}
          </div>

          <div className="relative grid grid-cols-7">
            {days.map((d) => {
              const segments = [
                { ...SERIES[0], value: d.exercises },
                { ...SERIES[1], value: d.reviews },
              ].filter((s) => s.value > 0);
              const isActive = active === d.key;
              return (
                <div
                  key={d.key}
                  onMouseEnter={() => setActive(d.key)}
                  onMouseLeave={() => setActive(null)}
                  onClick={() => setActive(isActive ? null : d.key)}
                  className="relative flex cursor-default flex-col items-center"
                >
                  <div
                    className={cn("flex w-full flex-col-reverse items-center rounded-lg transition-colors", isActive && "bg-canvas")}
                    style={{ height: PLOT_HEIGHT }}
                  >
                    {segments.map((s, i) => (
                      <div
                        key={s.key}
                        className={cn("w-full max-w-6", i === segments.length - 1 && "rounded-t-[4px]", i > 0 && "mb-[2px]")}
                        style={{ height: Math.max((s.value / max) * PLOT_HEIGHT - (i > 0 ? 2 : 0), 2), background: s.color }}
                      />
                    ))}
                  </div>
                  <span className={cn("mt-2 text-[0.7rem]", d.isToday ? "font-semibold text-ink" : "text-subtle")}>
                    {dayName(d)}
                  </span>

                  {isActive && (
                    <div className="absolute bottom-full left-1/2 z-10 mb-1 w-max -translate-x-1/2 animate-fade rounded-lg bg-panel px-3 py-2 text-xs text-cream-100 shadow-lg">
                      <p className="font-semibold">{dayName(d)}</p>
                      {SERIES.map((s) => (
                        <p key={s.key} className="mt-1 flex items-center gap-1.5">
                          <span className="size-2 rounded-[2px]" style={{ background: s.color }} />
                          {s.label}: <span className="font-semibold">{d[s.key]}</span>
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {empty && <p className="mt-3 text-sm text-muted">{t.chart.empty}</p>}

      <table className="sr-only">
        <caption>{t.chart.caption}</caption>
        <thead>
          <tr>
            <th scope="col">{t.chart.day}</th>
            <th scope="col">{t.chart.exercises}</th>
            <th scope="col">{t.chart.reviews}</th>
          </tr>
        </thead>
        <tbody>
          {days.map((d) => (
            <tr key={d.key}>
              <th scope="row">{dayName(d)}</th>
              <td>{d.exercises}</td>
              <td>{d.reviews}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
