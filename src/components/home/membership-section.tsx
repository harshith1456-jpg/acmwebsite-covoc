import { ActionLink } from "@/components/home/action-link";
import { Icon } from "@/components/home/icon";
import { MEMBERSHIP, type MembershipTier } from "@/constants/home";
import { GLASS } from "@/lib/glass";
import { cn } from "@/lib/utils";
import { TITLE } from "@/lib/type";

/** Navy for the chapter, ACM blue for ACM worldwide. */
const TONES = {
  chapter: {
    value: "text-ink",
    check: "bg-ink text-white",
    cta: "solid",
  },
  global: {
    value: "text-pop-blue",
    check: "bg-pop-blue text-white",
    cta: "outline",
  },
} as const;

/**
 * Two ways in, as two panes of blue-tinted frosted glass: the chapter on
 * campus and ACM worldwide. Nothing moves.
 */
export function MembershipSection() {
  return (
    <section
      id="membership"
      aria-labelledby="membership-title"
      className="blueprint relative scroll-mt-20 overflow-hidden bg-page text-ink"
    >
      <div className="relative mx-auto max-w-[var(--site-w,1440px)] px-5 py-20 max-md:py-16 md:px-10 lg:px-[60px] lg:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h2
            id="membership-title"
            data-enter="lines"
            className={cn(TITLE, "lg:col-span-7")}
          >
            Membership
          </h2>
          <p data-enter="rise" className="max-w-[44ch] text-[17px] leading-[1.6] text-ink/80 lg:col-span-5 lg:mb-2 lg:text-[18px]">
            Two ways in. Start with the chapter on campus, then go global with ACM.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:gap-6">
          {MEMBERSHIP.map((tier) => (
            <PlanPane key={tier.id} tier={tier} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PlanPane({ tier }: { tier: MembershipTier }) {
  const tone = TONES[tier.id === "chapter" ? "chapter" : "global"];
  return (
    <article
      aria-labelledby={`tier-${tier.id}`}
      data-enter="rise"
      className={cn(
        GLASS,
        "flex flex-col rounded-[28px] p-7 text-ink lg:p-10",
      )}
    >
      <p className="text-[14px] text-ink/70 lg:text-[15px]">{tier.scope}</p>
      <h3
        id={`tier-${tier.id}`}
        className="mt-1.5 font-display text-[clamp(28px,2.6vw,40px)] max-md:text-[24px] leading-[1.05] tracking-[-0.02em]"
      >
        {tier.name}
      </h3>

      <p className="mt-8 flex items-baseline gap-3">
        <span className={cn("font-display font-semibold text-[clamp(48px,4.6vw,72px)] leading-none tracking-[-0.025em]", tone.value)}>
          {tier.highlight.value}
        </span>
        <span className="text-[15px] text-ink/70 lg:text-[16px]">{tier.highlight.label}</span>
      </p>

      <ul className="mt-8 flex flex-col gap-4 border-t border-ink/10 pt-8">
        {tier.perks.map((perk) => (
          <li key={perk} className="flex gap-3.5 text-[16px] leading-[1.5] text-ink/85 lg:text-[17px]">
            <span className={cn("mt-[1px] flex size-6 shrink-0 items-center justify-center rounded-full", tone.check)}>
              <Icon name="check" className="size-3.5" strokeWidth={2.5} />
            </span>
            {perk}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-10">
        <ActionLink href={tier.cta.href} external={tier.cta.external} tone={tone.cta} chip>
          {tier.cta.label}
        </ActionLink>
      </div>
    </article>
  );
}
