"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

import { Icon } from "@/components/home/icon";
import { SitePreview } from "@/components/home/site-preview";
import { getLenis } from "@/components/motion/smooth-scroll";
import { FLAGSHIP_EVENTS } from "@/constants/home";
import { BLUE_BAND } from "@/lib/glass";
import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { TITLE } from "@/lib/type";

/** How much scrolling (in viewport heights) each event gets while pinned. */
const SCROLL_PER_EVENT = 0.45;
const COUNT = FLAGSHIP_EVENTS.length;

/**
 * Flagship events, each shown through a screenshot of its own website. The
 * section pins to the screen and scrolling steps through the events: the
 * active one's line fills as you go, its site slides into the window, and
 * after the last one the page moves on.
 */
export function FlagshipSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);
  const previous = useRef(0);
  const [active, setActive] = useState(0);

  // Scroll position → which event is up, and how far its line has filled.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let last = -1;
    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const scaled = Math.min(self.progress * COUNT, COUNT - 1e-4);
        const index = Math.floor(scaled);
        section.style.setProperty("--flag-p", (scaled - index).toFixed(4));
        if (index === last) return;
        last = index;
        setActive(index);
      },
    });
    return () => st.kill();
  }, []);

  // Slide the chosen site in; it comes from the right going forward and
  // from the left going back.
  useEffect(() => {
    const panels = panelRefs.current;
    const prev = previous.current;
    previous.current = active;
    const incoming = panels[active];
    const outgoing = prev !== active ? panels[prev] : null;
    if (!incoming) return;
    if (prefersReducedMotion() || !outgoing) {
      panels.forEach((p, i) => p && gsap.set(p, { autoAlpha: i === active ? 1 : 0, xPercent: 0 }));
      return;
    }
    const dir = active > prev ? 1 : -1;
    gsap.to(outgoing, { xPercent: -10 * dir, autoAlpha: 0, duration: 0.6, ease: "power3.inOut", overwrite: true });
    gsap.fromTo(
      incoming,
      { xPercent: 16 * dir, autoAlpha: 0 },
      { xPercent: 0, autoAlpha: 1, duration: 0.9, ease: "expo.out", delay: 0.08, overwrite: true },
    );
  }, [active]);

  /** Scroll to the start of an event's stretch of the pinned section. */
  const scrollToEvent = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const distance = section.offsetHeight - window.innerHeight;
    const target = top + distance * ((index + 0.02) / COUNT);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { duration: 1.1 });
    else window.scrollTo({ top: target, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = Math.min(COUNT - 1, Math.max(0, active + keys[e.key]));
    scrollToEvent(next);
    document.getElementById(`flagship-tab-${FLAGSHIP_EVENTS[next].id}`)?.focus();
  };

  const current = FLAGSHIP_EVENTS[active];

  return (
    <section
      ref={sectionRef}
      id="flagship"
      aria-labelledby="flagship-title"
      data-nav-blue
      className={cn("relative", BLUE_BAND)}
      style={{ height: `${100 + COUNT * SCROLL_PER_EVENT * 100}svh` } as CSSProperties}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 pb-6 pt-[88px] md:px-10 lg:px-[60px] lg:pb-10 lg:pt-[96px]">
          {/* Same heading size as the other sections; the window starts right below it */}
          <div className="flex items-end justify-between gap-4">
            <h2
              id="flagship-title"
              data-enter="lines"
              className={TITLE}
            >
              Flagship events
            </h2>
            <Link
              href="/events"
              data-enter="rise"
              className="mb-1 inline-flex shrink-0 items-center gap-2 font-display text-[15px] text-white/80 hover:text-white lg:mb-2 lg:text-[16px]"
            >
              See all events
              <Icon name="arrowRight" className="size-4" />
            </Link>
          </div>

          <div className="grid min-h-0 flex-1 content-start gap-5 pt-5 lg:grid-cols-[minmax(280px,3fr)_9fr] lg:items-start lg:gap-10 lg:pt-8">
            {/* The list: the events by name, the one that's up opened out */}
            <div data-enter="rise" className="order-2 lg:order-none">
              <div
                role="tablist"
                aria-label="Flagship events"
                aria-orientation="vertical"
                onKeyDown={onKeyDown}
              >
                {FLAGSHIP_EVENTS.map((event, i) => {
                  const on = i === active;
                  return (
                    <button
                      key={event.id}
                      id={`flagship-tab-${event.id}`}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      aria-controls={`flagship-panel-${event.id}`}
                      tabIndex={on ? 0 : -1}
                      onClick={() => scrollToEvent(i)}
                      className="group relative block w-full border-b border-white/15 py-4 text-left lg:py-5"
                    >
                      <span
                        className={cn(
                          "block font-display font-semibold text-[clamp(22px,1.9vw,28px)] leading-tight tracking-[-0.01em] transition-colors duration-300",
                          on ? "text-white" : "text-white/55 group-hover:text-white/85",
                        )}
                      >
                        {event.name}
                      </span>

                      <span
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-500 ease-out",
                          on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <span className="block overflow-hidden">
                          <span className="block pt-1.5 text-[15px] text-white/75">{event.kind}</span>
                          {/* What the last edition achieved: each column as wide as its
                              figure, so a long one like a prize pool never gets cut */}
                          <span className="grid grid-cols-[repeat(3,auto)] justify-between gap-4 pt-5">
                            {event.results.map((result) => (
                              <span key={result.label} className="block">
                                <span className="block font-display font-semibold text-[24px] leading-none tracking-[-0.01em] text-white lg:text-[26px]">
                                  {result.value}
                                </span>
                                <span className="mt-1.5 block text-[13px] text-white/70">{result.label}</span>
                              </span>
                            ))}
                          </span>
                          <span className="block pb-1 pt-4 text-[13px] text-white/55">Figures from {event.latest}</span>
                        </span>
                      </span>

                      {/* Fills with the scroll through this event */}
                      {on ? (
                        <span
                          aria-hidden
                          className="absolute inset-x-0 -bottom-px h-[2px] origin-left bg-white"
                          style={{ transform: "scaleX(var(--flag-p, 0))" }}
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* The site itself, as a 13-inch laptop shows it: a 16:10 frame
                (1440 × 900), the full width of the site and its top first,
                nothing cut off at the side. On short windows the frame
                narrows so it still fits under the heading. */}
            <div data-enter="wipe" className="order-1 w-full pb-16 lg:order-none lg:max-w-[calc((100svh_-_196px)*1.6)] lg:justify-self-end">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px]">
                {FLAGSHIP_EVENTS.map((event, i) => (
                  <div
                    key={event.id}
                    ref={(el) => {
                      panelRefs.current[i] = el;
                    }}
                    id={`flagship-panel-${event.id}`}
                    role="tabpanel"
                    aria-labelledby={`flagship-tab-${event.id}`}
                    className="absolute inset-0"
                    style={i === 0 ? undefined : { visibility: "hidden", opacity: 0 }}
                  >
                    <SitePreview event={event} />
                  </div>
                ))}
                {/* The way out to the site that's showing, on the shot itself */}
                {current.url ? (
                  <a
                    href={current.url}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute bottom-4 left-4 z-10 inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 font-display text-[14px] text-ink shadow-[0_8px_24px_-8px_rgb(4_20_40/0.55)] transition-colors hover:bg-sky lg:bottom-6 lg:left-6 lg:h-11 lg:px-5 lg:text-[15px]"
                  >
                    {/* Short on phones, where the shot is small */}
                    Visit <span className="max-sm:sr-only">the {current.name}</span> site
                    <Icon name="arrowUpRight" className="size-4" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
