"use client";

import Link from "next/link";
import { useState } from "react";

import { Icon } from "@/components/home/icon";
import { HERO_UPDATES } from "@/constants/home";
import { cn } from "@/lib/utils";

/** How long each update stays before the next one comes in (the ring's fill). */
const EVERY = "5s";

/**
 * Chapter news on the first screen, above the line about us, in the same
 * quiet style as the rest: a small "Updates" label with a counter ("02 / 03")
 * and a ring that fills while each update is up, then one update as a plain
 * row (status · title, an arrow) over a hairline.
 *
 * The ring is the timer: when its fill ends, the next update comes in. It
 * pauses while hovered or focused, and with reduced motion it doesn't run,
 * so the first update stays. Clicking the counter skips to the next one.
 *
 * Edit the updates in src/constants/home.ts (HERO_UPDATES).
 */
export function HeroUpdateLine({ className }: { className?: string }) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const count = HERO_UPDATES.length;

  const next = () => setActive((i) => (i + 1) % count);

  return (
    <div
      className={cn("border-b border-ink/15 pb-3", className)}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-ink/50 lg:text-[13px]">
          <span aria-hidden className="relative flex size-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#1478c8] opacity-60 motion-reduce:animate-none" />
            <span className="relative size-1.5 rounded-full bg-[#1478c8]" />
          </span>
          Updates
        </p>
        {count > 1 && (
          <button
            type="button"
            onClick={next}
            aria-label={`Update ${active + 1} of ${count}. Show the next one`}
            className="group/count flex items-center gap-2 text-[12px] tabular-nums lg:text-[13px]"
          >
            <svg aria-hidden viewBox="0 0 16 16" className="size-4 -rotate-90">
              <circle cx="8" cy="8" r="6" fill="none" className="stroke-ink/15" strokeWidth="2" />
              {/* Keyed by the update, so it starts empty for each one */}
              <circle
                key={active}
                cx="8"
                cy="8"
                r="6"
                fill="none"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset="0"
                strokeLinecap="round"
                strokeWidth="2"
                className="stroke-[#1478c8] motion-safe:animate-[hero-ring_linear_forwards]"
                style={{ animationDuration: EVERY, animationPlayState: held ? "paused" : "running" }}
                onAnimationEnd={next}
              />
            </svg>
            <span className="font-semibold text-ink">{String(active + 1).padStart(2, "0")}</span>
            <span className="text-ink/45 transition-colors group-hover/count:text-ink">
              / {String(count).padStart(2, "0")}
            </span>
          </button>
        )}
      </div>

      {/* All the updates share one cell, so the row never changes height;
          the current one shows, the rest wait just below. */}
      <div className="mt-2 grid overflow-hidden">
        {HERO_UPDATES.map((update, i) => {
          const shown = i === active;
          return (
            <Link
              key={update.id}
              href={update.cta.href}
              aria-hidden={!shown}
              tabIndex={shown ? undefined : -1}
              className={cn(
                "group flex min-w-0 items-center justify-between gap-4 transition-[opacity,transform] duration-500 ease-out [grid-area:1/1]",
                shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
              )}
            >
              <span className="min-w-0 truncate text-[17px] lg:text-[19px]">
                <span className="text-ink/50">{update.tag}</span>
                <span aria-hidden className="text-ink/30">
                  {" · "}
                </span>
                <span className="font-medium text-ink transition-colors group-hover:text-[#1478c8]">{update.title}</span>
              </span>
              <Icon
                name="arrowUpRight"
                className="size-6 shrink-0 text-[#1478c8] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 lg:size-7"
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
