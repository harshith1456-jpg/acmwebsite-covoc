import { cn } from "@/lib/utils";

/*
 * A tech seminar, seen from the back of the auditorium, in Brisko's line-art
 * style: curved rows of seats with the audience in them, the stage with a
 * speaker at the lectern, and the projector screen with code on the slide.
 * Every line draws itself in on scroll.
 */

const W = 1440;
const H = 690;
const MID = W / 2;

type Pt = { x: number; y: number };
const quad = (a: Pt, c: Pt, b: Pt, t: number): Pt => ({
  x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * c.x + t ** 2 * b.x,
  y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * c.y + t ** 2 * b.y,
});
const r1 = (n: number) => Math.round(n * 10) / 10;

/** Rows from the back (0) to the front, curving round the stage. */
const ROWS = Array.from({ length: 6 }, (_, i) => {
  const y = 392 + i * 34 + i * i * 5;
  const rise = 24 + i * 10;
  const half = 470 + i * 120;
  const seat = 30 + i * 7;
  const a = { x: MID - half, y: y - rise };
  const b = { x: MID + half, y: y - rise };
  const c = { x: MID, y: y + rise };
  // Seats every `seat` px along the curve, with a gap for the centre aisle.
  const count = Math.round((half * 2.05) / seat);
  const aisle = 34 + i * 9;
  const points = Array.from({ length: count + 1 }, (_, k) => quad(a, c, b, k / count));
  let d = "";
  const heads: { x: number; y: number; r: number }[] = [];
  for (let k = 0; k < count; k++) {
    const p = points[k];
    const q = points[k + 1];
    const mx = (p.x + q.x) / 2;
    if (Math.abs(mx - MID) < aisle) continue;
    const r = r1(Math.hypot(q.x - p.x, q.y - p.y) * 0.5);
    // Each seat back is a little hump; consecutive humps make the row.
    d += `M${r1(p.x)} ${r1(p.y)}A${r} ${r * 0.9} 0 0 1 ${r1(q.x)} ${r1(q.y)}`;
    // Most seats are taken. A fixed pattern, so it renders the same everywhere.
    if ((k * 7 + i * 3) % 10 < 7) {
      heads.push({ x: r1(mx), y: r1((p.y + q.y) / 2 - r * 1.55), r: r1(6.5 + i * 1.7) });
    }
  }
  return { d, heads };
});

// Stage: the platform, its front face, and its edge drawn heavier.
const STAGE = {
  top: "M408 300H1032L1110 330H330Z",
  face: "M330 330V348H1110V330",
  edge: "M318 330H1122",
};

const SCREEN = [
  "M546 34H894V250H546Z",
  "M558 46H882V238H558Z",
  "M566 34V4M874 34V4",
  // Slide: a title and some code
  "M582 76H708",
  "M582 108H748",
  "M604 132H812",
  "M626 180H846",
  "M604 204H736",
  "M582 228H640",
  // </> in the corner
  "M836 66L824 76L836 86M852 66L864 76L852 86M848 62L840 90",
];
const SLIDE_ACCENT = "M626 156H730";

const LECTERN = [
  "M416 256H484L478 318H422Z",
  "M426 256L434 242H468L476 256",
  "M450 268L462 280L450 292L438 280Z",
  // The speaker behind it
  "M428 256Q431 226 450 224Q469 226 472 256",
];
const SPEAKER_HEAD = { x: 450, y: 208, r: 13 };

export function AuditoriumDrawing({ className }: { className?: string }) {
  // Lines take the text colour; heads are filled with --hall-bg (the
  // section's background) so they cover the rows behind them.
  const line = "fill-none stroke-current [vector-effect:non-scaling-stroke]";
  const draw = { pathLength: 1, strokeDasharray: "1" } as const;
  return (
    <svg
      aria-hidden
      data-auditorium
      viewBox={`0 0 ${W} ${H}`}
      className={cn("block overflow-visible", className)}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    >
      <g data-draw="room">
        {[...SCREEN, STAGE.top, STAGE.face, ...LECTERN].map((d) => (
          <path key={d} d={d} {...draw} className={line} />
        ))}
        <circle cx={SPEAKER_HEAD.x} cy={SPEAKER_HEAD.y} r={SPEAKER_HEAD.r} {...draw} className={line} />
        <path d={SLIDE_ACCENT} {...draw} strokeWidth="2.5" className="fill-none stroke-current [vector-effect:non-scaling-stroke]" />
        <path d={STAGE.edge} {...draw} strokeWidth="3" className="fill-none stroke-current [vector-effect:non-scaling-stroke]" />
      </g>

      {/* Back rows first, so the heads in front cover the rows behind them */}
      {ROWS.map((row, i) => (
        <g key={i} data-draw="row">
          <path d={row.d} {...draw} className={line} />
          {row.heads.map((h) => (
            <circle
              key={`${h.x}-${h.y}`}
              data-head
              cx={h.x}
              cy={h.y}
              r={h.r}
              className="fill-[var(--hall-bg)] stroke-current [vector-effect:non-scaling-stroke]"
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
