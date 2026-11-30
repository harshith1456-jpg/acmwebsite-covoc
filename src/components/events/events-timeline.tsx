"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { EventCard } from "@/components/events/event-card";
import { EventDrawing } from "@/components/events/event-drawing";
import { EventPhoto } from "@/components/events/event-photo";
import { TIMELINE_EVENTS } from "@/components/events/events-data";
import { YearDropdown } from "@/components/ui/year-dropdown";
import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

const EVENT_YEARS = ["All Years", "2024", "2023"] as const;

/**
 * The events as a timeline down a centre line. On wide screens each event's
 * photo pins in the middle and, as its card reaches the centre of the screen,
 * wipes up over the last one; the cards alternate either side, with a line
 * drawing of the event sliding in on the other.
 *
 * A year dropdown on the right side lets visitors filter by year.
 */
export function EventsTimeline() {
  const [selectedYear, setSelectedYear] = useState<string>("All Years");

  const events = useMemo(() => {
    if (selectedYear === "All Years") return TIMELINE_EVENTS;
    return TIMELINE_EVENTS.filter((e) => e.year === selectedYear);
  }, [selectedYear]);

  const count = events.length;

  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const shown = useRef(0);
  const [active, setActive] = useState(0);

  // Reset active slide whenever the year changes
  useEffect(() => {
    setActive(0);
    shown.current = 0;
  }, [selectedYear]);

  // Which event is in the middle of the screen, and the line filling with the scroll.
  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track || count === 0) return;
    const ctx = gsap.context(() => {
      // The rows sit edge to edge, so exactly one spans the middle of the screen.
      gsap.utils.toArray<HTMLElement>("[data-event-row]", root).forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
      gsap
        .timeline({ scrollTrigger: { trigger: track, start: "top center", end: "bottom center", scrub: true } })
        .fromTo("[data-line-fill]", { scaleY: 0 }, { scaleY: 1, ease: "none" }, 0)
        .fromTo("[data-line-head]", { top: "0%" }, { top: "100%", ease: "none" }, 0);
      if (prefersReducedMotion()) return;
      // Each drawing slides in from its own side as its row comes up the screen.
      gsap.utils.toArray<HTMLElement>("[data-drawing-slot]", root).forEach((slot) => {
        gsap.fromTo(
          slot.querySelector("[data-drawing]"),
          { x: slot.dataset.side === "left" ? -280 : 280 },
          {
            x: 0,
            ease: "power2.out",
            scrollTrigger: { trigger: slot, start: "top bottom", end: "center 55%", scrub: 0.6 },
          },
        );
      });
    }, root);
    return () => ctx.revert();
  }, [selectedYear, count]);

  // The pinned photo: the new one wipes up over the one before.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || count === 0) return;
    const slides = gsap.utils.toArray<HTMLElement>("[data-slide]", frame);
    const before = shown.current;
    shown.current = active;
    if (before === active) return;
    const reduced = prefersReducedMotion();
    slides.forEach((slide, i) => {
      if (i === active) {
        gsap.set(slide, { zIndex: 2, autoAlpha: 1 });
        if (reduced) gsap.set(slide, { clipPath: "inset(0% 0% 0% 0%)" });
        else
          gsap.fromTo(
            slide,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.85, ease: "expo.out", overwrite: true },
          );
      } else if (i === before) {
        gsap.set(slide, { zIndex: 1 });
      } else {
        gsap.set(slide, { zIndex: 0, autoAlpha: 0 });
      }
    });
  }, [active, count]);

  return (
    <div className="mx-auto max-w-[var(--site-w,1440px)] px-5 md:px-10 lg:px-[60px]">
      {/* ── Year dropdown on the right side ──────────────────────────────── */}
      <div className="mb-10 flex justify-end lg:mb-14">
        <YearDropdown
          years={EVENT_YEARS}
          selectedYear={selectedYear}
          onSelectYear={setSelectedYear}
        />
      </div>

      {count === 0 ? (
        <div className="py-20 text-center">
          <p className="font-display text-[20px] text-ink/60">No events found for {selectedYear}.</p>
        </div>
      ) : (
        <div ref={rootRef}>
          {/* Wide screens: cards either side of a pinned photo */}
          <div
            ref={trackRef}
            className="relative hidden grid-cols-[1fr_clamp(260px,22vw,340px)_1fr] gap-x-[clamp(32px,5vw,80px)] lg:grid"
            style={{ gridTemplateRows: `repeat(${count}, minmax(42svh, auto))` }}
          >
            <div className="relative col-start-2" style={{ gridRow: `1 / span ${count}` }}>
              {/* The line, filling in blue as you scroll, with a marker at each end */}
              <span aria-hidden className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ink/12" />
              <span
                aria-hidden
                data-line-fill
                className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 origin-top scale-y-0 bg-electric"
              />
              <span aria-hidden className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 rounded-[3px] bg-electric" />
              <span aria-hidden className="absolute bottom-0 left-1/2 size-2.5 -translate-x-1/2 rounded-[3px] bg-electric" />
              <span
                aria-hidden
                data-line-head
                className="absolute left-1/2 top-0 size-3 -translate-1/2 rounded-full bg-electric shadow-[0_0_0_5px_rgb(20_120_200/0.16)]"
              />

              <div className="sticky top-[calc(50svh-clamp(163px,13.75vw,213px))] pt-[max(0px,calc(21svh-clamp(163px,13.75vw,213px)))]">
                <div
                  ref={frameRef}
                  className="relative aspect-[4/5] overflow-hidden rounded-[24px] ring-1 ring-ink/8"
                >
                  {events.map((event, i) => (
                    <div
                      key={event.id}
                      data-slide
                      aria-hidden={i !== active}
                      className="absolute inset-0"
                      style={i === 0 ? { zIndex: 2 } : { zIndex: 0, visibility: "hidden", opacity: 0 }}
                    >
                      <EventPhoto event={event} className="size-full" sizes="340px" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {events.map((event, i) => {
              const left = i % 2 === 0;
              return (
                <div key={event.id} className="contents">
                  <div
                    data-event-row
                    className={cn("flex items-center", left && "justify-end")}
                    style={{ gridRow: i + 1, gridColumn: left ? 1 : 3 }}
                  >
                    <EventCard event={event} className="w-full max-w-[480px]" />
                  </div>
                  {/* The event, drawn, on the other side of the line */}
                  <div
                    data-drawing-slot
                    data-side={left ? "right" : "left"}
                    className="flex items-center justify-center"
                    style={{ gridRow: i + 1, gridColumn: left ? 3 : 1 }}
                  >
                    <EventDrawing name={event.drawing} active={i === active} className="w-full max-w-[300px]" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Phones and tablets: one column down the line */}
          <ol className="relative flex flex-col gap-12 border-l border-ink/12 pl-6 md:pl-10 lg:hidden">
            {events.map((event, i) => (
              <li key={event.id} className="relative">
                <span
                  aria-hidden
                  className="absolute -left-[29px] top-2 size-2.5 rounded-[3px] bg-electric md:-left-[45px]"
                />
                <p className="mb-4 font-display text-[14px] tabular-nums text-ink/76">
                  {pad(i + 1)} / {pad(count)}
                </p>
                <EventPhoto
                  event={event}
                  className="w-full max-w-[360px] rounded-[20px] ring-1 ring-ink/8"
                  sizes="(min-width: 768px) 360px, 80vw"
                />
                <EventCard event={event} layout="stacked" className="mt-4 max-w-[560px]" />
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
