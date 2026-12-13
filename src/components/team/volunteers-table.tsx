"use client";

import { useState } from "react";

import type { Volunteer } from "@/constants/team";
import { TEAM } from "@/constants/team";
import { cn } from "@/lib/utils";

type VolunteerGroup = { team: string; people: readonly Volunteer[] };

function EmailLink({ email, className }: { email: Volunteer["email"]; className?: string }) {
  if (!email) return null;
  return (
    <a href={`mailto:${email}`} className={cn("text-ink/74 transition-colors hover:text-ink", className)}>
      {email}
    </a>
  );
}

/**
 * Every volunteer, three to a row on wide screens: name (to LinkedIn), team
 * and email. The team buttons above narrow it to one team.
 *
 * Pass `groups` to show volunteers from a specific year's data; falls back
 * to the current year's groups from TEAM when omitted.
 */
export function VolunteersTable({ groups }: { groups?: readonly VolunteerGroup[] }) {
  const resolvedGroups = groups ?? TEAM.volunteers.groups;
  const ROWS = resolvedGroups.flatMap((group) =>
    group.people.map((person) => ({ ...person, team: group.team })),
  );
  const TEAMS = resolvedGroups.map((group) => group.team);

  const [team, setTeam] = useState<string | null>(null);
  const rows = team ? ROWS.filter((row) => row.team === team) : ROWS;

  return (
    <div>
      <div role="group" aria-label="Show volunteers from" className="flex flex-wrap gap-2">
        {[null, ...TEAMS].map((option) => {
          const on = option === team;
          return (
            <button
              key={option ?? "all"}
              type="button"
              aria-pressed={on}
              onClick={() => setTeam(option)}
              className={cn(
                "rounded-full border px-4 py-2 text-[14px] transition-colors",
                on ? "border-ink bg-ink text-white" : "border-ink/16 text-ink/80 hover:border-ink/40 hover:text-ink",
              )}
            >
              {option ?? "All teams"}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {team ? `Showing the ${rows.length} volunteers in the ${team} team` : `Showing all ${rows.length} volunteers`}
      </p>
      <ul className="mt-6 grid border-t border-ink/12 md:grid-cols-2 md:gap-x-10 xl:grid-cols-3">
        {rows.map((row, index) => (
          <li key={`${row.team}-${row.name}-${index}`} className="flex min-w-0 flex-col gap-1 border-b border-ink/8 py-4">
            <div className="flex items-baseline justify-between gap-4">
              {row.linkedin ? (
                <a
                  href={row.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="min-w-0 font-display text-[16px] font-medium text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:decoration-ink"
                >
                  {row.name}
                  <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
                </a>
              ) : (
                <span className="min-w-0 font-display text-[16px] font-medium text-ink">{row.name}</span>
              )}
              <span className="shrink-0 text-[13px] text-ink/64">{row.team}</span>
            </div>
            <EmailLink email={row.email} className="text-[14px] [overflow-wrap:anywhere]" />
          </li>
        ))}
      </ul>
    </div>
  );
}

