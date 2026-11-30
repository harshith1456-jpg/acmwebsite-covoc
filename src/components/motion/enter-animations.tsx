"use client";

import { useEffect } from "react";

import { gsap, prefersReducedMotion, ScrollTrigger, SplitText } from "@/lib/gsap";

/**
 * How things arrive on screen, one vocabulary for the whole site. Mark an
 * element and it plays once, as it scrolls into view:
 *
 *   data-enter="lines"  a heading's lines rise out from behind their own edge
 *   data-enter="rise"   rises a little and settles; neighbours follow in turn
 *   data-enter="wipe"   a picture uncovers from the bottom as it settles in size
 *
 * The same values on data-enter-load play as the page opens instead, for
 * things already on the first screen; the layout hides those until then.
 *
 * Render it at the end of the page's <main>, so it runs after the page's own
 * content has hydrated. Anything already on screen when it runs, and not
 * marked to play on load, is left as it is.
 */
export function EnterAnimations() {
  useEffect(() => {
    const root = document.documentElement;
    const reveal = () => root.classList.remove("enter-pending");
    if (prefersReducedMotion()) {
      reveal();
      return;
    }

    const ctx = gsap.context(() => {
      const fold = window.innerHeight * 0.92;
      const below = (el: HTMLElement) => el.getBoundingClientRect().top > fold;
      const marked = (value: string) =>
        gsap.utils.toArray<HTMLElement>(`[data-enter="${value}"]`).filter(below);
      const onLoad = (value: string) => gsap.utils.toArray<HTMLElement>(`[data-enter-load="${value}"]`);

      // Lines rise out of a mask, so they appear from nowhere rather than fade.
      const lines = (el: HTMLElement, delay: number, scrollTrigger?: ScrollTrigger.Vars) =>
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.09,
              delay,
              scrollTrigger,
            }),
        });

      const rise = (els: HTMLElement[], delay = 0) =>
        gsap.fromTo(
          els,
          { y: 40, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1, ease: "expo.out", stagger: 0.09, delay, overwrite: true, clearProps: "transform" },
        );

      const wipe = (el: HTMLElement) => {
        const tl = gsap.timeline({ defaults: { duration: 1.3, ease: "expo.out" } });
        tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath" });
        const pictures = el.querySelectorAll("img");
        if (pictures.length) tl.fromTo(pictures, { scale: 1.15 }, { scale: 1, clearProps: "transform" }, 0);
        return tl;
      };

      // As the page opens
      onLoad("lines").forEach((el) => lines(el, 0.1));
      const loadRise = onLoad("rise");
      if (loadRise.length) rise(loadRise, 0.35);
      onLoad("wipe").forEach((el) => wipe(el).delay(0.2));
      reveal();

      // As things scroll into view
      marked("lines").forEach((el) => lines(el, 0, { trigger: el, start: "top 88%", once: true }));

      const rising = marked("rise");
      if (rising.length) {
        gsap.set(rising, { y: 40, autoAlpha: 0 });
        ScrollTrigger.batch(rising, { start: "top 90%", once: true, onEnter: (els) => rise(els as HTMLElement[]) });
      }

      marked("wipe").forEach((el) => {
        gsap.set(el, { clipPath: "inset(100% 0% 0% 0%)" });
        ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => wipe(el) });
      });
    });

    return () => {
      ctx.revert();
      reveal();
    };
  }, []);

  return null;
}
