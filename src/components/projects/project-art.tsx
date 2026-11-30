import type { ReactNode } from "react";

import { CERULEAN, GOLD, GOLD_SHADE, ICE, ICE_SHADE, INK, NAVY, SKY } from "@/lib/art-palette";
import { cn } from "@/lib/utils";

/*
 * A flat 2D illustration of each project's idea, in the hero stickers'
 * style: flat colours, a dark ink outline, set on a soft blue blob.
 * All are drawn on a 320 × 200 canvas.
 */

export type ProjectArtName = "attendance" | "mail" | "idcard" | "bill" | "certificate";

const line = { stroke: INK, strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** The soft shape every illustration sits on. */
const BLOB = "M38 118C26 62 92 22 166 28C236 34 298 58 290 118C282 172 204 190 146 184C86 178 48 168 38 118Z";

/** A QR code's corner square. */
const finder = (x: number, y: number, s: number) => (
  <g key={`${x}-${y}`}>
    <rect x={x} y={y} width={s} height={s} rx={3} fill={INK} />
    <rect x={x + s * 0.2} y={y + s * 0.2} width={s * 0.6} height={s * 0.6} rx={2} fill="#ffffff" />
    <rect x={x + s * 0.34} y={y + s * 0.34} width={s * 0.32} height={s * 0.32} rx={1.5} fill={INK} />
  </g>
);

/** A head and shoulders on a round ice-blue badge. */
const avatar = (cx: number, cy: number, r: number) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={ICE} {...line} strokeWidth={2} />
    <circle cx={cx} cy={cy - r * 0.22} r={r * 0.36} fill={NAVY} />
    <path d={`M${cx - r * 0.66} ${cy + r * 0.72}Q${cx} ${cy - r * 0.08} ${cx + r * 0.66} ${cy + r * 0.72}`} fill={NAVY} />
  </g>
);

/** A four-pointed sparkle. */
const sparkle = (x: number, y: number, s: number, fill = GOLD) => (
  <path
    key={`${x}-${y}`}
    d={`M${x} ${y - s}Q${x + s * 0.18} ${y - s * 0.18} ${x + s} ${y}Q${x + s * 0.18} ${y + s * 0.18} ${x} ${y + s}Q${x - s * 0.18} ${y + s * 0.18} ${x - s} ${y}Q${x - s * 0.18} ${y - s * 0.18} ${x} ${y - s}Z`}
    fill={fill}
    {...line}
    strokeWidth={1.8}
  />
);

