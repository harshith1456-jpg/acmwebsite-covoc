import Image from "next/image";
import Link from "next/link";

import { homeAssets } from "@/components/home/assets";
import { SectionHeading } from "@/components/home/section-heading";
import { cn } from "@/lib/utils";

const TIERS = [
  {
    name: "Local",
    label: "CHAPTER TIER",
    description:
      "Perfect for students looking to engage with our immediate campus community and local tech ecosystem.",
    benefits: [
      "Priority access to college hackathons & workshops",
      "Peer-to-peer mentorship program",
      "Local event certificates and credentials",
    ],
    cta: "Join ACM",
    href: "#contact",
    icon: homeAssets.iconUsers,
    iconWrap:
      "border border-[rgba(0,122,188,0.29)] bg-white",
    checkWrap: "bg-white/20",
    cardBorder: "border-[rgba(0,122,188,0.29)]",
    buttonClass:
      "border border-white/10 bg-[var(--acm-primary)] text-white",
  },
  {
    name: "Global",
    label: "INTERNATIONAL TIER",
    description:
      "For the serious researcher and developer seeking the full range of ACM's worldwide intellectual resources.",
    benefits: [
      "Full ACM Digital Library Access ($100+ Value)",
      "Global research & student competition eligibility",
      "Lifetime acm.org email alias & journals",
    ],
    cta: "VISIT SITE",
    href: "https://www.acm.org/",
    icon: homeAssets.iconGlobe,
    iconWrap: "bg-[var(--acm-primary)]",
    checkWrap: "bg-[var(--acm-primary)]",
    cardBorder: "border-white/30",
    buttonClass:
      "bg-white text-[var(--acm-primary)] shadow-[0px_20px_25px_-5px_rgba(255,255,255,0.1),0px_8px_10px_-6px_rgba(255,255,255,0.1)]",
  },
] as const;

export function MembershipSection() {
  return (
    <section id="membership" className="overflow-hidden px-5 py-16 md:px-20 md:py-[120px]">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col items-center gap-12 md:gap-20">
        <SectionHeading
          eyebrow="COMMUNITY TIERS"
          title="Membership Options"
          align="left"
          titleClassName="md:leading-12"
        />

        <div className="flex w-full max-w-[1024px] flex-col gap-8 md:flex-row md:gap-12">
          {TIERS.map((tier) => (
            <article
              key={tier.name}
              className={cn(
                "relative flex flex-1 flex-col overflow-hidden rounded-[32px] border bg-white/[0.03] p-8 backdrop-blur-[10px] md:min-h-[618px] md:p-[57px]",
                tier.cardBorder,
              )}
            >
              <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-white/5 blur-[32px]" />

              <div className="relative flex flex-1 flex-col gap-10">
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      "flex size-14 items-center justify-center rounded-2xl",
                      tier.iconWrap,
                    )}
                  >
                    <span className="relative h-5 w-7 overflow-hidden">
                      <Image
                        src={tier.icon}
                        alt=""
                        fill
                        className="object-contain"
                        sizes="28px"
                      />
                    </span>
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[30px] font-semibold leading-9 text-white">
                      {tier.name}
                    </h3>
                    <p className="text-[12px] font-medium uppercase tracking-[1.2px] text-white/60">
                      {tier.label}
                    </p>
                  </div>
                </div>

                <p className="font-[family-name:var(--font-plus-jakarta)] text-[18px] leading-[29.25px] text-[var(--acm-muted)]">
                  {tier.description}
                </p>

                <ul className="flex flex-col gap-6 pb-2">
                  {tier.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-4">
                      <span
                        className={cn(
                          "mt-1 flex size-5 shrink-0 items-center justify-center rounded-full",
                          tier.checkWrap,
                        )}
                      >
                        <span className="relative h-[7px] w-[9px] overflow-hidden">
                          <Image
                            src={homeAssets.iconCheck}
                            alt=""
                            fill
                            className="object-contain"
                            sizes="9px"
                          />
                        </span>
                      </span>
                      <span className="text-[16px] leading-6 text-[var(--acm-muted)]">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={tier.href}
                  target={tier.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    tier.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className={cn(
                    "mt-auto flex w-full items-center justify-center rounded-2xl py-5 font-[family-name:var(--font-plus-jakarta)] text-[16px] font-extrabold uppercase tracking-[1.6px]",
                    tier.buttonClass,
                  )}
                >
                  {tier.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
