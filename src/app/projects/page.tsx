import type { Metadata } from "next";

import { SiteFooter, SiteNavbar } from "@/components/home";
import { EnterAnimations } from "@/components/motion/enter-animations";
import { ProjectCard, ProjectsHeader } from "@/components/projects";
import { PROJECTS, PROJECTS_COPY } from "@/constants/projects";

export const metadata: Metadata = {
  title: "ACM VNRVJIET | Projects",
  description: PROJECTS_COPY.body,
};

export default function ProjectsPage() {
  return (
    <div className="relative min-h-screen bg-page text-ink">
      <SiteNavbar />
      <main className="relative isolate overflow-x-clip pb-20 pt-[96px] lg:pb-24 lg:pt-[112px]">
        <ProjectsHeader className="mb-10 lg:mb-12" />
        {/* The first project is featured: two columns wide, so the rest fill whole rows */}
        <section aria-label="Projects" className="mx-auto max-w-[var(--site-w,1440px)] px-5 md:px-10 lg:px-[60px]">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                featured={index === 0}
                className={index === 0 ? "md:col-span-2" : undefined}
              />
            ))}
          </div>
        </section>
        <EnterAnimations />
      </main>
      <SiteFooter />
    </div>
  );
}
