"use client";

import { useEffect, useState } from "react";

import { GroupHeading, TeamGroup } from "@/components/team/team-group";
import { VolunteersTable } from "@/components/team/volunteers-table";
import { YearDropdown } from "@/components/ui/year-dropdown";
import { TEAMS, type TeamData } from "@/constants/team";
import { ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const YEARS = TEAMS.map((team) => team.year);

/**
 * The parts of the team that change every year: the core team, the team
 * heads and the volunteers, with a dropdown to pick the year. The faculty
 * coordinator stays the same, so that section sits above this, outside it.
 */
export function TeamYearContent({ className }: { className?: string }) {
  const [year, setYear] = useState(YEARS[0]);
  const team = TEAMS.find((t) => t.year === year) ?? TEAMS[0];

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [year]);

  return (
    <div className={className}>
      <div className="mx-auto flex max-w-[1440px] justify-end px-5 md:px-10 lg:px-[60px]">
        <YearDropdown years={YEARS} selectedYear={year} onSelectYear={setYear} label="Team of" />
      </div>

      <div key={team.year}>
        <TeamGroup
          id="core-team"
          title={team.core.title}
          size={team.core.size}
          members={team.core.members}
          className="mt-6 lg:mt-8"
        />
        <TeamGroup
          id="team-heads"
          title={team.heads.title}
          size={team.heads.size}
          members={team.heads.members}
          className="mt-16 lg:mt-20"
        />
        <VolunteersYearSection team={team} className="mt-16 lg:mt-20" />
      </div>
    </div>
  );
}

/** The volunteers for one year, in a table that can be filtered by team. */
function VolunteersYearSection({ team, className }: { team: TeamData; className?: string }) {
  const { title, groups } = team.volunteers;
  const total = groups.reduce((sum, g) => sum + g.people.length, 0);
  if (total === 0) return null;

  return (
    <section
      aria-labelledby="volunteers-title"
      className={cn("mx-auto max-w-[1440px] px-5 md:px-10 lg:px-[60px]", className)}
    >
      <GroupHeading id="volunteers" title={title} count={total} />
      <div data-enter="rise" className="mt-8 lg:mt-10">
        <VolunteersTable groups={groups} />
      </div>
    </section>
  );
}
