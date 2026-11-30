"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Icon } from "@/components/home/icon";
import { HERO_UPDATES } from "@/constants/home";
import { prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** How long each update stays before the next one comes in. */
const EVERY_MS = 5000;

/**
 * Chapter news on the first screen, as a small date card: an ACM-blue tile
 * (the date when the update has one, otherwise its icon), the status, the
 * title and where it goes, with dots to step between updates.
 *
 * Takes turns through HERO_UPDATES; holds while hovered or focused, and
 * stays put with reduced motion. Edit the updates in src/constants/home.ts;
 * give one a `when: { day, month }` to show its date on the tile.
 */
export function HeroUpdateCard({ className }: { className?: string }) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const count = HERO_UPDATES.length;

  // Restarts on every change, so a click on a dot gets a full turn too.
  useEffect(() => {
    if (held || count < 2 || prefersReducedMotion()) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % count), EVERY_MS);
    return () => window.clearTimeout(id);
  }, [held, count, active]);

  return (
    <div
      className={cn(
        "relative w-full max-w-[380px] rounded-[16px] border border-ink/10 bg-white p-3 pr-4 shadow-[0_10px_30px_-18px_rgb(12_42_71/0.45)]",
        className,
      )}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      {/* All the updates share one cell, so the card never changes size
          between them; the current one shows, the rest wait just below. */}
      <div className="grid">
        {HERO_UPDATES.map((update, i) => {
          const shown = i === active;
          return (
            <Link
              key={update.id}
              href={update.cta.href}
              aria-hidden={!shown}
              tabIndex={shown ? undefined : -1}
              className={cn(
                "group flex min-w-0 items-center gap-3.5 transition-[opacity,transform] duration-500 ease-out [grid-area:1/1]",
                shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
              )}
            >
              {/* The tile: the date if there is one, otherwise the icon */}
              <span className="flex size-[52px] shrink-0 flex-col items-center justify-center rounded-[12px] bg-[#1478c8] text-white">
                {update.when ? (
                  <>
                    <span className="text-[11px] font-semibold uppercase leading-none tracking-[0.06em]">
                      {update.when.month}
                    </span>
                    <span className="mt-1 font-display text-[20px] font-semibold leading-none">{update.when.day}</span>
                  </>
                ) : (
                  <Icon name={update.icon} className="size-6" />
                )}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-[12px] font-medium uppercase tracking-[0.06em] text-ink/50">
                  {update.tag}
                </span>
                <span className="mt-0.5 block truncate text-[17px] font-semibold leading-tight text-ink lg:text-[18px]">
                  {update.title}
                </span>
                <span className="mt-1 inline-flex items-center gap-1 text-[13px] font-medium text-[#1478c8] lg:text-[14px]">
                  {update.cta.label}
                  <Icon name="arrowRight" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </span>
            </Link>
          );
        })}
      </div>

      {/* Which update this is, and a way to jump to the others */}
      {count > 1 && (
        <div className="absolute right-3.5 top-3.5 flex gap-1.5">
          {HERO_UPDATES.map((update, i) => (
            <button
              key={update.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show update ${i + 1} of ${count}: ${update.title}`}
              aria-current={i === active}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === active ? "w-4 bg-[#1478c8]" : "w-1.5 bg-ink/20 hover:bg-ink/40",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
