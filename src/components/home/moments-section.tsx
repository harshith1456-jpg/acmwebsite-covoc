"use client";

import { useEffect, useRef, type CSSProperties, type RefObject } from "react";

import { Polaroid } from "@/components/home/polaroid";
import { MOMENTS } from "@/constants/home";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { TITLE } from "@/lib/type";
import { cn } from "@/lib/utils";

/**
 * Each print, in the order of MOMENTS.photos: its width (w in vw on wider
 * screens, mw on phones), its tilt, the spot on the heading it comes out of
 * (origin, as a fraction of the heading's width and height from its centre)
 * and the direction (degrees, 0 = right, 90 = down) it streams out in. x/y
 * and mx/my place it for reduced motion, where the prints sit still around
 * the heading. None flies straight up or down, where the navbar and the
 * paragraph are.
 */
const PLACES = [
  { x: 3, y: 8, w: 25, mx: 2, my: 9, mw: 63, tilt: -8, angle: -150, origin: [-0.34, -0.22] },
  { x: 62, y: 4, w: 21, mx: 42, my: 7, mw: 54, tilt: 7, angle: -35, origin: [0.22, -0.24] },
  { x: 1, y: 50, w: 27, mx: 1, my: 54, mw: 67, tilt: 5, angle: 155, origin: [-0.36, 0.24] },
  { x: 70, y: 46, w: 25, mx: 36, my: 53, mw: 63, tilt: -6, angle: 25, origin: [0.32, 0.22] },
] as const;

/** How many times each print streams past while the screen holds. */
const PASSES = 2;

/**
 * How far out the prints go, as a share of the screen, and how far from the
 * heading's centre they start. Kept under the full width so they fade out
 * on the page rather than being cut off by its edges.
 */
const SPREAD = 0.68;
const ORIGIN_PULL = 0.72;

/**
 * "Never a quiet week", after Brisko's "The loudest decade in sport". The
 * heading stands up as the screen arrives; while it holds, prints from our
 * events keep streaming out from behind the middle, growing as they come
 * towards you and leaving past the edges; then the heading tips back as the
 * page moves on.
 */
