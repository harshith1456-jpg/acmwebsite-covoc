import Image from "next/image";
import type { CSSProperties } from "react";

import { ActionLink } from "@/components/home/action-link";
import { CHAPTER, PARTNERS, PARTNERS_COPY, type Partner } from "@/constants/home";
import { BLUE_BAND } from "@/lib/glass";
import { cn } from "@/lib/utils";
import { TITLE } from "@/lib/type";

/** The strip needs enough logos to run past the edge before it repeats. */
const MIN_IN_STRIP = 8;

/** Shown only in development until the real logos are added. */
const PLACEHOLDERS = ["Partner one", "Partner two", "Partner three", "Partner four"];

const PITCH_HREF = `mailto:${CHAPTER.email}?subject=${encodeURIComponent(`Partnering with ${CHAPTER.name}`)}`;

/**
 * Who backs the chapter: a slow strip of partner logos, all in white on the blue band, and an
 * invitation to become one.
 */
export function PartnersSection() {
  const showPlaceholders = PARTNERS.length === 0 && process.env.NODE_ENV === "development";
  const hasStrip = PARTNERS.length > 0 || showPlaceholders;

  return (
    <section id="partners" aria-labelledby="partners-title" data-nav-blue className={cn("relative scroll-mt-20", BLUE_BAND)}>
      <div className="mx-auto max-w-[var(--site-w,1440px)] px-5 py-20 max-md:py-16 md:px-10 lg:px-[60px] lg:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h2
            id="partners-title"
            data-enter="lines"
            className={cn(TITLE, "lg:col-span-7")}
          >
            {PARTNERS_COPY.heading}
          </h2>
          <p data-enter="rise" className="max-w-[44ch] text-[17px] leading-[1.6] text-white/80 lg:col-span-5 lg:mb-2 lg:text-[18px]">
            {PARTNERS_COPY.body}
          </p>
        </div>

        {hasStrip ? (
          <div data-enter="rise" className="ticker -mx-5 mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] md:-mx-10 lg:-mx-[60px] lg:mt-20">
            <div className="ticker-track flex w-max" style={{ "--ticker-duration": "40s" } as CSSProperties}>
              {[0, 1].map((copy) => (
                <ul
                  key={copy}
                  aria-label={copy === 0 ? "Our partners and sponsors" : undefined}
                  aria-hidden={copy === 1 || undefined}
                  className="flex shrink-0 items-center"
                >
                  {showPlaceholders ? <Placeholders /> : <Logos copy={copy} />}
                </ul>
              ))}
            </div>
          </div>
        ) : null}

        <div data-enter="rise" className="mt-14 flex flex-col gap-6 border-t border-white/15 pt-10 sm:flex-row sm:items-center sm:justify-between lg:mt-20">
          <p className="max-w-[34ch] font-display font-semibold text-[clamp(24px,2.4vw,36px)] max-md:text-[20px] leading-[1.15] tracking-[-0.015em]">
            {PARTNERS_COPY.pitch}
          </p>
          <ActionLink href={PITCH_HREF} tone="white" chip className="self-start sm:self-auto">
            Partner with us
          </ActionLink>
        </div>
      </div>
    </section>
  );
}

/**
 * How tall a logo is, relative to a square one, so every logo covers about
 * the same area: long wordmarks come out shorter, upright marks taller.
 */
function logoScale({ width, height }: Partner) {
  return Math.min(1.25, Math.max(0.5, Math.sqrt(height / width))).toFixed(3);
}

/** The partners, repeated until the strip is long enough. */
function Logos({ copy }: { copy: number }) {
  const repeats = Math.max(1, Math.ceil(MIN_IN_STRIP / PARTNERS.length));
  const list: Partner[] = Array.from({ length: repeats }, () => PARTNERS).flat();
  return list.map((partner, i) => {
    const logo = (
      <Image
        src={partner.logo}
        alt={copy === 0 && i < PARTNERS.length ? partner.name : ""}
        width={partner.width}
        height={partner.height}
        style={{ "--logo-scale": logoScale(partner) } as CSSProperties}
        className="h-[calc(var(--logo-scale)*60px)] w-auto opacity-80 brightness-0 invert transition-opacity hover:opacity-100 lg:h-[calc(var(--logo-scale)*88px)]"
      />
    );
    return (
      <li key={`${partner.name}-${i}`} className="flex h-32 items-center px-10 lg:h-40 lg:px-16">
        {partner.href ? (
          <a href={partner.href} target="_blank" rel="noreferrer" tabIndex={copy === 0 && i < PARTNERS.length ? 0 : -1}>
            {logo}
          </a>
        ) : (
          logo
        )}
      </li>
    );
  });
}

/** Development only: stand-ins the size of a logo, so the layout can be judged. */
function Placeholders() {
  const list = Array.from({ length: MIN_IN_STRIP / PLACEHOLDERS.length }, () => PLACEHOLDERS).flat();
  return list.map((name, i) => (
    <li key={`${name}-${i}`} className="flex h-24 items-center px-10 lg:h-28 lg:px-14">
      <span className="flex h-11 w-40 items-center justify-center rounded-md border border-dashed border-white/30 text-[13px] text-white/60">
        {name} logo
      </span>
    </li>
  ));
}
