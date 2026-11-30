import { GroupHeading } from "@/components/team/team-group";
import { VolunteersTable } from "@/components/team/volunteers-table";
import { TEAM } from "@/constants/team";
import { cn } from "@/lib/utils";

/** Everyone who volunteers, in a table that can be filtered by team. */
export function VolunteersSection({ className }: { className?: string }) {
  const { title, groups } = TEAM.volunteers;
  const total = groups.reduce((sum, group) => sum + group.people.length, 0);
  if (total === 0) return null;

  return (
    <section aria-labelledby="volunteers-title" className={cn("mx-auto max-w-[var(--site-w,1440px)] px-5 md:px-10 lg:px-[60px]", className)}>
      <GroupHeading id="volunteers" title={title} count={total} />
      <div data-enter="rise" className="mt-8 lg:mt-10">
        <VolunteersTable />
      </div>
    </section>
  );
}
