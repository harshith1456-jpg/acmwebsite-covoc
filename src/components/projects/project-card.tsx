import { Icon } from "@/components/home/icon";
import { ProjectArt } from "@/components/projects/project-art";
import type { Project } from "@/constants/projects";
import { GLASS } from "@/lib/glass";
import { cn } from "@/lib/utils";

/**
 * One project: an illustration of the idea, what it's built with, what it
 * does, and a link to its code, on frosted glass like the event cards. The
 * whole card opens the source; the illustration lifts on hover. A featured
 * card sets its illustration beside the text on wide screens.
 */
export function ProjectCard({
  project,
  featured = false,
  className,
}: {
  project: Project;
  featured?: boolean;
  className?: string;
}) {
  const headingId = `project-${project.slug}`;
  return (
    <article
      data-enter="rise"
      aria-labelledby={headingId}
      className={cn(
        GLASS,
        "group relative flex flex-col overflow-hidden transition-colors duration-300 focus-within:border-pop-blue/60 hover:border-pop-blue/50",
        featured && "lg:flex-row",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center border-b border-ink/10 px-6 py-7",
          featured && "lg:w-1/2 lg:border-b-0 lg:border-r lg:py-12",
        )}
      >
        <ProjectArt
          name={project.art}
          className={cn(
            "w-full max-w-[300px] transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:rotate-[-1.5deg] motion-reduce:transition-none",
            featured && "lg:max-w-[440px]",
          )}
        />
      </div>

      <div className={cn("flex flex-1 flex-col p-6 lg:p-7", featured && "lg:justify-center lg:p-10")}>
        <p className="text-[13px] text-ink/64">{project.stack}</p>
        <h2
          id={headingId}
          className={cn(
            "mt-2 font-display text-[clamp(22px,2vw,28px)] leading-[1.1] tracking-[-0.015em] text-ink",
            featured && "lg:text-[clamp(30px,2.8vw,40px)]",
          )}
        >
          {project.title}
        </h2>
        <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.6] text-ink/74 lg:text-[16px]">{project.body}</p>
        <a
          href={project.source}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[15px] text-ink outline-none after:absolute after:inset-0 after:rounded-[24px] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ink"
        >
          View the code on GitHub
          <Icon name="arrowUpRight" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}
