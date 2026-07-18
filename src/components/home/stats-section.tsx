const STATS = [
  { value: "1350+", label: "ACTIVE MEMBERS" },
  { value: "65+", label: "ANNUAL EVENTS" },
  { value: "10+", label: "TECH PROJECTS" },
  { value: "11,830+", label: "Active participants" },
] as const;

export function StatsSection() {
  return (
    <section className="px-5 py-10 md:px-20">
      <div className="mx-auto grid max-w-[1120px] grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-2 text-center">
            <p className="font-[family-name:var(--font-plus-jakarta)] text-[36px] font-extrabold leading-none text-white md:text-[48px]">
              {stat.value}
            </p>
            <p className="font-[family-name:var(--font-plus-jakarta)] text-[12px] font-medium uppercase tracking-[1.2px] text-[var(--acm-muted)]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
