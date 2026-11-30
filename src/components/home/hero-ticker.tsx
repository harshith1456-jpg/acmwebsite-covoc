"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Icon } from "@/components/home/icon";
import { HERO_UPDATES } from "@/constants/home";
import { prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** How long each update stays before the next one slides up. */
const EVERY_MS = 5000;

/**
 * Chapter news on the first screen, in a small pill: a fixed blue "Updates"
 * badge (with a live dot), then the status ("Coming soon") and the title
 * ("Webathon 6.0"), linking to where it goes.
 * Takes turns through HERO_UPDATES; holds while hovered or focused, and stays
 * on the first one with reduced motion.
 */
export function HeroTicker({ className }: { className?: string }) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || HERO_UPDATES.length < 2 || prefersReducedMotion()) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % HERO_UPDATES.length), EVERY_MS);
    return () => window.clearInterval(id);
  }, [held]);

  return (
    <div
      className={cn(
        "inline-flex max-w-full items-center gap-3 rounded-full border border-ink/10 bg-white/80 py-1.5 pl-1.5 pr-4 text-[14px] shadow-[0_6px_20px_-12px_rgb(12_42_71/0.35)] backdrop-blur-sm lg:text-[15px]",
        className,
      )}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      {/* What this is, always there while the news changes beside it */}
      <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1478c8] py-1 pl-2.5 pr-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-white lg:text-[13px]">
        <span aria-hidden className="relative flex size-1.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-white opacity-75 motion-reduce:animate-none" />
          <span className="relative size-1.5 rounded-full bg-white" />
        </span>
        Updates
      </span>

      {/* All the updates share one cell, so the pill never changes size
          between them; the current one shows, the rest wait just below. */}
      <span className="grid min-w-0 overflow-hidden">
        {HERO_UPDATES.map((update, i) => {
          const shown = i === active;
          return (
            <Link
              key={update.id}
              href={update.cta.href}
              aria-hidden={!shown}
              tabIndex={shown ? undefined : -1}
              className={cn(
                "group inline-flex min-w-0 items-center gap-2 whitespace-nowrap transition-[opacity,transform] duration-500 ease-out [grid-area:1/1]",
                shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
              )}
            >
              <span className="text-ink/55">{update.tag}</span>
              <span aria-hidden className="text-ink/30">
                ·
              </span>
              <span className="truncate font-semibold text-ink underline decoration-ink/0 underline-offset-4 transition-colors group-hover:decoration-ink">
                {update.title}
              </span>
              <Icon
                name="arrowUpRight"
                className="size-4 shrink-0 text-[#1478c8] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          );
        })}
      </span>
    </div>
  );
}
