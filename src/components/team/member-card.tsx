import Image from "next/image";

import type { TeamMember } from "@/constants/team";
import { cn } from "@/lib/utils";

const initials = (name: string) =>
  name
    .replace(/\b(?:Mr|Ms|Mrs|Dr)\.\s*/g, "")
    .replace(/\b[A-Z]\.\s*/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

/** How wide a card is in a row: two on phones, three on tablets and laptops, six on wide screens. */
export const CARD_WIDTH =
  "basis-[calc((100%_-_1.25rem)/2)] md:basis-[calc((100%_-_4rem)/3)] xl:basis-[calc((100%_-_10rem)/6)]";

/** A portrait standing on a blue arch: transparent cutouts rise above it, framed photos clip inside it. */
export function ArchPortrait({
  member,
  sizes,
  className,
}: {
  member: Pick<TeamMember, "name" | "photo" | "photoMode">;
  sizes: string;
  className?: string;
}) {
  const isFramed = member.photoMode === "framed";

  return (
    <div className={cn("relative aspect-[4/5]", className)}>
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-[78%] rounded-t-full bg-electric" />
      {member.photo ? (
        isFramed ? (
          <div className="absolute inset-x-0 bottom-0 h-[78%] overflow-hidden rounded-t-full bg-mist ring-1 ring-inset ring-ink/10">
            <Image src={member.photo} alt={member.name} fill sizes={sizes} className="object-cover object-top" />
          </div>
        ) : (
          <Image src={member.photo} alt={member.name} fill sizes={sizes} className="object-contain object-bottom" />
        )
      ) : (
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 flex h-[78%] items-center justify-center font-display font-semibold text-[clamp(40px,5vw,64px)] tracking-[-0.02em] text-white/85"
        >
          {initials(member.name)}
        </span>
      )}
    </div>
  );
}

/** One person: the portrait, then their name and role, as in a speakers grid. */
export function MemberCard({ member }: { member: TeamMember }) {
  return (
    <li data-enter="rise" className={cn("group flex flex-col", CARD_WIDTH)}>
      <ArchPortrait member={member} sizes="(min-width: 1280px) 220px, (min-width: 768px) 30vw, 45vw" />
      <h3 className="mt-4 font-display text-[19px] leading-[1.2] tracking-[-0.01em] text-ink xl:text-[20px]">
        {member.name}
      </h3>
      <p className="mt-1 text-[15px] text-ink/74">{member.role}</p>
      {member.linkedin ? (
        <a
          href={member.linkedin}
          target="_blank"
          rel="noreferrer"
          className="mt-2 w-fit text-[14px] text-ink/80 underline decoration-ink/24 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
        >
          LinkedIn<span className="sr-only"> profile of {member.name} (opens in a new tab)</span>
        </a>
      ) : null}
    </li>
  );
}

/** Development only: an empty card the size of a real one, so the layout can be judged. */
export function MemberPlaceholder() {
  return (
    <li className={cn("flex flex-col", CARD_WIDTH)}>
      <div className="relative aspect-[4/5]">
        <span className="absolute inset-x-0 bottom-0 flex h-[78%] items-center justify-center rounded-t-full border border-dashed border-ink/20 text-[13px] text-ink/55">
          Photo
        </span>
      </div>
      <p className="mt-4 font-display font-semibold text-[20px] text-ink/55 lg:text-[22px]">Name</p>
      <p className="mt-1 text-[15px] text-ink/55">Role</p>
    </li>
  );
}
