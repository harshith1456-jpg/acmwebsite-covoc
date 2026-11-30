"use client";

import { useLayoutEffect, useRef } from "react";

import { gsap, prefersReducedMotion } from "@/lib/gsap";

/** 0–9 twice, so every digit makes at least one full turn before it lands. */
const STRIP = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
/** Each cell's share of the strip's height, in %. */
const CELL = 100 / STRIP.length;

/** Where a digit's strip rests to show `digit` (on its second turn). */
const restAt = (digit: number) => -(10 + digit) * CELL;

/**
 * A number that rolls in like an odometer: every digit is a strip of 0–9
 * that spins up and lands on its value, left to right, the first time the
 * number scrolls into view. Commas and the suffix stay put.
 *
 * The server renders the final value, as do reduced-motion users; screen
 * readers always get the final value as text.
 */
export function RollingNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const text = new Intl.NumberFormat("en-IN").format(value);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    // Already on screen: leave the final value alone.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const strips = Array.from(el.querySelectorAll<HTMLElement>("[data-strip]"));
    // Start every digit on 0, before the first paint. GSAP reads the
    // server-rendered offset in as px, so clear that too.
    gsap.set(strips, { y: 0, yPercent: 0 });

    let tween: gsap.core.Tween | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        tween = gsap.to(strips, {
          yPercent: (i) => restAt(Number(strips[i].dataset.strip)),
          duration: 1.8,
          ease: "expo.out",
          stagger: 0.09,
        });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      tween?.kill();
    };
  }, [value]);

  return (
    <span ref={ref} className="inline-flex tabular-nums">
      <span className="sr-only">
        {text}
        {suffix}
      </span>
      <span aria-hidden className="inline-flex">
        {Array.from(text).map((char, i) =>
          /\d/.test(char) ? (
            // One window per digit, one cell tall, with the strip behind it.
            // A little room at each side (taken back by the negative margin)
            // so a wide glyph like the 8 isn't cut at the edge.
            <span key={i} className="relative -mx-[0.06em] inline-block h-[1em] overflow-hidden px-[0.06em] leading-none">
              <span className="invisible">{char}</span>
              <span
                data-strip={char}
                className="absolute inset-x-0 top-0 flex flex-col"
                style={{ transform: `translateY(${restAt(Number(char))}%)` }}
              >
                {STRIP.map((d, k) => (
                  <span key={k} className="block h-[1em] text-center leading-none">
                    {d}
                  </span>
                ))}
              </span>
            </span>
          ) : (
            // Some faces widen punctuation to figure width under tabular-nums;
            // the comma keeps its own width.
            <span key={i} className="leading-none [font-variant-numeric:normal]">
              {char}
            </span>
          ),
        )}
        {suffix}
      </span>
    </span>
  );
}
