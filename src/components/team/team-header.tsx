import { TeamDrawing } from "@/components/team/team-drawing";
import { TEAM } from "@/constants/team";
import { cn } from "@/lib/utils";
import { TITLE } from "@/lib/type";

/** The page's opening: its name, big, who's on it, and the team drawn as a group photo. */
export function TeamHeader({ className }: { className?: string }) {
  return (
    <header className={cn("relative mx-auto max-w-[1440px] px-5 md:px-10 lg:px-[60px]", className)}>
      <h1
        data-enter-load="lines"
        className={cn(TITLE, "text-ink")}
      >
        Meet the team
      </h1>
      <p data-enter-load="rise" className="mt-6 max-w-[52ch] text-[17px] leading-[1.6] text-ink/80 lg:mt-8 lg:max-w-[40ch] lg:text-[19px] xl:max-w-[52ch]">
        {TEAM.year ? `The ${TEAM.year} team: the people` : "The people"} who plan, build and run ACM VNRVJIET, from our
        faculty coordinator and core team to the team heads and every volunteer.
      </p>
      {/* Beside the title on wide screens, under the text on smaller ones */}
      <TeamDrawing className="mt-10 w-full max-w-[520px] [mask-image:linear-gradient(to_bottom,#000_70%,transparent)] lg:absolute lg:-bottom-14 lg:right-[60px] lg:mt-0 lg:w-[27vw] lg:max-w-none xl:w-[min(32vw,480px)]" />
    </header>
  );
}
