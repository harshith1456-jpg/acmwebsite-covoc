import Image from "next/image";
import type { CSSProperties } from "react";

import { VOICES, type Voice } from "@/constants/home";
import { TITLE } from "@/lib/type";

/**
 * "Voices of our community": what members and alumni say about the chapter,
 * as cards drifting slowly sideways in a loop (paused while hovered or
 * focused; with reduced motion they sit still and scroll by hand).
 *
 * Edit the quotes in src/constants/home.ts (VOICES).
 */
export function VoicesSection() {
  return (
    <section
      id="voices"
      aria-labelledby="voices-title"
      className="blueprint relative scroll-mt-20 overflow-hidden bg-page-deep text-ink"
    >
      <div className="mx-auto max-w-[var(--site-w,1440px)] px-5 pb-10 pt-20 max-md:pb-8 max-md:pt-16 md:px-10 lg:px-[60px] lg:pb-14 lg:pt-28">
        <h2 id="voices-title" data-enter="lines" className={TITLE}>
          Voices of our community
        </h2>
      </div>

      {/* The cards four times over: the track moves half its width, then
          starts again where it began, so the loop is seamless, and half the
          track (two sets) is still wider than a big screen, so no gap shows. */}
      <div className="ticker relative pb-20 motion-reduce:overflow-x-auto max-md:pb-16 lg:pb-28">
        <ul
          className="ticker-track flex w-max gap-6 px-5 md:px-10 lg:gap-8 lg:px-[60px]"
          style={{ "--ticker-duration": "70s" } as CSSProperties}
        >
          {[...VOICES, ...VOICES, ...VOICES, ...VOICES].map((voice, i) => (
            <li key={`${voice.id}-${i}`} aria-hidden={i >= VOICES.length || undefined}>
              <VoiceCard voice={voice} />
            </li>
          ))}
        </ul>
        {/* Soft edges, so cards drift in and out rather than being cut */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-page-deep to-transparent max-md:w-5 lg:w-32" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-page-deep to-transparent max-md:w-5 lg:w-32" />
      </div>
    </section>
  );
}

function VoiceCard({ voice }: { voice: Voice }) {
  const initials = voice.name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .replace(/[^A-Z]/gi, "")
    .slice(0, 2)
    .toUpperCase();

  return (
    <figure className="flex h-full w-[min(440px,82vw)] flex-col gap-8 rounded-[24px] border border-ink/10 bg-white p-8 max-md:gap-6 max-md:p-6 shadow-[0_18px_40px_-30px_rgb(12_42_71/0.45)] lg:p-10">
      {/* A big opening quote mark in ACM blue */}
      <span aria-hidden className="font-display text-[56px] font-semibold leading-[0.6] text-[#1478c8]">
        &ldquo;
      </span>
      <blockquote className="-mt-4 text-[17px] leading-[1.6] text-ink/80 max-md:text-[16px] lg:text-[18px]">{voice.quote}</blockquote>
      <figcaption className="mt-auto flex items-center gap-4">
        {voice.photo ? (
          <span className="relative size-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[#1478c8]/20">
            <Image src={voice.photo} alt="" fill sizes="48px" className="object-cover" />
          </span>
        ) : (
          <span
            aria-hidden
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#1478c8] text-[15px] font-semibold text-white"
          >
            {initials}
          </span>
        )}
        <span>
          <span className="block text-[16px] font-semibold text-ink">{voice.name}</span>
          <span className="block text-[12px] font-medium uppercase tracking-[0.1em] text-ink/50">{voice.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
