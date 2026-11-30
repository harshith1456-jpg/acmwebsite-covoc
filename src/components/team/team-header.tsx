import { TeamDrawing } from "@/components/team/team-drawing";
import { TEAM } from "@/constants/team";
import { cn } from "@/lib/utils";
import { TITLE } from "@/lib/type";

/** The page's opening: its name, big, who's on it, and the team drawn as a group photo. */
export function TeamHeader({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        "relative mx-auto max-w-[var(--site-w,1440px)] px-5 md:px-10 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-x-12 lg:px-[60px]",
        className,
      )}
    >
      {/* The words in a column of their own, so the drawing beside them can
          never run over them, however narrow the page */}
      <div className="min-w-0">
        <h1 data-enter-load="lines" className={cn(TITLE, "text-ink")}>
          Meet the team
        </h1>
        <p data-enter-load="rise" className="mt-6 max-w-[52ch] text-[17px] leading-[1.6] text-ink/80 lg:mt-8 lg:max-w-[46ch] lg:text-[19px]">
          {TEAM.year ? `The ${TEAM.year} team: the people` : "The people"} who plan, build and run ACM VNRVJIET, from our
          faculty coordinator and core team to the team heads and every volunteer.
        </p>
      </div>
      {/* Beside the words on wide screens (its own column, dropping a little
          below the line), under them on smaller ones */}
      <TeamDrawing className="mt-10 w-full max-w-[520px] [mask-image:linear-gradient(to_bottom,#000_70%,transparent)] lg:-mb-14 lg:mt-0 lg:w-[clamp(240px,28vw,460px)] lg:max-w-none" />
    </header>
  );
}
