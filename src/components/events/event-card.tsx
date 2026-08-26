"use client";

import type { EventItem } from "@/components/events/events-data";
import { cn } from "@/lib/utils";

interface EventCardProps {
  event: EventItem;
  className?: string;
}

export function EventCard({ event, className }: EventCardProps) {
  return (
    <article
      className={cn(
        "group relative w-full overflow-hidden rounded-[20px] bg-white p-6 sm:p-8",
        "shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all duration-300 ease-out",
        "hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(6,168,255,0.22)]",
        "border border-white/40",
        className
      )}
    >
      <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold leading-tight tracking-[-0.015em] text-[#0284c7] sm:text-[24px]">
        {event.title}
      </h3>
      <p className="mt-3 text-[15px] leading-[1.6] text-[#1e293b] sm:text-[16px]">
        {event.description}
      </p>
    </article>
  );
}
