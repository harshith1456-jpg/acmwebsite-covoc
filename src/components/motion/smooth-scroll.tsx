"use client";

import Lenis from "lenis";
import { useEffect } from "react";

import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";

let current: Lenis | null = null;

/** The running smooth-scroll instance, if any (none for reduced motion). */
export const getLenis = () => current;

/**
 * Holds the page still, or lets it go again. Used while the wheel belongs to
 * something else, like a live site inside the flagship window.
 */
export function setPageScrollLocked(locked: boolean) {
  document.documentElement.classList.toggle("scroll-locked", locked);
  if (locked) current?.stop();
  else current?.start();
}

/**
 * Inertial page scroll, driven from GSAP's ticker so ScrollTrigger scrubs
 * stay frame-locked with it. Skipped entirely for reduced-motion users.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      anchors: { offset: -88 },
    });

    lenis.on("scroll", ScrollTrigger.update);
    current = lenis;

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      current = null;
    };
  }, []);

  return null;
}
