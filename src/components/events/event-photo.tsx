import Image from "next/image";

import type { EventItem } from "@/components/events/events-data";
import { cn } from "@/lib/utils";

/** A photo from the event in a 4:5 frame. */
export function EventPhoto({ event, className, sizes }: { event: EventItem; className?: string; sizes?: string }) {
  return (
    <div className={cn("relative aspect-[4/5] overflow-hidden bg-mist", className)}>
      <Image src={event.photo.src} alt={event.photo.alt} fill sizes={sizes ?? "340px"} className="object-cover" />
    </div>
  );
}
