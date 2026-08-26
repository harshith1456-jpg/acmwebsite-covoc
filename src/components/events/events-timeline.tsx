"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

import { EventCard } from "@/components/events/event-card";
import { TIMELINE_EVENTS } from "@/components/events/events-data";
import { cn } from "@/lib/utils";

export function EventsTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const items = containerRef.current.querySelectorAll(".timeline-item");
    gsap.fromTo(
      items,
      {
        opacity: 0,
        y: 28,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
      }
    );
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[1240px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
    >
      {/* Central continuous line for desktop */}
      <div
        className="absolute top-12 bottom-12 left-1/2 hidden w-[2px] -translate-x-1/2 bg-[#007abc] lg:block"
        aria-hidden
      />

      {/* Mobile/Tablet continuous line */}
      <div
        className="absolute top-8 bottom-8 left-5 w-[2px] -translate-x-1/2 bg-[#007abc] sm:left-7 lg:hidden"
        aria-hidden
      />

      <div className="flex flex-col gap-12 sm:gap-16 lg:gap-24">
        {TIMELINE_EVENTS.map((event, index) => {
          const isLeft = event.alignment === "left";

          return (
            <div
              key={event.id}
              className="timeline-item relative flex flex-col lg:grid lg:grid-cols-[1fr_64px_1fr] lg:items-center"
            >
              {/* DESKTOP: Left Slot */}
              <div
                className={cn(
                  "hidden lg:flex lg:w-full",
                  isLeft
                    ? "justify-end pr-2"
                    : "flex-col items-end justify-center pr-6 text-right"
                )}
              >
                {isLeft ? (
                  <div className="w-full max-w-[480px]">
                    <EventCard event={event} />
                  </div>
                ) : (
                  <div className="flex flex-col items-end">
                    <span className="font-[family-name:var(--font-plus-jakarta)] text-xs font-semibold tracking-[0.14em] text-[#cbd5e1] uppercase">
                      {event.date}
                    </span>
                    <span className="mt-2.5 inline-flex items-center rounded-full border border-white/10 bg-black/90 px-4 py-1.5 text-xs font-semibold text-white shadow-sm">
                      {event.badge}
                    </span>
                  </div>
                )}
              </div>

              {/* DESKTOP: Center Node */}
              <div className="relative hidden h-full items-center justify-center lg:flex">
                <div
                  className="size-3.5 rounded-full bg-[#06a8ff] ring-4 ring-[#06a8ff]/30 shadow-[0_0_14px_rgba(6,168,255,0.9)]"
                  aria-hidden
                />
              </div>

              {/* DESKTOP: Right Slot */}
              <div
                className={cn(
                  "hidden lg:flex lg:w-full",
                  isLeft
                    ? "flex-col items-start justify-center pl-6 text-left"
                    : "justify-start pl-2"
                )}
              >
                {isLeft ? (
                  <div className="flex flex-col items-start">
                    <span className="font-[family-name:var(--font-plus-jakarta)] text-xs font-semibold tracking-[0.14em] text-[#cbd5e1] uppercase">
                      {event.date}
                    </span>
                    <span className="mt-2.5 inline-flex items-center rounded-full border border-white/10 bg-black/90 px-4 py-1.5 text-xs font-semibold text-white shadow-sm">
                      {event.badge}
                    </span>
                  </div>
                ) : (
                  <div className="w-full max-w-[480px]">
                    <EventCard event={event} />
                  </div>
                )}
              </div>

              {/* MOBILE / TABLET LAYOUT (< lg) */}
              <div className="relative flex w-full pl-10 sm:pl-14 lg:hidden">
                {/* Mobile Node Dot */}
                <div
                  className="absolute top-2 left-[-20px] size-3.5 -translate-x-1/2 rounded-full bg-[#06a8ff] ring-4 ring-[#06a8ff]/30 shadow-[0_0_12px_rgba(6,168,255,0.9)] sm:left-[-28px]"
                  aria-hidden
                />

                <div className="flex w-full flex-col">
                  {/* Mobile Date & Badge Header */}
                  <div className="mb-3 flex flex-wrap items-center gap-2.5 sm:gap-3">
                    <span className="font-[family-name:var(--font-plus-jakarta)] text-xs font-semibold tracking-[0.12em] text-[#cbd5e1] uppercase">
                      {event.date}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-white/10 bg-black/90 px-3 py-1 text-[11px] font-semibold text-white">
                      {event.badge}
                    </span>
                  </div>

                  {/* Mobile Card */}
                  <EventCard event={event} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
