import { ActionLink } from "@/components/home/action-link";
import { PROJECTS_COPY } from "@/constants/projects";
import { cn } from "@/lib/utils";
import { TITLE } from "@/lib/type";

/** The page's opening: its name, what the projects are, and the chapter's GitHub. */
export function ProjectsHeader({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        "mx-auto flex max-w-[var(--site-w,1440px)] flex-col gap-6 px-5 md:px-10 lg:px-[60px] xl:flex-row xl:items-end xl:justify-between",
        className,
      )}
    >
      <div>
        <h1
          data-enter-load="lines"
          className={cn(TITLE, "text-ink")}
        >
          {PROJECTS_COPY.heading}
        </h1>
        <p data-enter-load="rise" className="mt-5 max-w-[52ch] text-[17px] leading-[1.6] text-ink/80 lg:text-[18px]">
          {PROJECTS_COPY.body}
        </p>
      </div>
      <div data-enter-load="rise" className="shrink-0">
        <ActionLink href={PROJECTS_COPY.github} tone="outline" external>
          All our code on GitHub
        </ActionLink>
      </div>
    </header>
  );
}