const ART: Record<ProjectArtName, ReactNode> = {
  // A phone scanning the QR code on a student's ID card, and a tick
  attendance: (
    <>
      <g transform="rotate(-10 84 128)">
        <rect x="52" y="84" width="64" height="88" rx="9" fill="#ffffff" {...line} />
        <rect x="52" y="84" width="64" height="18" rx="9" fill={CERULEAN} {...line} />
        {avatar(84, 124, 13)}
        <rect x="70" y="146" width="28" height="18" rx="3" fill={ICE} {...line} strokeWidth={2} />
        <path d="M75 151H80M84 151H93M75 158H86M90 158H93" {...line} strokeWidth={2} />
      </g>
      <rect x="140" y="22" width="88" height="160" rx="16" fill={NAVY} {...line} />
      <rect x="148" y="36" width="72" height="128" rx="8" fill="#ffffff" {...line} strokeWidth={2} />
      <path d="M174 29H194" {...line} stroke={ICE} />
      {finder(158, 54, 22)}
      {finder(188, 54, 22)}
      {finder(158, 84, 22)}
      <path d="M190 86H196M202 86H208M190 96H200M206 96V106M190 106H196M196 140H174" {...line} strokeWidth={2.2} />
      <rect x="126" y="114" width="116" height="10" rx="5" fill={SKY} opacity={0.45} />
      <rect x="126" y="117" width="116" height="4" rx="2" fill={CERULEAN} />
      <circle cx="246" cy="44" r="17" fill={GOLD} {...line} />
      <path d="M238 44L244 50L255 38" {...line} strokeWidth={3} />
    </>
  ),

  // Envelopes flying out of a terminal
  mail: (
    <>
      <rect x="36" y="112" width="96" height="62" rx="8" fill={INK} {...line} />
      <circle cx="47" cy="122" r="2.5" fill={GOLD} />
      <circle cx="56" cy="122" r="2.5" fill={SKY} />
      <path d="M48 140L56 146L48 152" {...line} stroke={GOLD} />
      <path d="M64 152H96M50 164H84" {...line} stroke={ICE} strokeWidth={2.2} />
      <path d="M118 112Q132 70 168 64" {...line} stroke={NAVY} strokeDasharray="2 7" />
      <g transform="rotate(-8 214 82)">
        <rect x="160" y="46" width="112" height="74" rx="8" fill="#ffffff" {...line} />
        <path d="M162 50L216 90L270 50" fill={ICE} {...line} />
        <circle cx="216" cy="92" r="14" fill={CERULEAN} {...line} />
        <text x="216" y="97.5" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700" className="font-display">
          @
        </text>
      </g>
      <g transform="rotate(10 266 150)">
        <rect x="240" y="132" width="52" height="36" rx="5" fill={SKY} {...line} />
        <path d="M242 135L266 152L290 135" {...line} strokeWidth={2} />
      </g>
      <g transform="rotate(-14 98 46)">
        <rect x="76" y="30" width="44" height="30" rx="5" fill={ICE_SHADE} {...line} />
        <path d="M78 33L98 47L118 33" {...line} strokeWidth={2} />
      </g>
      <path d="M140 132H156M134 146H148" {...line} stroke={NAVY} />
      {sparkle(150, 30, 7)}
    </>
  ),

  // A stack of ACM ID cards, printed from one template
  idcard: (
    <>
      <rect x="112" y="40" width="156" height="104" rx="12" fill={SKY} {...line} transform="rotate(8 190 92)" />
      <rect x="98" y="48" width="156" height="104" rx="12" fill={ICE_SHADE} {...line} transform="rotate(3 176 100)" />
      <rect x="82" y="58" width="156" height="104" rx="12" fill="#ffffff" {...line} />
      <path d="M82 70Q82 58 94 58H226Q238 58 238 70V82H82Z" fill={CERULEAN} {...line} />
      <path d="M100 64L107 70L100 76L93 70Z" fill="#ffffff" />
      <path d="M116 70H160" {...line} stroke="#ffffff" />
      {avatar(118, 116, 22)}
      <path d="M154 104H218" {...line} />
      <path d="M154 120H204M154 136H190" {...line} stroke={NAVY} strokeWidth={2.2} opacity={0.55} />
      <rect x="190" y="132" width="34" height="20" rx="4" fill={GOLD} {...line} strokeWidth={2} />
      <path d="M200 26V50M186 30L194 44M214 30L206 44" {...line} stroke={NAVY} />
      {sparkle(58, 66, 8)}
      {sparkle(262, 166, 6, SKY)}
    </>
  ),

  // A spreadsheet of payers turning into a bill
  bill: (
    <>
      <rect x="32" y="44" width="116" height="104" rx="8" fill="#ffffff" {...line} />
      <path d="M32 52Q32 44 40 44H140Q148 44 148 52V66H32Z" fill={CERULEAN} {...line} />
      <path d="M32 86H148M32 106H148M32 126H148M70 66V148M110 66V148" {...line} strokeWidth={2} />
      <rect x="72" y="88" width="36" height="16" fill={GOLD} />
      <path d="M72 86H108V106H72Z" fill="none" {...line} strokeWidth={2} />
      <path d="M156 100Q170 84 186 96" {...line} stroke={NAVY} />
      <path d="M180 88L187 96L178 101" {...line} stroke={NAVY} />
      <path
        d="M192 24H278V170l-10.75 -9l-10.75 9l-10.75 -9l-10.75 9l-10.75 -9l-10.75 9l-10.75 -9l-10.75 9Z"
        fill="#ffffff"
        {...line}
      />
      <rect x="204" y="36" width="62" height="12" rx="6" fill={ICE} {...line} strokeWidth={2} />
      <path d="M206 66H262M206 82H250M206 98H258M206 114H240" {...line} stroke={NAVY} strokeWidth={2.2} opacity={0.55} />
      <path d="M206 134H262" {...line} />
      <circle cx="246" cy="150" r="12" fill={GOLD} {...line} strokeWidth={2} />
      <text x="246" y="155" textAnchor="middle" fill={INK} fontSize="14" fontWeight="700" className="font-display">
        ₹
      </text>
    </>
  ),

  // A certificate with a gold seal and ribbons
  certificate: (
    <>
      <rect x="70" y="40" width="200" height="132" rx="6" fill={ICE_SHADE} {...line} transform="rotate(-5 170 106)" />
      <rect x="56" y="30" width="200" height="132" rx="6" fill="#ffffff" {...line} />
      <rect x="66" y="40" width="180" height="112" rx="3" fill="none" stroke={NAVY} strokeWidth={1.6} />
      <path d="M112 60H200" {...line} />
      <path d="M92 76H220" {...line} stroke={NAVY} strokeWidth={2} opacity={0.45} />
      <path d="M100 100H212" {...line} stroke={CERULEAN} strokeWidth={4} />
      <path d="M96 120H200M110 134H170" {...line} stroke={NAVY} strokeWidth={2} opacity={0.45} />
      <path d="M210 150L202 186L214 178L220 190L226 154" fill={CERULEAN} {...line} />
      <path d="M232 150L238 186L226 178L220 190L216 154" fill={NAVY} {...line} />
      <circle cx="220" cy="146" r="20" fill={GOLD} {...line} />
      <circle cx="220" cy="146" r="12" fill={GOLD_SHADE} {...line} strokeWidth={2} />
      {sparkle(48, 54, 8)}
      {sparkle(270, 30, 7, SKY)}
      {sparkle(282, 120, 5)}
    </>
  ),
};

export function ProjectArt({ name, className }: { name: ProjectArtName; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 320 200" className={cn("block overflow-visible", className)}>
      <path d={BLOB} fill={CERULEAN} opacity={0.22} />
      {ART[name]}
    </svg>
  );
}
