"use client";

import { useEffect, useRef } from "react";

import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/*
 * The team of 13, posed for a group photo, in the same line-art style as the
 * auditorium on the home page: seven at the back and six in front, standing
 * in the gaps. Everyone looks a little different
 * (hair and height); no faces. Shapes are filled with the page colour so
 * the people in front cover the ones behind. As the page opens they step up
 * into the picture, the back row first, from the middle outwards.
 */

const W = 640;
const H = 320;

type Hair = "short" | "long" | "bun" | "ponytail" | "curly" | "cap" | "buzz";
type Person = { x: number; y: number; r: number; half: number; hair: Hair };

const r1 = (n: number) => Math.round(n * 10) / 10;
const circle = (x: number, y: number, r: number) =>
  `M${r1(x - r)} ${r1(y)}a${r1(r)} ${r1(r)} 0 1 0 ${r1(r * 2)} 0a${r1(r)} ${r1(r)} 0 1 0 ${r1(-r * 2)} 0`;

/** Where the shoulders are: a little below the chin. */
const shoulderTop = ({ y, r }: Person) => y + r + 9;

/**
 * Neck and shoulders, running off the bottom of the picture. The top of the
 * neck tucks under the head, which is drawn over it.
 */
const body = (p: Person) => {
  const { x, y, r, half } = p;
  const ys = shoulderTop(p);
  const neck = r * 0.42;
  const round = 15;
  return [
    `M${x - half} ${H}V${ys + round + 6}`,
    `Q${x - half} ${ys + 4} ${x - half + round} ${ys + 2}`,
    `L${r1(x - neck - 6)} ${ys - 1}Q${r1(x - neck)} ${ys - 2} ${r1(x - neck)} ${ys - 7}V${r1(y + r * 0.6)}`,
    `H${r1(x + neck)}V${ys - 7}Q${r1(x + neck)} ${ys - 2} ${r1(x + neck + 6)} ${ys - 1}`,
    `L${x + half - round} ${ys + 2}Q${x + half} ${ys + 4} ${x + half} ${ys + round + 6}V${H}`,
  ].join("");
};

/** Hair drawn behind the head: long hair, a bun, a ponytail, curls. */
function hairBehind({ x, y, r, hair }: Person) {
  switch (hair) {
    case "long":
      return `M${r1(x - r - 3)} ${r1(y + r + 6)}Q${r1(x - r - 7)} ${r1(y - r - 7)} ${x} ${r1(y - r - 4)}Q${r1(x + r + 7)} ${r1(y - r - 7)} ${r1(x + r + 3)} ${r1(y + r + 6)}Z`;
    case "bun":
      return circle(x, y - r - r * 0.25, r * 0.4);
    case "ponytail":
      return `M${r1(x + r * 0.6)} ${r1(y - r * 0.7)}Q${r1(x + r * 1.75)} ${r1(y - r * 0.4)} ${r1(x + r * 1.35)} ${r1(y + r * 0.95)}Q${r1(x + r * 1.2)} ${r1(y + r * 0.1)} ${r1(x + r * 0.75)} ${r1(y - r * 0.2)}Z`;
    case "curly": {
      const bumps = 7;
      let d = `M${r1(x - r - 2)} ${r1(y + 2)}`;
      for (let k = 1; k <= bumps; k++) {
        const a = Math.PI + (Math.PI * k) / bumps;
        const px = x + Math.cos(a) * (r + 2);
        const py = y + Math.sin(a) * (r + 2) + (k === bumps ? 2 : 0);
        d += `A${r1(r * 0.36)} ${r1(r * 0.36)} 0 0 1 ${r1(px)} ${r1(py)}`;
      }
      return d + "Z";
    }
    default:
      return null;
  }
}

/** Hair drawn over the top of the head: a cap of hair with a fringe, or a baseball cap. */
function hairOnTop({ x, y, r, hair }: Person) {
  const cap = (fringeDip: number) =>
    `M${r1(x - r - 1)} ${r1(y - r * 0.05)}Q${r1(x - r - 2)} ${r1(y - r - 3)} ${x} ${r1(y - r - 2)}Q${r1(x + r + 2)} ${r1(y - r - 3)} ${r1(x + r + 1)} ${r1(y - r * 0.05)}Q${r1(x + r * 0.2)} ${r1(y - r * fringeDip)} ${r1(x - r - 1)} ${r1(y - r * 0.05)}Z`;
  switch (hair) {
    case "short":
    case "bun":
    case "ponytail":
      return cap(0.62);
    case "long":
      return cap(0.5);
    case "cap":
      return (
        `M${r1(x - r)} ${r1(y - r * 0.2)}Q${x} ${r1(y - r * 1.45)} ${r1(x + r)} ${r1(y - r * 0.2)}Z` +
        `M${r1(x + r * 0.3)} ${r1(y - r * 0.22)}Q${r1(x + r * 1.1)} ${r1(y - r * 0.3)} ${r1(x + r * 1.55)} ${r1(y - r * 0.08)}`
      );
    default:
      return null;
  }
}

// Seven at the back, a little uneven in height like a real group photo.
const BACK_HAIR: Hair[] = ["short", "long", "cap", "curly", "bun", "short", "ponytail"];
const BACK_LIFT = [4, -3, 6, -6, 2, -4, 3];
const BACK: Person[] = BACK_HAIR.map((hair, i) => ({
  x: r1(62 + i * 86),
  y: 96 + BACK_LIFT[i],
  r: 16,
  half: 36,
  hair,
}));

// Six in front, standing in the gaps.
const FRONT_HAIR: Hair[] = ["ponytail", "short", "long", "buzz", "curly", "short"];
const FRONT_LIFT = [0, 4, -3, 2, -2, 3];
const FRONT: Person[] = FRONT_HAIR.map((hair, i) => ({
  x: r1(105 + i * 86),
  y: 166 + FRONT_LIFT[i],
  r: 18,
  half: 40,
  hair,
}));

export function TeamDrawing({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const rise = { yPercent: 0, autoAlpha: 1, duration: 0.9, ease: "back.out(1.6)" };
      const from = { yPercent: 45, autoAlpha: 0 };
      gsap
        .timeline({ delay: 0.3 })
        .fromTo("[data-row=back] [data-person]", from, { ...rise, stagger: { each: 0.06, from: "center" } })
        .fromTo("[data-row=front] [data-person]", from, { ...rise, stagger: { each: 0.06, from: "center" } }, 0.25);
    }, svg);
    return () => ctx.revert();
  }, []);

  const solid = "fill-page stroke-current [vector-effect:non-scaling-stroke]";

  const person = (p: Person) => {
    const behind = hairBehind(p);
    const top = hairOnTop(p);
    return (
      <g key={`${p.x}-${p.y}`} data-person>
        <path d={body(p)} className={solid} />
        {behind && <path d={behind} className={solid} />}
        <path d={circle(p.x, p.y, p.r)} className={solid} />
        {top && <path d={top} className={solid} />}
      </g>
    );
  };

  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox={`0 0 ${W} ${H}`}
      className={cn("block overflow-visible text-electric", className)}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    >
      <g data-row="back">{BACK.map(person)}</g>
      <g data-row="front">{FRONT.map(person)}</g>
    </svg>
  );
}
