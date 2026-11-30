"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Icon } from "@/components/home/icon";
import { HERO_UPDATES } from "@/constants/home";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/** The first one arrives as the hero's bottom rail fades in. */
const FIRST_MS = 1100;
/** Enough time (4.8s) for the visitor to comfortably read title and detail. */
const EVERY_MS = 4800;

/**
 * The latest news as notifications from the chapter.
 * The card outline and the "Updates" label are completely fixed.
 * Inside the card, content transitions sequentially so texts never mix or overlap.
 */
export function HeroUpdates() {
  const stackRef = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(0);
  const prevRef = useRef(0);
  const [arrived, setArrived] = useState(false);
  const held = useRef(false);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    let timer = window.setTimeout(
      () => setArrived(true),
      reduced ? 0 : FIRST_MS,
    );
    if (reduced || HERO_UPDATES.length < 2)
      return () => window.clearTimeout(timer);

    const tick = () => {
      if (!held.current && document.visibilityState === "visible") {
        setFront((i) => (i + 1) % HERO_UPDATES.length);
      }
      timer = window.setTimeout(tick, EVERY_MS);
    };
    const start = window.setTimeout(tick, FIRST_MS + EVERY_MS);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(start);
    };
  }, []);

  // Sequential transition: Outgoing item vanishes completely before incoming appears
  useEffect(() => {
    const stack = stackRef.current;
    if (!stack || !arrived) return;
    const items = Array.from(
      stack.querySelectorAll<HTMLElement>("[data-note]"),
    );
    const reduced = prefersReducedMotion();

    const prevIndex = prevRef.current;
    prevRef.current = front;
    const prevEl = items[prevIndex];
    const nextEl = items[front];

    if (!nextEl) return;

    if (reduced) {
      items.forEach((el, i) => {
        gsap.set(el, {
          autoAlpha: i === front ? 1 : 0,
          y: 0,
          zIndex: i === front ? 2 : 1,
          pointerEvents: i === front ? "auto" : "none",
        });
      });
      return;
    }

    // Initial arrival of first item
    if (prevIndex === front) {
      gsap.fromTo(
        nextEl,
        { autoAlpha: 0, y: 8 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
          onStart: () => gsap.set(nextEl, { zIndex: 2, pointerEvents: "auto" }),
        },
      );
      return;
    }

    // Sequence: Fade out previous completely so texts never mix, then fade in next
    const tl = gsap.timeline();

    if (prevEl) {
      tl.to(prevEl, {
        autoAlpha: 0,
        y: -6,
        duration: 0.22,
        ease: "power2.in",
        onComplete: () => gsap.set(prevEl, { zIndex: 1, pointerEvents: "none" }),
      });
    }

    tl.fromTo(
      nextEl,
      { autoAlpha: 0, y: 8 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.38,
        ease: "power2.out",
        onStart: () => gsap.set(nextEl, { zIndex: 2, pointerEvents: "auto" }),
      },
      "+=0.04", // small gap ensures the previous text is 100% gone before the new one renders
    );
  }, [front, arrived]);

  return (
    <div
      role="region"
      aria-label="Latest from the chapter"
      onPointerEnter={() => (held.current = true)}
      onPointerLeave={() => (held.current = false)}
      onFocus={() => (held.current = true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) held.current = false;
      }}
      className="group relative block w-full rounded-[20px] border border-white/35 bg-base p-4 text-white transition-colors duration-300 hover:border-white focus-within:border-white lg:p-5 lg:w-[clamp(340px,26vw,400px)]"
    >
      {/* Fixed "Updates" sitting right on the top outline, with bg-base masking only the line behind the text */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-0 right-8 -translate-y-1/2 z-10 select-none bg-base px-1.5 text-[14px] font-medium leading-none text-white/90 transition-colors group-hover:text-white"
      >
        Updates
      </span>

      {/* Sequentially transitioning content area */}
      <div ref={stackRef} className="grid">
        {HERO_UPDATES.map((update, i) => {
          const isFront = i === front;
          const when = update.when ? `${update.when.day} ${update.when.month}` : update.tag;
          return (
            <Link
              key={update.id}
              data-note
              href={update.cta.href}
              aria-hidden={!isFront}
              tabIndex={isFront ? 0 : -1}
              className="block [grid-area:1/1] opacity-0 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              style={i === 0 ? { opacity: 1, visibility: "visible" } : { opacity: 0, visibility: "hidden" }}
            >
              {/* What kind of news it is */}
              <span className="flex items-center gap-2 text-[13px] leading-none text-white/60">
                <span className="truncate">{when}</span>
              </span>

              <span className="mt-3 block truncate font-display text-[19px] leading-tight lg:text-[21px]">
                {update.title}
              </span>
              <span className="mt-1.5 line-clamp-2 block text-[13.5px] leading-[1.4] text-white/65 lg:text-[14px]">
                {update.detail}
              </span>

              <span className="mt-3 inline-flex items-center gap-1.5 font-display text-[13.5px] text-white">
                {update.cta.label}
                <Icon
                  name="arrowRight"
                  className="size-3.5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
