import type { Metadata } from "next";

import { SiteFooter, SiteNavbar, StoriesSection } from "@/components/home";
import { EnterAnimations } from "@/components/motion/enter-animations";
import { FacultySection } from "@/components/team/faculty-section";
import { TeamHeader } from "@/components/team/team-header";
import { TeamYearContent } from "@/components/team/team-year-content";

export const metadata: Metadata = {
  title: "ACM VNRVJIET | Team",
  description: "The people who plan, build and run ACM VNRVJIET: our faculty coordinator, core team, team heads and volunteers.",
};

export default function TeamPage() {
  return (
    <div className="relative min-h-screen bg-page text-ink">
      <SiteNavbar />
      <main className="relative isolate overflow-x-clip pb-20 pt-28 lg:pb-24 lg:pt-36">
        <TeamHeader className="mb-14 lg:mb-20" />
        <FacultySection />
        <TeamYearContent className="mt-16 lg:mt-20" />
        {/* After the volunteers: the people above, in their own words */}
        <StoriesSection className="mt-20 lg:mt-28" />
        <EnterAnimations />
      </main>
      <SiteFooter />
    </div>
  );
}
