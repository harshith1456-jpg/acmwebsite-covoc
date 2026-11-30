import { GroupHeading } from "@/components/team/team-group";
import { ArchPortrait } from "@/components/team/member-card";
import { FACULTY } from "@/constants/team";
import { cn } from "@/lib/utils";

/**
 * The faculty coordinator: portrait on an arch beside his message to the
 * chapter, which runs the full width beside it.
 */
export function FacultySection({ className }: { className?: string }) {
  const { title, member, message } = FACULTY;
  return (
    <section aria-labelledby="faculty-title" className={cn("mx-auto max-w-[var(--site-w,1440px)] px-5 md:px-10 lg:px-[60px]", className)}>
      <GroupHeading id="faculty" title={title} />
      <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,260px)_1fr] md:items-end md:gap-12 lg:mt-10 xl:grid-cols-[300px_1fr] xl:gap-16">
        <div data-enter="rise" className="group w-full max-w-[300px]">
          <ArchPortrait member={member} sizes="300px" />
        </div>
        <figure data-enter="rise" className="pb-2">
          <blockquote className="font-display text-[clamp(20px,2.15vw,32px)] leading-[1.38] tracking-[-0.015em] text-ink/90">
            “{message}”
          </blockquote>
          <figcaption className="mt-6">
            <p className="font-display text-[20px] font-semibold text-ink lg:text-[22px]">{member.name}</p>
            <p className="mt-1 text-[15px] text-ink/74">{member.role}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
