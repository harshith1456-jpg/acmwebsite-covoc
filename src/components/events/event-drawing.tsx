import { cn } from "@/lib/utils";

/*
 * A small, minimal line drawing for each event, in the same style as the
 * auditorium on the home page: a few thin strokes, every corner and tip
 * rounded, and one accent that turns blue while the event is on screen.
 * All are drawn on a 320 × 280 canvas.
 */

export type DrawingName = "webathon" | "query" | "ai" | "ctf" | "bracket" | "snowman" | "trophy";

type Part = { d: string; kind?: "line" | "accent" | "cover" };
type Vec = [number, number];

const r1 = (n: number) => Math.round(n * 10) / 10;
const pt = ([x, y]: Vec) => `${r1(x)} ${r1(y)}`;
const rad = (deg: number) => (deg * Math.PI) / 180;
const toward = (from: Vec, to: Vec, d: number): Vec => {
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const k = Math.min(d, len / 2) / len;
  return [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k];
};

const circle = (cx: number, cy: number, r: number) =>
  `M${pt([cx - r, cy])}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;

/** A closed shape through `points` with every corner rounded off by `d`. */
const roundShape = (points: Vec[], d: number) => {
  const n = points.length;
  let path = "";
  points.forEach((v, i) => {
    const a = toward(v, points[(i - 1 + n) % n], d);
    const b = toward(v, points[(i + 1) % n], d);
    path += `${i ? "L" : "M"}${pt(a)}Q${pt(v)} ${pt(b)}`;
  });
  return path + "Z";
};

/** An open line through `points` with its bends rounded off by `d`. */
const roundLine = (points: Vec[], d: number) => {
  let path = `M${pt(points[0])}`;
  for (let i = 1; i < points.length - 1; i++) {
    path += `L${pt(toward(points[i], points[i - 1], d))}Q${pt(points[i])} ${pt(toward(points[i], points[i + 1], d))}`;
  }
  return path + `L${pt(points[points.length - 1])}`;
};

const rect = (x: number, y: number, w: number, h: number): Vec[] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];

/** The points of an n-pointed star, outer radius R and inner radius r. */
const starPoints = (cx: number, cy: number, R: number, r: number, n: number): Vec[] =>
  Array.from({ length: n * 2 }, (_, k) => {
    const a = rad(-90 + (k * 180) / n);
    const len = k % 2 ? r : R;
    return [cx + Math.cos(a) * len, cy + Math.sin(a) * len];
  });

const DRAWINGS: Record<DrawingName, Part[]> = {
  // A browser window with </> in it
  webathon: [
    { d: roundShape(rect(64, 70, 192, 140), 16) },
    { d: "M64 100H256" + circle(84, 85, 4) + circle(98, 85, 4) + circle(112, 85, 4) },
    {
      d:
        roundLine([[142, 128], [126, 144], [142, 160]], 6) +
        roundLine([[178, 128], [194, 144], [178, 160]], 6) +
        "M166 124L154 164",
      kind: "accent",
    },
  ],

  // A database, and a small magnifying glass
  query: [
    { d: "M100 84A60 14 0 1 0 220 84A60 14 0 1 0 100 84" },
    { d: "M100 84V188M220 84V188M100 136A60 14 0 0 0 220 136M100 188A60 14 0 0 0 220 188" },
    { d: circle(222, 184, 22), kind: "cover" },
    { d: "M238 200L258 220", kind: "accent" },
  ],

  // A spark of AI
  ai: [
    { d: roundShape(starPoints(150, 146, 56, 17, 4), 8), kind: "accent" },
    { d: roundShape(starPoints(216, 86, 15, 4.5, 4), 2.5) },
  ],

  // A padlock, and the flag that was captured
  ctf: [
    { d: "M102 128V108Q102 80 128 80Q154 80 154 108V128" },
    { d: roundShape(rect(84, 128, 88, 76), 14) },
    { d: circle(128, 160, 7) + "M128 167V182" },
    { d: "M206 72V204" },
    { d: "M206 78Q218 70 230 77Q241 84 252 78V104Q241 110 230 103Q218 96 206 104", kind: "accent" },
  ],

  // A knockout bracket, four players down to the winner's crown
  bracket: [
    { d: [70, 110, 170, 210].map((y) => circle(62, y, 4)).join("") },
    {
      d:
        roundLine([[70, 70], [110, 70], [110, 110], [70, 110]], 8) +
        roundLine([[70, 170], [110, 170], [110, 210], [70, 210]], 8) +
        roundLine([[110, 90], [150, 90], [150, 190], [110, 190]], 8) +
        "M150 140H194",
    },
    { d: roundShape([[204, 160], [204, 124], [218, 140], [230, 118], [242, 140], [256, 124], [256, 160]], 4), kind: "accent" },
  ],

  // A snowman in a scarf with </> on his front, snow falling round him
  snowman: [
    { d: "M96 222H224" },
    { d: circle(160, 180, 42) },
    { d: circle(160, 112, 26), kind: "cover" },
    { d: circle(151, 106, 2.5) + circle(169, 106, 2.5) + roundShape([[160, 113], [176, 117], [160, 120]], 2) },
    { d: "M137 135Q160 147 183 135" + "M121 168L94 146M102 153L98 140" + "M199 168L226 146M218 153L222 140" },
    { d: roundShape([[170, 141], [180, 139], [184, 162], [174, 164]], 3), kind: "cover" },
    {
      d: [[100, 92], [226, 84], [214, 116], [106, 124], [246, 160], [78, 172], [198, 62], [124, 64]]
        .map(([x, y]) => circle(x, y, 2.5))
        .join(""),
    },
    {
      d:
        roundLine([[151, 172], [143, 180], [151, 188]], 3) +
        roundLine([[169, 172], [177, 180], [169, 188]], 3) +
        "M163 169L157 191",
      kind: "accent",
    },
  ],

  // A trophy with a star on it
  trophy: [
    { d: "M131 80H189Q196 80 196 87V112Q196 150 160 154Q124 150 124 112V87Q124 80 131 80Z" },
    { d: "M124 92H110Q100 92 102 106Q106 122 126 126M196 92H210Q220 92 218 106Q214 122 194 126" },
    { d: "M160 154V184" + roundShape(rect(136, 184, 48, 16), 5) },
    { d: roundShape(starPoints(160, 113, 14, 6.5, 5), 2.5), kind: "accent" },
  ],
};

export function EventDrawing({
  name,
  active = false,
  onDark = false,
  className,
}: {
  name: DrawingName;
  active?: boolean;
  /** On a dark ground: the fills that hide lines behind them take its colour. */
  onDark?: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      data-drawing
      viewBox="0 0 320 280"
      className={cn("block overflow-visible text-ink", className)}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {DRAWINGS[name].map(({ d, kind = "line" }) => (
        <path
          key={d}
          d={d}
          strokeWidth={kind === "accent" ? 2.75 : 2}
          className={cn(
            "[vector-effect:non-scaling-stroke]",
            kind === "cover" && (onDark ? "fill-base" : "fill-page"),
            kind === "accent" ? "transition-[stroke] duration-500" : "stroke-current",
            kind === "accent" && (active ? "stroke-electric" : "stroke-current"),
          )}
        />
      ))}
    </svg>
  );
}
