"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

import { HeroUpdateLine } from "@/components/home/hero-update-line";
import { HERO_VIDEO } from "@/components/home/hero-video";
import { Icon } from "@/components/home/icon";
import { NAV_HEIGHT, useHeroTone } from "@/components/home/use-hero-tone";
import { getLenis } from "@/components/motion/smooth-scroll";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * The first screen, kept quiet, on the same blueprint grid as the sections
 * below: the chapter's film across the full width in a blue frame; under it
 * "Keep" over what members do (in turn), and on the right the latest news and
 * one line about us.
 * Nothing else.
 *
 * Scrolling grows the film from its frame until it fills the page; the words
 * and the line under it clear away as it does.
 *
 * The film's size comes from CSS variables on the stage: --slot-* is where
 * the frame sits in the layout (measured), --p is how far it has grown (0 to 1).
 */
const SCREEN_GEOMETRY: CSSProperties = {
  left: "calc(var(--slot-x, 0) * 1px * (1 - var(--p, 0)))",
  top: "calc(var(--slot-y, 0) * 1px * (1 - var(--p, 0)))",
  width: "calc(var(--slot-w, 0) * 1px + (100% - var(--slot-w, 0) * 1px) * var(--p, 0))",
  height: "calc(var(--slot-h, 0) * 1px + (100% - var(--slot-h, 0) * 1px) * var(--p, 0))",
  borderRadius: "calc(18px * (1 - var(--p, 0)))",
};

/** The two big words: big, but small enough on short screens to leave the film its height. */
/**
 * Phones: no scroll zoom. The first screen is just the film at the top and
 * the words under it, at their natural height; the film plays in a loop and
 * doesn't wait on the logo, since there's no zoom to wait for.
 */
const PHONE = "(max-width: 767px)";
const isPhone = () => window.matchMedia(PHONE).matches;

/** How far through the hero's scroll (0 to 1) the film has grown to fill the page. */
const FILL_AT = 0.45;

/** What members do here, in turn, after "Keep". */
const WORDS = ["organizing", "competing", "innovating"] as const;

/** Where the logo has finished drawing and "acm vnrvjiet" has settled, in seconds. */
// The orange dot of the "j" lands at 6.77s and the next scene cuts in at
// 7.17s: hold in the middle of that, on the finished mark.
const LOGO_HOLD_AT = 6.95;

/** How full the screen must be (--p) before the film carries on past the mark. */
const RESUME_AT = 0.995;

