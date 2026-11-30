import Link from "next/link";

import { Icon } from "@/components/home/icon";
import { HERO_UPDATES } from "@/constants/home";
import { cn } from "@/lib/utils";

/**
 * The chapter's news, beside the film on laptops and up, kept quiet so the
 * film stays the main thing: a small label, then every update as one plain
 * row (status over title, an arrow), split by hairlines and spread down the
 * film's height. No box, no buttons.
 *
 * Edit the updates in src/constants/home.ts (HERO_UPDATES).
 */
export function HeroUpdatesPanel({ className }: { className?: string }) {
  return (
    <aside aria-labelledby="hero-updates-title" data-hero-ui className={cn("flex min-h-0 flex-col", className)}>
      <h2
        id="hero-updates-title"
        className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-ink/45 lg:text-[13px]"
      >
        <span aria-hidden className="size-1.5 rounded-full bg-[#1478c8]" />
        Updates
      </h2>

      <ul className="mt-3 flex min-h-0 flex-1 flex-col border-t border-ink/15">
        {HERO_UPDATES.map((update) => (
          <li key={update.id} className="flex flex-1 border-b border-ink/15">
            <Link href={update.cta.href} className="group flex w-full items-center justify-between gap-4 py-3">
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
    </aside>
  );
}
