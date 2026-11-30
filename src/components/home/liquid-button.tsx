"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** How far the blobs wander, in px (Framer's "Motion Range"). */
const RANGE = 52;
/** One loop of the slowest-moving blob, in seconds (Framer's "Motion Duration"). */
const LOOP = 5.5;
/** Hover plays the loops this much faster (Framer's 2.8s hover duration). */
const HOVER_SPEED = LOOP / 2.8;

/**
 * The four soft blobs inside the pill, after Framer's Liquid Gradient Button
 * but in the site's colours: where each sits, its colour, blur and strength,
 * and the path it drifts along (as multiples of RANGE), with its loop length
 * relative to LOOP.
 */
const BLOBS = [
  {
    className: "left-[-22%] bottom-[-92%] h-[210%] w-[68%] rounded-[42%_58%_62%_38%/55%_46%_54%_45%] bg-bright-blue opacity-[0.95] blur-[11px]",
    x: [-0.4, 0.55, 0.1, -0.55, -0.4],
    y: [0.1, -0.25, 0.2, -0.05, 0.1],
    scale: [1, 1.35, 1.05, 1.48, 1],
    rotation: [-8, 12, -5, 15, -8],
    loop: 1,
  },
  {
    className: "left-[17%] top-[-93%] h-[190%] w-[66%] rounded-[55%_45%_38%_62%/42%_58%_44%_56%] bg-[#6cc0ff] opacity-[0.7] blur-[10px]",
    x: [0.35, -0.45, 0.15, 0.45, 0.35],
    y: [-0.15, 0.28, -0.35, 0.1, -0.15],
    scale: [1.1, 1.4, 0.95, 1.45, 1.1],
    rotation: [8, -12, 10, -6, 8],
    loop: 1.13,
  },
  {
    className: "right-[-25%] bottom-[-90%] h-[205%] w-[70%] rounded-[62%_38%_55%_45%/48%_58%_42%_52%] bg-[#0f4fa3] opacity-[0.85] blur-[11px]",
    x: [0.45, -0.45, 0.2, -0.25, 0.45],
    y: [0.1, -0.25, 0.28, 0, 0.1],
    scale: [1, 1.42, 1.08, 1.35, 1],
    rotation: [6, -14, 7, -8, 6],
    loop: 1.27,
  },
  {
    className: "left-[27%] top-[-35%] h-[145%] w-[42%] rounded-full bg-[#a8dbff] opacity-[0.4] blur-[13px]",
    x: [-0.75, 0.7, -0.3, 0.55, -0.75],
    y: [0, 0.2, -0.22, 0.1, 0],
    scale: [1, 1.38, 0.95, 1.3, 1],
    rotation: [0, 0, 0, 0, 0],
    loop: 0.92,
  },
] as const;

/** Framer's "send" icon: a paper plane. */
function SendIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M21.5 3L14.6 21L10.7 13.3L3 9.4L21.5 3Z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M21.5 3L10.7 13.3" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * A deep ACM-blue pill with soft blobs of blue, light blue and navy
 * drifting slowly inside it, under a glassy top highlight, for the dark
 * first screen: a rebuild of Framer's Liquid Gradient Button in the site's
 * colours. On hover the blobs speed up and swell, a band of light sweeps
 * across, the pill lifts a little and the plane nudges forward. The blobs
 * stop while the button is off screen, and stay still with reduced motion.
 */
export function LiquidButton({
  href,
  children,
  className,
}: {
  href: string;
  children: string;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const button = ref.current;
    if (!button || prefersReducedMotion()) return;
    const blobs = Array.from(button.querySelectorAll<HTMLElement>("[data-blob]"));

    const loops = blobs.map((blob, i) => {
      const path = BLOBS[i];
      gsap.set(blob, { x: path.x[0] * RANGE, y: path.y[0] * RANGE, scale: path.scale[0], rotation: path.rotation[0] });
      return gsap.to(blob, {
        keyframes: {
          x: path.x.map((v) => v * RANGE),
          y: path.y.map((v) => v * RANGE),
          scale: [...path.scale],
          rotation: [...path.rotation],
          easeEach: "sine.inOut",
        },
        duration: LOOP * path.loop,
        ease: "none",
        repeat: -1,
      });
    });

    // Faster and fuller on hover, eased in and out rather than snapping.
    const field = button.querySelector<HTMLElement>("[data-blob-field]");
    const energise = (on: boolean) => {
      loops.forEach((loop) => gsap.to(loop, { timeScale: on ? HOVER_SPEED : 1, duration: 0.6, ease: "power2.out" }));
      gsap.to(field, { scale: on ? 1.22 : 1, duration: 0.8, ease: "power2.out" });
    };
    const enter = () => energise(true);
    const leave = () => energise(false);
    button.addEventListener("pointerenter", enter);
    button.addEventListener("pointerleave", leave);

    // Only move while on screen.
    const io = new IntersectionObserver(([entry]) => {
      loops.forEach((loop) => (entry.isIntersecting ? loop.resume() : loop.pause()));
    });
    io.observe(button);

    return () => {
      io.disconnect();
      button.removeEventListener("pointerenter", enter);
      button.removeEventListener("pointerleave", leave);
      loops.forEach((loop) => loop.kill());
      gsap.killTweensOf(field);
    };
  }, []);

  return (
    <Link
      ref={ref}
      href={href}
      className={cn(
        "group relative isolate inline-flex h-12 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-[#1677e0] px-6 font-display text-[16px] leading-none text-white",
        "shadow-[0_10px_28px_-12px_rgb(43_155_255/0.6)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:scale-[1.025] active:translate-y-0 active:scale-[0.98] active:duration-150",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none motion-reduce:hover:transform-none",
        className,
      )}
    >
      {/* The blobs */}
      <span aria-hidden data-blob-field className="pointer-events-none absolute inset-0 z-[1]">
        {BLOBS.map((blob) => (
          <span key={blob.className} data-blob className={cn("absolute will-change-transform", blob.className)} />
        ))}
      </span>

      {/* On hover: a soft white bloom, and a band of light sweeping across */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-[18%] top-[-40%] z-[2] h-[180%] w-[65%] scale-[0.8] rounded-full bg-white/40 opacity-0 blur-[20px] transition-[opacity,transform] duration-300 ease-out group-hover:scale-[1.3] group-hover:opacity-35 motion-reduce:hidden"
      />
      <span
        aria-hidden
        className="liquid-sweep pointer-events-none absolute left-0 top-[-80%] z-[2] h-[260%] w-[38%] bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.56),rgba(255,255,255,0))] opacity-0 blur-[8px] motion-reduce:hidden"
      />

      {/* Glass: a highlight fading down from the top, and a lit inner edge */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[3] rounded-[inherit] bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.05)_48%,rgba(255,255,255,0)_100%)] opacity-[0.82] transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-px z-[4] rounded-[inherit] shadow-[inset_0_1px_1px_rgba(255,255,255,0.32)]"
      />

      <span className="relative z-10 flex items-center gap-2.5 whitespace-nowrap">
        {children}
        <SendIcon className="size-[18px] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-[3px] group-hover:rotate-[5deg] motion-reduce:transition-none" />
      </span>
    </Link>
  );
}
