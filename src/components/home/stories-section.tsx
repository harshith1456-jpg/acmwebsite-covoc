"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { Icon } from "@/components/home/icon";
import { ArchPortrait } from "@/components/team/member-card";
import { MEMBER_STORIES } from "@/constants/home";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { TITLE } from "@/lib/type";

const pad = (n: number) => String(n).padStart(2, "0");

/** How long each story stays before the next one comes in. */
const STORY_SECONDS = 4;

/** The round previous / pause / next buttons. */
const CONTROL =
  "inline-flex size-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/**
 * Members on what the chapter has meant to them. One story at a time: their
 * portrait on a blue arch beside their words. Stories move on by themselves
 * every few seconds while the section is on screen; a blue line fills to show
 * the time left, and a line of text says what's happening. Only the pause
 * button stops them; the other buttons go back, forward, or straight to
 * anyone in the row of small portraits.
 */
export function StoriesSection({ className }: { className?: string }) {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  // Paused with the button: stays paused until played again.
  const [stopped, setStopped] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<gsap.core.Tween | null>(null);
  const first = useRef(true);
  const story = MEMBER_STORIES[active];
  const playing = inView && !stopped;
  const count = MEMBER_STORIES.length;
  const go = (step: number) => setActive((i) => (i + step + count) % count);
  const status = stopped ? "Paused" : "Next story in a few seconds";

  // Only count down while the stories are actually on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Each story gets its own countdown; the line filling up is the timer.
  // With reduced motion the line stays still but the stories still move on.
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;
    const next = () => setActive((i) => (i + 1) % MEMBER_STORIES.length);
    const tween = prefersReducedMotion()
      ? gsap.delayedCall(STORY_SECONDS, next).pause()
      : gsap.fromTo(
          bar,
          { scaleX: 0 },
          { scaleX: 1, duration: STORY_SECONDS, ease: "none", paused: true, onComplete: next },
        );
    timer.current = tween;
    return () => {
      tween.kill();
      timer.current = null;
    };
  }, [active]);

  useEffect(() => {
    const tween = timer.current;
    if (!tween) return;
    if (playing) tween.resume();
    else tween.pause();
  }, [active, playing]);

  // A new story rises into place; its portrait uncovers from the bottom.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = storyRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-story-portrait]",
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.out", clearProps: "clipPath" },
      );
      gsap.fromTo(
        "[data-story-text]",
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.7, ease: "expo.out", stagger: 0.06, clearProps: "transform" },
      );
    }, el);
    return () => ctx.revert();
  }, [active]);

  return (
    <section
      ref={sectionRef}
      id="stories"
      aria-labelledby="stories-title"
      className={cn("blueprint relative scroll-mt-20 bg-page-deep text-ink", className)}
    >
      <div className="mx-auto max-w-[var(--site-w,1440px)] px-5 py-20 md:px-10 lg:px-[60px] lg:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id="stories-title"
            data-enter="lines"
            className={cn(TITLE, "lg:col-span-7")}
          >
            Member stories
          </h2>
          <p data-enter="rise" className="max-w-[44ch] text-[17px] leading-[1.6] text-ink/80 lg:col-span-5 lg:justify-self-end">
            What the chapter has meant to the people who run it, in their own words.
          </p>
        </div>

        <div
          ref={storyRef}
          data-enter="rise"
          className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-[minmax(0,210px)_minmax(0,1fr)] md:items-center md:gap-12 lg:mt-14 lg:grid-cols-[minmax(0,250px)_minmax(0,1fr)] lg:gap-16"
        >
          <div data-story-portrait className="w-full max-w-[210px] lg:max-w-[250px]">
            <ArchPortrait key={story.id} member={story} sizes="(min-width: 1024px) 250px, 210px" />
          </div>

          <div className="flex min-w-0 flex-col">
            {/* Quiet while the stories turn by themselves, announced once someone is reading */}
            <figure id="story-panel" aria-live={playing ? "off" : "polite"} className="flex-1">
              <blockquote
                data-story-text
                className="max-w-[60ch] font-display text-[clamp(18px,1.6vw,24px)] leading-[1.4] tracking-[-0.01em] text-ink"
              >
                “{story.quote}”
              </blockquote>
              <figcaption data-story-text className="mt-6">
                <p className="font-display font-semibold text-[17px] lg:text-[18px]">{story.name}</p>
                <p className="mt-1 text-[14px] text-ink/74">{story.role}</p>
              </figcaption>
            </figure>

            {/* Time left on this story */}
            <div aria-hidden className="relative mt-8 h-[2px] overflow-hidden rounded-full bg-ink/10 lg:mt-10">
              <span
                ref={progressRef}
                className={cn(
                  "absolute inset-0 origin-left scale-x-0 rounded-full transition-colors duration-300",
                  playing ? "bg-electric" : "bg-ink/35",
                )}
              />
            </div>

            {/* Where you are, what it's doing, and the controls */}
            <div className="flex items-center justify-between gap-4 pt-5">
              <div className="flex min-w-0 items-baseline gap-3">
                <p className="shrink-0 font-display text-[14px] font-semibold tabular-nums text-ink">
                  {pad(active + 1)} <span className="font-normal text-ink/50">/ {pad(count)}</span>
                </p>
                <p aria-live="polite" className="truncate text-[13px] text-ink/60">
                  {status}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button type="button" onClick={() => go(-1)} aria-controls="story-panel" className={CONTROL}>
                  <Icon name="arrowLeft" className="size-4" />
                  <span className="sr-only">Previous story</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStopped((v) => !v)}
                  aria-pressed={stopped}
                  className={CONTROL}
                >
                  <Icon name={stopped ? "play" : "pause"} className="size-4" />
                  <span className="sr-only">{stopped ? "Play the stories" : "Pause the stories"}</span>
                </button>
                <button type="button" onClick={() => go(1)} aria-controls="story-panel" className={CONTROL}>
                  <Icon name="arrowRight" className="size-4" />
                  <span className="sr-only">Next story</span>
                </button>
              </div>
            </div>

            {/* Or pick anyone */}
            <div role="group" aria-label="Choose a story" className="-mx-1 mt-4 flex min-w-0 gap-2.5 overflow-x-auto px-1 py-2">
              {MEMBER_STORIES.map((item, i) => {
                const on = i === active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={on}
                    aria-controls="story-panel"
                    onClick={() => setActive(i)}
                    className={cn(
                      "relative size-10 shrink-0 overflow-hidden rounded-full transition-[background-color,box-shadow] duration-300 lg:size-11",
                      on ? "bg-electric ring-2 ring-ink ring-offset-2 ring-offset-white" : "bg-ink/6 hover:bg-ink/11",
                    )}
                  >
                    <Image
                      src={item.photo}
                      alt=""
                      fill
                      sizes="44px"
                      className={cn(
                        "object-cover object-top transition-[filter] duration-300",
                        on ? "grayscale-0" : "grayscale hover:grayscale-0",
                      )}
                    />
                    <span className="sr-only">{item.name}&apos;s story</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
