"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { homeAssets } from "@/components/home/assets";

const ANNOUNCEMENTS = [
  "Upcoming: Webathon 5.0 Registrations Opening Soon!",
  "Winter Coding Contest 5.0 — Registrations are live!",
  "New workshops this month — check the Events page.",
] as const;

export function AnnouncementsBar() {
  const [index, setIndex] = useState(0);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!textRef.current) return;
    gsap.fromTo(
      textRef.current,
      { x: 24, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
    );
  }, [index]);

  const prev = () =>
    setIndex((i) => (i - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  const next = () => setIndex((i) => (i + 1) % ANNOUNCEMENTS.length);

  return (
    <div className="relative z-20 mx-auto -mt-24 w-[calc(100%-2.5rem)] max-w-[1120px] md:-mt-28 md:w-[calc(100%-10rem)]">
      <div className="flex h-auto min-h-[90px] items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.03] p-[17px] backdrop-blur-[12px]">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
          <span className="shrink-0 rounded bg-[var(--acm-primary)] px-4 py-1.5 font-[family-name:var(--font-plus-jakarta)] text-[13px] font-medium uppercase tracking-[1px] text-white md:text-[15px]">
            ANNOUNCEMENTS
          </span>
          <div className="flex min-w-0 items-center gap-3">
            <span className="relative hidden h-[26px] w-[41px] shrink-0 overflow-hidden sm:block">
              <Image
                src={homeAssets.iconMegaphone}
                alt=""
                fill
                className="object-contain"
                sizes="41px"
              />
            </span>
            <p
              ref={textRef}
              className="truncate font-[family-name:var(--font-plus-jakarta)] text-[16px] font-medium leading-5 text-white md:text-[20px]"
            >
              {ANNOUNCEMENTS[index]}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-4">
          <button
            type="button"
            aria-label="Previous announcement"
            className="flex size-8 items-center justify-center"
            onClick={prev}
          >
            <span className="relative h-3 w-[7.4px] overflow-hidden">
              <Image
                src={homeAssets.iconChevronLeft}
                alt=""
                fill
                className="object-contain"
                sizes="8px"
              />
            </span>
          </button>
          <button
            type="button"
            aria-label="Next announcement"
            className="flex size-8 items-center justify-center"
            onClick={next}
          >
            <span className="relative h-3 w-[7.4px] overflow-hidden">
              <Image
                src={homeAssets.iconChevronRight}
                alt=""
                fill
                className="object-contain"
                sizes="8px"
              />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
