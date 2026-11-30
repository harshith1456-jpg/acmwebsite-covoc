"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, type PointerEvent, type ReactNode } from "react";

import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Around the headline: the Winter Coding Contest ID card hanging on its
 * lanyard from the navbar, a MacBook showing the WCC site at the top left (the
 * building) and a gold trophy under "Keep" (the wins). Laptops and up only; phones have no room for them.
 *
 * Each has three layers so motions never fight: the outer one is moved
 * by the scroll timeline, the middle one bobs, the inner one pops in (see
 * useHeroMotion in hero-section.tsx).
 */
export function HeroProps() {
  const layer = useRef<HTMLDivElement>(null);
  useLanyardSpot(layer);

  return (
    <div ref={layer} aria-hidden className="pointer-events-none absolute inset-0 z-[15] hidden lg:block">
      {/* Hangs from the navbar, halfway between its last link and its button
          (measured, see useLanyardSpot), so the strap never crosses either */}
      <Prop className="left-[var(--lanyard-x,75%)] top-0" fly={[0.3, -1]}>
        <IdCard />
      </Prop>
      <div className="relative mx-auto h-full max-w-[1440px]">
        {/* Top left, in the room between the navbar and "Keep" */}
        <Prop className="left-[6%] top-[15%] w-[clamp(150px,13vw,216px)]" fly={[-1, -1]}>
          <Laptop />
        </Prop>
        {/* Just under "Keep", beside the screen's lower corner and above the
            numbers */}
        <Prop className="left-[11%] top-[64%] w-[clamp(66px,5.4vw,90px)]" fly={[-1, 0.6]}>
          <Trophy />
        </Prop>
      </div>
    </div>
  );
}

/**
 * Writes the middle of the gap between the navbar's last link and its button
 * to the layer as --lanyard-x, so the ID card hangs there at any width.
 */
function useLanyardSpot(layerRef: React.RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    const place = () => {
      const links = document.querySelector<HTMLElement>("[data-nav-links]");
      const cta = document.querySelector<HTMLElement>("[data-nav-cta]");
      if (!links || !cta) return;
      const a = links.getBoundingClientRect();
      const b = cta.getBoundingClientRect();
      if (!a.width || !b.width) return;
      const x = (a.right + b.left) / 2 - layer.getBoundingClientRect().left;
      layer.style.setProperty("--lanyard-x", `${x}px`);
    };
    place();
    document.fonts?.ready.then(place).catch(() => {});
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [layerRef]);
}

function Prop({ className, fly, children }: { className: string; fly: [number, number]; children: ReactNode }) {
  return (
    <div
      data-sticker
      data-fly-x={fly[0]}
      data-fly-y={fly[1]}
      className={cn("pointer-events-auto absolute", className)}
    >
      <div data-sticker-float>
        <div data-sticker-pop className="hero-reveal">
          {children}
        </div>
      </div>
    </div>
  );
}

type Play = (dir: 1 | -1) => gsap.core.Timeline | undefined;

/** Hover with a mouse, tap with a finger; ignore repeats mid-animation. */
function usePlay(play: Play) {
  const busy = useRef(false);
  const run = (e: PointerEvent<HTMLElement>) => {
    if (busy.current || prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    // Entered from the left pushes it right, and the other way round.
    const tl = play(e.clientX < r.left + r.width / 2 ? 1 : -1);
    if (!tl) return;
    busy.current = true;
    tl.eventCallback("onComplete", () => {
      busy.current = false;
    });
  };
  return {
    onPointerEnter: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === "mouse") run(e);
    },
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType !== "mouse") run(e);
    },
  };
}

/** The contest ID card on a lanyard; swings when you brush past it. */
function IdCard() {
  const swing = useRef<HTMLDivElement>(null);
  const handlers = usePlay((dir) => {
    if (!swing.current) return;
    return gsap
      .timeline()
      .to(swing.current, { rotate: 14 * dir, duration: 0.22, ease: "power2.out" })
      .to(swing.current, { rotate: 0, duration: 2, ease: "elastic.out(1.1, 0.2)" });
  });

  return (
    // Centred on its spot: the outer layers keep their transforms for GSAP
    <div {...handlers} className="-translate-x-1/2">
      <div ref={swing} className="flex origin-top flex-col items-center">
        {/* Plain white strap, running up behind the navbar */}
        <div className="h-[clamp(96px,13vh,140px)] w-[13px] bg-white" />
        {/* The clip */}
        <div className="relative z-10 -mt-px h-[22px] w-[30px] rounded-[5px] border-2 border-[#0b1240] bg-[#c9cee6]">
          <div className="mx-auto mt-[5px] h-[6px] w-[14px] rounded-[3px] bg-[#0b1240]" />
        </div>
        <Image
          src="/home/hero/wcc-id-card-team-404.jpg"
          alt=""
          width={360}
          height={507}
          sizes="140px"
          className="-mt-2 block h-auto w-[clamp(100px,min(9vw,17vh),140px)] rounded-[10px] shadow-[0_18px_36px_-16px_rgb(0_0_0/0.8)]"
        />
      </div>
    </div>
  );
}

/** The laptop; lifts a little when you brush past it. */
function Laptop() {
  const lid = useRef<HTMLDivElement>(null);
  const handlers = usePlay((dir) => {
    if (!lid.current) return;
    return gsap
      .timeline()
      .to(lid.current, { y: -10, rotate: 4 * dir, duration: 0.25, ease: "power2.out" })
      .to(lid.current, { y: 0, rotate: 0, duration: 1, ease: "bounce.out" });
  });

  return (
    <div {...handlers}>
      <div ref={lid} className="origin-bottom">
        <LaptopArt />
      </div>
    </div>
  );
}

/** The gold trophy; tips and settles when you brush past it. */
function Trophy() {
  const cup = useRef<HTMLDivElement>(null);
  const handlers = usePlay((dir) => {
    if (!cup.current) return;
    return gsap
      .timeline()
      .to(cup.current, { rotate: 9 * dir, y: -8, duration: 0.25, ease: "power2.out" })
      .to(cup.current, { rotate: 0, y: 0, duration: 1.3, ease: "elastic.out(1, 0.3)" });
  });

  return (
    <div {...handlers}>
      <div ref={cup} className="origin-bottom">
        <div className="-rotate-[5deg]">
          <TrophyArt />
        </div>
      </div>
    </div>
  );
}

/* ── The art: rendered images of a real MacBook (showing the Winter Coding
   Contest site) and a real gold trophy, with a soft shadow. ─────────── */

function LaptopArt() {
  return (
    <Image
      src="/home/hero/macbook-wcc.png"
      alt=""
      width={607}
      height={390}
      sizes="220px"
      className="block h-auto w-full [filter:drop-shadow(0_14px_20px_rgb(0_0_0/0.35))]"
    />
  );
}

function TrophyArt() {
  return (
    <Image
      src="/home/hero/trophy-real.png"
      alt=""
      width={274}
      height={393}
      sizes="120px"
      className="block h-auto w-full [filter:drop-shadow(0_14px_18px_rgb(0_0_0/0.5))]"
    />
  );
}