/** Under this the film is back in its frame, and waits on the mark again. */
const SMALL_AT = 0.02;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  // Set the first time the pause button is used: from then on the film is the
  // viewer's to run, and the hold below stops governing it.
  const manualRef = useRef(false);

  usePlaceScreen(stageRef, slotRef);

  // Start playback after hydration; respect reduced-motion preferences.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReducedMotion()) {
      video.pause();
      return;
    }
    video.play().catch(() => {
      /* Autoplay blocked: the poster shows and the button can start it. */
    });
  }, []);

  // Navbar colours follow the film only once it fills the space behind the bar.
  const isBehindNav = useCallback(() => {
    const screen = screenRef.current;
    const stage = stageRef.current;
    if (!screen || !stage) return false;
    const r = screen.getBoundingClientRect();
    const s = stage.getBoundingClientRect();
    return r.top <= 4 && r.bottom >= NAV_HEIGHT && r.left <= s.left + 4 && r.right >= s.right - 4;
  }, []);
  // Before that the bar sits on the white stage, so it keeps its page colours.
  const isStageBehindNav = useCallback(() => false, []);
  useHeroTone(videoRef, isBehindNav, isStageBehindNav);

  const words = useHeroMotion(sectionRef, stageRef);

  // On the first screen the film draws the logo once and then waits on the
  // finished mark. It carries on only when it has grown to fill the page, and
  // keeps running until you are back on the first screen, where it starts over.
  useEffect(() => {
    const video = videoRef.current;
    const stage = stageRef.current;
    if (!video || !stage) return;
    if (prefersReducedMotion() || isPhone()) return;
    let running = false;
    let frame = 0;
    const watch = () => {
      frame = requestAnimationFrame(watch);
      if (manualRef.current) return;
      const p = Number(stage.style.getPropertyValue("--p") || 0);
      if (p >= RESUME_AT) {
        running = true;
      } else if (p <= SMALL_AT && running) {
        running = false;
        video.currentTime = 0;
        video.play().catch(() => {});
        return;
      }
      if (running) {
        if (video.paused) video.play().catch(() => {});
        return;
      }
      if (video.currentTime >= LOGO_HOLD_AT) {
        if (!video.paused) video.pause();
        // A late check (a busy or background tab) can land past the mark and
        // into the next scene, which starts at 7.17s: step back onto the mark.
        if (video.currentTime > LOGO_HOLD_AT + 0.1 && !video.seeking) video.currentTime = LOGO_HOLD_AT;
      }
    };
    frame = requestAnimationFrame(watch);
    return () => cancelAnimationFrame(frame);
  }, []);

  // The one pause button stops everything that moves on its own.
  // "Scroll down" does the scrolling for you: from the first screen on to
  // where the film fills the page, and from there on to the next section.
  const scrollTo = (share: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    // share 1 means the next section (About), up to the top of the window
    const next = section.nextElementSibling;
    const nextTop = next ? next.getBoundingClientRect().top + window.scrollY : top + section.offsetHeight;
    const target = prefersReducedMotion() || share >= 1 ? nextTop : top + (section.offsetHeight - window.innerHeight) * share;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { duration: 1.6 });
    else window.scrollTo({ top: target, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    manualRef.current = true;
    if (video.paused) {
      video.play().catch(() => {});
      words.release();
    } else {
      video.pause();
      words.hold();
    }
  };

  return (
    <section ref={sectionRef} aria-labelledby="hero-title" className="relative h-[220svh] motion-reduce:h-auto max-md:h-auto">
      <div
        ref={stageRef}
        className="blueprint sticky top-0 h-[100svh] min-h-[600px] overflow-hidden bg-page motion-reduce:relative max-md:relative max-md:h-auto max-md:min-h-0"
      >
        {/* Big screens that are short for their width (the browser's bars and
            the taskbar take the height) show the same layout as a 1440x900
            laptop, shrunk as a whole to fit the height (--hero-s, set in
            usePlaceScreen); the spare width becomes margin either side. */}
        <div
          style={{
            transform: "scale(var(--hero-s, 1))",
            transformOrigin: "top center",
            height: "calc(100% / var(--hero-s, 1))",
            // The room for the navbar stays its real size
            paddingTop: "calc(80px / var(--hero-s, 1))",
          }}
          className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col px-5 pb-8 pt-[80px] max-md:pb-12 md:px-10 md:max-lg:justify-center lg:px-[60px] lg:pb-10">
          <h1 id="hero-title" className="sr-only">
            Keep {WORDS[0]}: ACM VNRVJIET
          </h1>

          {/* The film's frame: the full width of the layout, and whatever height
              the words under it leave (16:9 on phones and tablets, so nothing
              is cropped) */}
          <div
            ref={slotRef}
            aria-hidden
            className={cn(
              "mb-10 mt-3 w-full max-lg:aspect-video lg:mb-14 lg:mt-4 lg:min-h-[200px] lg:flex-1"
            )}
          />

          {/* Under the film: "Keep" over the changing word on the left, the
              line about us on the right */}
          {/* The words' column is as wide as the longest word; the line about us
              gets the rest (never less than a readable width), so the two can't
              run into each other at any window size. */}
          <div className="grid gap-5 md:grid-cols-[auto_minmax(220px,1fr)] md:items-end md:gap-10 lg:gap-20">
            <div
              aria-hidden
              className={cn(
                "flex flex-col font-display text-[length:var(--fs)] font-semibold leading-[0.9] tracking-[-0.045em] [--fs:clamp(52px,min(10.2vw,13.2svh),196px)]"
              )}
            >
              <span data-word="left" className="text-ink">
                <span data-word-inner className="hero-reveal block">Keep</span>
              </span>
              <span data-word="right" className="text-[#1478c8]">
                <span data-word-inner className="hero-reveal block">
                  {/* All the words share one cell, each starting at its left end, so
                      nothing shifts. Padded so the mask keeps ascenders and the
                      tails of g and p. */}
                  <span className="-mb-[0.26em] -mt-[0.1em] grid overflow-hidden pb-[0.26em] pt-[0.1em]">
                    {WORDS.map((word, i) => (
                      <span
                        key={word}
                        data-cycle-word
                        className={cn("[grid-area:1/1] justify-self-start whitespace-nowrap", i > 0 && "invisible")}
                      >
                        {word}
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </div>

            {/* Beside them on the right, level with the changing word: the
                latest news (one at a time), then one line about us */}
            <div data-hero-ui className="hero-reveal min-w-0 max-w-[480px] pb-[0.35em] md:justify-self-end">
              <HeroUpdateLine />
              <p className={cn("mt-4 text-pretty text-[clamp(17px,1.5vw,23px)] font-medium leading-[1.4] tracking-[-0.015em] text-ink/85")}>
                A student chapter of the Association for Computing Machinery at VNRVJIET, running workshops,
                hackathons and coding contests.
              </p>
            </div>
          </div>
        </div>

        {/* The film. Positioned from the frame, grows with --p. */}
        <div
          ref={screenRef}
          data-screen
          className="hero-reveal absolute z-20 overflow-hidden bg-film will-change-[width,height]"
          style={SCREEN_GEOMETRY}
        >
          <video
            ref={videoRef}
            className="absolute inset-0 size-full object-cover object-[50%_44%]"
            poster={HERO_VIDEO.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="ACM VNRVJIET: community, workshops, hackathons and flagship events"
            onPause={() => setPaused(true)}
            onPlay={() => setPaused(false)}
          >
            <source src={HERO_VIDEO.src} type="video/mp4" />
          </video>
          {/* A 4px ACM-blue border round the frame; gone once it starts to grow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] ring-[4px] ring-inset ring-[#1478c8]"
            style={{ opacity: "calc(1 - var(--p, 0) * 6)" }}
          />
          <button
            type="button"
            onClick={toggle}
            className="absolute bottom-3 right-3 inline-flex size-9 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black md:bottom-4 md:right-4"
          >
            <Icon name={paused ? "play" : "pause"} className="size-4" />
            <span className="sr-only">{paused ? "Play the film" : "Pause the film"}</span>
          </button>

          {/* Once the film fills the page: on to the next section */}
          <button
            type="button"
            data-film-cue
            onClick={() => scrollTo(1)}
            className="invisible absolute bottom-6 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/35 bg-black/25 px-4 py-2 text-[13px] font-medium text-white opacity-0 backdrop-blur-sm transition-colors hover:bg-white hover:text-ink lg:bottom-8 lg:text-[14px]"
          >
            Scroll down
            <Icon name="arrowDown" className="size-4 animate-bounce motion-reduce:animate-none" />
          </button>
        </div>

        {/* First screen: down to where the film fills the page. Centred in
            the gap just under the film (placed from the measured frame). */}
        <button
          type="button"
          data-scroll-cue
          onClick={() => scrollTo(FILL_AT)}
          className={cn(
            "hero-reveal absolute left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-1.5 text-[13px] font-medium text-ink/55 transition-colors hover:text-ink max-md:hidden lg:text-[14px]"
          )}
          style={{ top: "calc((var(--slot-y, 0) + var(--slot-h, 0)) * 1px + var(--cue-gap, 20px))" }}
        >
          Scroll down
          <Icon name="arrowDown" className="size-4 animate-bounce motion-reduce:animate-none" />
        </button>
      </div>
    </section>
  );
}

/**
 * Measures the film's frame and writes it to the stage as --slot-x/y/w/h,
 * so the absolutely positioned film sits exactly there.
 */
function usePlaceScreen(
  stageRef: React.RefObject<HTMLDivElement | null>,
  slotRef: React.RefObject<HTMLDivElement | null>,
) {
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const slot = slotRef.current;
    if (!stage || !slot) return;
    const place = () => {
      // Big but short screens: shrink the layout to fit (see the note on the
      // layout itself). Set before measuring, so the frame is read at size.
      // (The height under the navbar, against a 1440x900 laptop's.)
      const scale = window.innerWidth >= 1500 ? Math.min(1, (window.innerHeight - 80) / 820) : 1;
      stage.style.setProperty("--hero-s", String(scale));
      // Its side padding stays the real 60px the rest of the site uses
      const box = slot.parentElement;
      if (box) box.style.paddingInline = scale < 1 ? `${60 / scale}px` : "";
      const s = stage.getBoundingClientRect();
      const r = slot.getBoundingClientRect();
      stage.style.setProperty("--slot-x", String(r.left - s.left));
      stage.style.setProperty("--slot-y", String(r.top - s.top));
      stage.style.setProperty("--slot-w", String(r.width));
      stage.style.setProperty("--slot-h", String(r.height));
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(stage);
    ro.observe(slot);
    document.fonts?.ready.then(place).catch(() => {});
    window.addEventListener("resize", place);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", place);
    };
  }, [stageRef, slotRef]);
}

/**
 * Entrance, then the scroll timeline that grows the film. Also runs the
 * changing word. Returns hold and release for the word, for the pause button.
 */
function useHeroMotion(
  sectionRef: React.RefObject<HTMLElement | null>,
  stageRef: React.RefObject<HTMLDivElement | null>,
) {
  const turnsRef = useRef<gsap.core.Timeline | null>(null);
  const heldRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    const q = gsap.utils.selector(section);
    const revealed = q(".hero-reveal");

    const reveal = (opacity: number) => {
      gsap.set(revealed, { opacity });
      revealed.forEach((el) => el.classList.remove("hero-reveal"));
    };

    if (prefersReducedMotion()) {
      reveal(1);
      return () => gsap.set(revealed, { clearProps: "opacity" });
    }

    reveal(0);
    const ctx = gsap.context(() => {
      // One quiet entrance: the film opens from a strip, the words slide in
      // from their sides, the line under them fades up.
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .fromTo(
          q("[data-screen]"),
          { opacity: 0, clipPath: "inset(48% 0% 48% 0% round 18px)" },
          { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 18px)", duration: 1.3, clearProps: "clipPath" },
          0.1,
        )
        .fromTo(q("[data-word=left] [data-word-inner]"), { xPercent: -20, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 1.2 }, 0.4)
        .fromTo(q("[data-word=right] [data-word-inner]"), { xPercent: -20, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 1.2 }, 0.5)
        .fromTo(q("[data-hero-ui], [data-scroll-cue]"), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.75);

      // "Keep …": the word takes turns, out the top, the next one up from below.
      const cycle = q("[data-cycle-word]");
      gsap.set(cycle, { visibility: "visible", yPercent: 170 });
      gsap.set(cycle[0], { yPercent: 0 });
      const turns = gsap.timeline({ repeat: -1, delay: 1.6 });
      cycle.forEach((word, i) => {
        const next = (i + 1) % cycle.length;
        turns
          .to(word, { yPercent: -170, duration: 0.7, ease: "expo.inOut" }, "+=2.4")
          .fromTo(
            cycle[next],
            { yPercent: 170 },
            { yPercent: 0, duration: 0.7, ease: "expo.inOut", immediateRender: false },
            "<",
          );
      });
      turnsRef.current = turns;

      // Phones: no scroll zoom (see PHONE)
      if (isPhone()) return;

      // Scroll: the film grows to fill the page; the words and the line clear out.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            if (self.progress > 0.02) turns.pause();
            else if (!heldRef.current) turns.resume();
          },
        },
      });
      tl.fromTo(stage, { "--p": 0 }, { "--p": 1, ease: "power2.inOut", duration: FILL_AT }, 0)
        .to(q("[data-word=left]"), { x: "-9vw", opacity: 0, ease: "power1.in", duration: 0.3 }, 0)
        .to(q("[data-word=right]"), { x: "-9vw", opacity: 0, ease: "power1.in", duration: 0.3 }, 0)
        .fromTo(
          q("[data-hero-ui]"),
          { y: 0, autoAlpha: 1 },
          { y: 24, autoAlpha: 0, ease: "power1.out", duration: 0.12, immediateRender: false },
          0,
        )
        // Hidden, not just see-through, so it can't be clicked once gone
        .fromTo(q("[data-scroll-cue]"), { autoAlpha: 1 }, { autoAlpha: 0, ease: "none", duration: 0.04, immediateRender: false }, 0)
        // The film's own cue shows once it fills the page, and goes before
        // the next section rises over it
        .fromTo(q("[data-film-cue]"), { autoAlpha: 0 }, { autoAlpha: 1, ease: "none", duration: 0.05, immediateRender: false }, FILL_AT - 0.03)
        .to(q("[data-film-cue]"), { autoAlpha: 0, ease: "none", duration: 0.05 }, 0.6)
        .to({}, { duration: 1 - FILL_AT }, FILL_AT);
    }, section);

    return () => {
      ctx.revert();
      turnsRef.current = null;
      gsap.set(revealed, { clearProps: "opacity" });
    };
  }, [sectionRef, stageRef]);

  return {
    hold: () => {
      heldRef.current = true;
      turnsRef.current?.pause();
    },
    release: () => {
      heldRef.current = false;
      turnsRef.current?.resume();
    },
  };
}
