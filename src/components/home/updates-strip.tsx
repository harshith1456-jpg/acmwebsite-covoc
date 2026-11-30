import Link from "next/link";

import { Icon } from "@/components/home/icon";
import { HERO_UPDATES } from "@/constants/home";
import { cn } from "@/lib/utils";

/**
 * The chapter's news, opening the About section, so the first screen can stay
 * the film and the words: a small "Updates" label, then every update side by
 * side as a plain row (status over title, an arrow), split by hairlines.
 * No box, no buttons.
 *
 * Edit the updates in src/constants/home.ts (HERO_UPDATES).
 */
export function UpdatesStrip({ className }: { className?: string }) {
  return (
    <section aria-labelledby="updates-title" className={cn("grid gap-4 lg:grid-cols-[180px_1fr] lg:gap-10", className)}>
      <h2
        id="updates-title"
        className="flex items-center gap-2 pt-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-ink/50 lg:pt-5 lg:text-[13px]"
      >
        <span aria-hidden className="relative flex size-1.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#1478c8] opacity-60 motion-reduce:animate-none" />
          <span className="relative size-1.5 rounded-full bg-[#1478c8]" />
        </span>
        Updates
      </h2>

      <ul className="grid border-y border-ink/15 md:grid-cols-3">
        {HERO_UPDATES.map((update) => (
          <li
            key={update.id}
            className="border-b border-ink/15 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 md:[&:not(:first-child)]:pl-6"
          >
            <Link href={update.cta.href} className="group flex items-center justify-between gap-4 py-4 md:pr-6 lg:py-5">
              <span className="min-w-0">
                <span className="block text-[13px] text-ink/50 lg:text-[14px]">{update.tag}</span>
                <span className="mt-0.5 block text-[17px] font-medium leading-snug text-ink transition-colors group-hover:text-[#1478c8] lg:text-[19px]">
                  {update.title}
                </span>
              </span>
              <Icon
                name="arrowUpRight"
                className="size-4 shrink-0 text-ink/35 transition-[color,transform] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1478c8]"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
