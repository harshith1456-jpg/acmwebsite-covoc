import type { EventItem } from "@/components/events/events-data";
import { formatDate } from "@/components/events/events-data";
import { GLASS } from "@/lib/glass";
import { cn } from "@/lib/utils";

interface EventCardProps {
  event: EventItem;
  /** Keeps heading ids unique when the same event appears in two layouts. */
  layout?: "wide" | "stacked";
  className?: string;
}

/** One event on the timeline: when, what, and how many came. */
export function EventCard({ event, layout = "wide", className }: EventCardProps) {
  const headingId = `event-${layout}-${event.id}`;
  return (
    <article
      data-event-card
      aria-labelledby={headingId}
      className={cn(
        GLASS,
        "p-6 lg:p-8",
        className,
      )}
    >
      <p className="border-b border-ink/10 pb-4 text-[14px] text-ink/80">
        {formatDate(event.date)}
      </p>
      <h2
        id={headingId}
        className="mt-5 font-display text-[clamp(26px,2.3vw,34px)] leading-[1.08] tracking-[-0.015em] text-ink"
      >
        {event.title}
      </h2>
      <p className="mt-3 text-[16px] leading-[1.6] text-ink/80">{event.description}</p>
      <p className="mt-6 inline-flex rounded-full border border-ink/12 px-3.5 py-1.5 text-[13.5px] text-ink/86">
        {event.badge.toLowerCase()}
      </p>
    </article>
  );
}