export function MomentsSection() {
  const ref = useRef<HTMLElement>(null);
  useMomentsMotion(ref);

  return (
    <section
      ref={ref}
      id="moments"
      aria-labelledby="moments-title"
      className="blueprint relative h-[320svh] overflow-x-clip rounded-t-[28px] bg-page-deep text-ink motion-reduce:h-auto"
    >
      <div
        className="sticky top-0 h-[100svh] overflow-hidden motion-reduce:relative motion-reduce:h-auto motion-reduce:min-h-[100svh]"
      >
        <div className="relative z-10 flex h-[100svh] flex-col items-center justify-center px-5 pb-24 [perspective:900px] md:pb-0">
          <h2
            id="moments-title"
            data-own-motion
            data-moments-heading
            className={cn(TITLE, "text-[clamp(60px,9.6vw,150px)] leading-[0.86] origin-bottom text-center [text-shadow:0.03em_0.03em_0_var(--color-page-deep)]")}
          >
            {MOMENTS.heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </div>

        <ul aria-label="Photos from our events">
          {MOMENTS.photos.map((photo, i) => {
            const place = PLACES[i];
            return (
              <li
                key={photo.src}
                data-print
                data-angle={place.angle}
                data-tilt={place.tilt}
                data-origin-x={place.origin[0]}
                data-origin-y={place.origin[1]}
                className="absolute left-[var(--mx)] top-[var(--my)] w-[var(--mw)] md:left-[var(--x)] md:top-[var(--y)] md:w-[var(--w)]"
                style={
                  {
                    "--x": `${place.x}%`,
                    "--y": `${place.y}%`,
                    "--w": `${place.w}vw`,
                    "--mx": `${place.mx}%`,
                    "--my": `${place.my}%`,
                    "--mw": `${place.mw}vw`,
                    "--tilt": `${place.tilt}deg`,
                  } as CSSProperties
                }
              >
                {/* The tilt lives on a wrapper: GSAP owns the item's own transform */}
                <div className="rotate-[var(--tilt)]">
                  <Polaroid {...photo} sizes="(min-width: 768px) 38vw, 94vw" />
                </div>
              </li>
            );
          })}
        </ul>

        <p className="absolute inset-x-5 bottom-6 max-w-[40ch] text-[15px] leading-[1.55] text-ink/80 md:inset-x-auto md:bottom-10 md:right-10 md:max-w-[34ch] lg:right-[60px] lg:text-[16px]">
          {MOMENTS.body}
        </p>
      </div>
    </section>
  );
}

function useMomentsMotion(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const section = ref.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const heading = section.querySelector("[data-moments-heading]");
      const prints = gsap.utils.toArray<HTMLElement>("[data-print]", section);
      const angles = prints.map((el) => (Number(el.dataset.angle) * Math.PI) / 180);
      const tilts = prints.map((el) => Number(el.dataset.tilt) * 2);
      const origins = prints.map(
        (el) => [Number(el.dataset.originX) * ORIGIN_PULL, Number(el.dataset.originY) * ORIGIN_PULL] as const,
      );

      // Where the heading's words sit, from the middle of the screen. Measured
      // from layout (not the screen) so its tilt doesn't throw it off.
      const words = { x: 0, y: 0, w: 0, h: 0 };
      const measure = () => {
        if (!(heading instanceof HTMLElement)) return;
        const box = heading.offsetParent;
        if (!(box instanceof HTMLElement)) return;
        words.w = heading.offsetWidth;
        words.h = heading.offsetHeight;
        words.x = heading.offsetLeft + words.w / 2 - box.clientWidth / 2;
        words.y = heading.offsetTop + words.h / 2 - box.clientHeight / 2;
      };
      measure();

      // On the way in, the heading lies back on the page and stands up.
      if (heading) {
        gsap.fromTo(
          heading,
          { rotationX: 62, yPercent: 18, scale: 0.82, opacity: 0.3 },
          {
            rotationX: 0,
            yPercent: 0,
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 85%", end: "top top", scrub: 0.6 },
          },
        );
      }

      // Every print starts parked in the middle of the screen. Plain 2D
      // transforms, so each frame is drawn sharp at whatever size it's at.
      gsap.set(prints, { left: "50%", top: "50%", xPercent: -50, yPercent: -50, force3D: false });

      // p runs 0 to 1 while the screen holds. Each print is at its own point
      // along a loop: out of its spot on the heading small, growing as it
      // comes towards you, gone past the edge; then round again.
      const render = (p: number) => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        // The stream eases in once the screen holds and out before it lets go.
        const envelope = gsap.utils.clamp(0, 1, Math.min(p / 0.05, (1 - p) / 0.1));
        prints.forEach((el, i) => {
          const t = (p * PASSES + i / prints.length) % 1;
          const travel = t ** 1.8;
          gsap.set(el, {
            x: words.x + origins[i][0] * words.w + Math.cos(angles[i]) * vw * SPREAD * travel,
            y: words.y + origins[i][1] * words.h + Math.sin(angles[i]) * vh * SPREAD * travel,
            // Readable early: a third of full size coming out, near full size
            // by the middle of the trip, bigger still as it passes you.
            scale: 0.32 + 1.08 * t ** 1.1,
            rotation: tilts[i] * t,
            opacity: Math.min(1, t / 0.1, (1 - t) / 0.06) * envelope,
            // Small ones come out from behind the heading, big ones pass in front.
            zIndex: t < 0.3 ? 1 : 20,
          });
        });
      };

      const stream = { p: 0 };
      render(0);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          onRefresh: () => {
            measure();
            render(stream.p);
          },
        },
      });
      tl.to(stream, { p: 1, duration: 1, onUpdate: () => render(stream.p) }, 0);

      // As the page moves on, the heading tips back the way it came in.
      if (heading) {
        tl.fromTo(
          heading,
          { rotationX: 0, yPercent: 0, scale: 1, opacity: 1 },
          { rotationX: 55, yPercent: -6, scale: 0.86, opacity: 0.35, duration: 0.12, ease: "power1.in", immediateRender: false },
          0.88,
        );
      }
    }, section);

    return () => ctx.revert();
  }, [ref]);
}
