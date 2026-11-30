"use client";

import { useEffect, useRef, type RefObject } from "react";

import { AuditoriumDrawing } from "@/components/home/auditorium-drawing";
import { Polaroid } from "@/components/home/polaroid";
import { RollingNumber } from "@/components/home/rolling-number";
import { UpdatesStrip } from "@/components/home/updates-strip";
import { ABOUT, STATS } from "@/constants/home";
import { gsap, prefersReducedMotion, SplitText } from "@/lib/gsap";

/**
 * "Est. 2018", after Brisko's "Est. 1983": the year in big type, a tech
 * seminar in a packed auditorium that draws itself in as you scroll, the
 * group photo dropped on like a print, and the numbers counting up.
 */
export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  useAboutMotion(ref);

  return (
    <section
      ref={ref}
      id="about"
      aria-labelledby="about-title"
      // Rises over the full-screen film; the navbar's blur starts here.
      data-nav-glass-from
      className="blueprint relative z-20 -mt-[40svh] scroll-mt-20 overflow-hidden rounded-t-[28px] bg-page text-ink [--hall-bg:var(--color-page)] motion-reduce:mt-0"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-14 md:px-10 lg:px-[60px] lg:pb-28 lg:pt-20">
        {/* What's on now, first thing after the film */}
        <UpdatesStrip className="mb-14 lg:mb-20" />

        <p
          aria-hidden
          data-est
          className="whitespace-nowrap font-display font-semibold text-[clamp(44px,6vw,96px)] leading-[0.92] tracking-[-0.025em] text-ink"
        >
          {ABOUT.est}
        </p>

        {/* The seminar and the chapter photo, 60/40 */}
        <div className="mt-10 grid items-center gap-12 md:mt-12 lg:grid-cols-[3fr_2fr] lg:gap-14">
          <div className="[mask-image:linear-gradient(to_right,transparent,#000_7%,#000_93%,transparent)]">
            <AuditoriumDrawing className="aspect-[1440/690] w-full text-electric" />
          </div>
          <div data-about-print className="mx-auto w-[min(88%,440px)] lg:w-full lg:max-w-[560px]">
            <Polaroid
              src={ABOUT.photo.src}
              alt={ABOUT.photo.alt}
              width={512}
              height={201}
              caption={ABOUT.photo.caption}
              sizes="(min-width: 1024px) 40vw, 88vw"
              aspect="aspect-[16/10]"
              className="rotate-[3deg]"
            />
          </div>
        </div>

        {/* The story across the width, then the numbers in a row of their own */}
        <div className="relative z-10 mt-14 lg:mt-20">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
            <h2
              id="about-title"
              data-enter="lines"
              className="max-w-[22ch] font-display text-[clamp(28px,3vw,46px)] leading-[1.08] tracking-[-0.02em] lg:col-span-6"
            >
              {ABOUT.heading}
            </h2>
            <p data-enter="rise" className="max-w-[52ch] text-[17px] leading-[1.6] text-ink/80 lg:col-span-5 lg:col-start-8 lg:pt-1.5 lg:text-[19px]">
              {ABOUT.body}
            </p>
          </div>

          {/* The chapter in numbers, rolling in like an odometer */}
          <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-ink/15 pt-10 lg:mt-20 lg:grid-cols-4 lg:gap-x-12 lg:pt-12">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-3">
                <dt className="text-[15px] text-ink/60 lg:text-[17px]">{stat.label}</dt>
                <dd className="font-display text-[clamp(40px,4.6vw,76px)] font-semibold leading-none tracking-[-0.03em] text-ink">
                  <RollingNumber value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function useAboutMotion(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const section = ref.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // The year rises in, letter by letter, out of its own line.
      const est = section.querySelector<HTMLElement>("[data-est]");
      if (est) {
        const split = SplitText.create(est, { type: "chars", mask: "chars" });
        // The masks clip only top and bottom: with tight tracking some glyphs
        // (the 8) reach past their own box and were being cut off at the side.
        split.masks.forEach((mask) => {
          if (!(mask instanceof HTMLElement)) return;
          mask.style.overflowX = "visible";
          mask.style.overflowY = "clip";
        });
        gsap.from(split.chars, {
          yPercent: 110,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.035,
          scrollTrigger: { trigger: est, start: "top 85%", once: true },
          // Back to plain text once it's in, with nothing left to clip it.
          onComplete: () => split.revert(),
        });
      }

      // The auditorium draws itself in with the scroll: the room and stage,
      // then the rows from the back, each filling with people.
      const hall = section.querySelector("[data-auditorium]");
      if (hall) {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: hall, start: "top 95%", end: "bottom 75%", scrub: 0.6 },
        });
        tl.fromTo(
          hall.querySelectorAll("[data-draw=room] path, [data-draw=room] circle"),
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.5, stagger: 0.01 },
          0,
        );
        hall.querySelectorAll("[data-draw=row]").forEach((row, i) => {
          tl.fromTo(row.querySelector("path"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.18 }, 0.25 + i * 0.07).fromTo(
            row.querySelectorAll("[data-head]"),
            { scale: 0, transformOrigin: "50% 100%" },
            { scale: 1, duration: 0.12, stagger: 0.004, ease: "back.out(2)" },
            0.32 + i * 0.07,
          );
        });
      }

      // The print falls onto the page and lands with a little bounce.
      const print = section.querySelector("[data-about-print]");
      if (print) {
        gsap.from(print, {
          y: -240,
          rotation: -24,
          autoAlpha: 0,
          duration: 1.1,
          ease: "back.out(1.5)",
          scrollTrigger: { trigger: print, start: "top 85%", once: true },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [ref]);
}
