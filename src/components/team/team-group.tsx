import { MemberCard, MemberPlaceholder } from "@/components/team/member-card";
import type { TeamMember } from "@/constants/team";
import { cn } from "@/lib/utils";

/**
 * One group of the team under its own heading, like a speakers grid: up to
 * six to a row on wide screens, with a short last row centred.
 */
export function TeamGroup({
  id,
  title,
  size,
  members,
  className,
}: {
  id: string;
  title: string;
  size: number;
  members: readonly TeamMember[];
  className?: string;
}) {
  const placeholders = members.length === 0 && process.env.NODE_ENV === "development";
  if (members.length === 0 && !placeholders) return null;
  const count = placeholders ? size : members.length;

  return (
    <section aria-labelledby={`${id}-title`} className={cn("mx-auto max-w-[var(--site-w,1440px)] px-5 md:px-10 lg:px-[60px]", className)}>
      <GroupHeading id={id} title={title} count={count} />
      <ul className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-10 md:gap-x-8 lg:mt-10">
        {placeholders
          ? Array.from({ length: size }, (_, i) => <MemberPlaceholder key={i} />)
          : members.map((member) => <MemberCard key={member.name} member={member} />)}
      </ul>
    </section>
  );
}

/** A group's title with how many are in it, over a hairline. */
export function GroupHeading({ id, title, count }: { id: string; title: string; count?: number }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-ink/12 pb-5">
      <h2
        id={`${id}-title`}
        data-enter="lines"
        // Clear of the fixed navbar when a link jumps here
        className="scroll-mt-28 font-display text-[clamp(30px,3.4vw,48px)] leading-none tracking-[-0.02em] text-ink"
      >
        {title}
      </h2>
      {count ? (
        <p className="font-display text-[15px] tabular-nums text-ink/74">
          {count} {count === 1 ? "person" : "people"}
        </p>
      ) : null}
    </div>
  );
}
