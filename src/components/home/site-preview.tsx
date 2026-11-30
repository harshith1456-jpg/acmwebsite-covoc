import Image from "next/image";

import type { FlagshipEvent } from "@/constants/home";

/**
 * One event's site in the flagship window: a still screenshot, which opens the
 * real site in a new tab when clicked. Nothing scrolls inside it.
 */
export function SitePreview({ event }: { event: FlagshipEvent }) {
  if (!event.screenshot) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#eef3f8] text-center">
        <p className="font-display font-semibold text-[clamp(44px,7vw,110px)] leading-none tracking-[-0.015em] text-ink/90">
          {event.name}
        </p>
        <p className="text-[15px] text-ink/62">Site coming soon</p>
      </div>
    );
  }

  const shot = (
    <Image
      src={event.screenshot.src}
      alt={`The ${event.name} website`}
      fill
      sizes="(min-width: 1024px) 60vw, 100vw"
      className="object-cover object-top"
    />
  );

  return event.url ? (
    <a href={event.url} target="_blank" rel="noreferrer" className="absolute inset-0 block bg-[#eef3f8]">
      {shot}
      <span className="sr-only">Open the {event.name} site (opens in a new tab)</span>
    </a>
  ) : (
    <div className="absolute inset-0 bg-[#eef3f8]">{shot}</div>
  );
}
