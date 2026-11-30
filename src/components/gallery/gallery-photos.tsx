"use client";

import Image from "next/image";
import { useMemo, useState, useSyncExternalStore, type PointerEvent } from "react";

import { GalleryLightbox } from "@/components/gallery/gallery-lightbox";
import {
  GALLERY_COPY,
  GALLERY_KINDS,
  GALLERY_PHOTOS,
  gallerySrc,
  type GalleryKind,
  type GalleryPhoto,
} from "@/constants/gallery";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { TITLE } from "@/lib/type";

const FILTERS = [
  { id: null, label: "All", count: GALLERY_PHOTOS.length },
  ...GALLERY_KINDS.map((kind) => ({
    id: kind.id,
    label: kind.label,
    count: GALLERY_PHOTOS.filter((photo) => photo.kind === kind.id).length,
  })),
];

/** Two columns on phones, three from tablets up. */
const WIDE = "(min-width: 768px)";
const readColumns = () => (window.matchMedia(WIDE).matches ? 3 : 2);
const subscribeColumns = (onChange: () => void) => {
  const list = window.matchMedia(WIDE);
  list.addEventListener("change", onChange);
  return () => list.removeEventListener("change", onChange);
};

/**
 * Masonry by hand: each photo goes to the column that is shortest so far,
 * keeping its place in the list for the lightbox. (CSS columns would be
 * simpler, but browsers draw 3D-transformed items in them wrongly, and the
 * tilt needs 3D.)
 */
function stack(photos: readonly GalleryPhoto[], columns: number) {
  const heights = Array.from({ length: columns }, () => 0);
  const stacks = Array.from({ length: columns }, () => [] as { photo: GalleryPhoto; index: number }[]);
  photos.forEach((photo, index) => {
    const shortest = heights.indexOf(Math.min(...heights));
    stacks[shortest].push({ photo, index });
    heights[shortest] += photo.height / photo.width;
  });
  return stacks;
}

/**
 * Column widths that make every column end on the same line. A column's
 * height is its width times the sum of its photos' height/width, plus a gap
 * between each photo, so solving for equal heights gives each width as a
 * share of the row plus or minus a few gaps. --g is the gap. Photos keep
 * their shape; the columns just come out a few percent wider or narrower.
 */
function columnWidths(stacks: ReturnType<typeof stack>) {
  const filled = stacks.filter((column) => column.length > 0);
  if (filled.length < 2) return stacks.map(() => undefined);
  const tall = stacks.map((column) => column.reduce((sum, { photo }) => sum + photo.height / photo.width, 0));
  const gaps = stacks.map((column) => Math.max(0, column.length - 1));
  const inverse = tall.reduce((sum, t) => (t > 0 ? sum + 1 / t : sum), 0);
  const spread = tall.reduce((sum, t, i) => (t > 0 ? sum + gaps[i] / t : sum), 0);
  return stacks.map((column, i) => {
    if (tall[i] === 0) return undefined;
    const share = 1 / tall[i] / inverse;
    const offset = (spread / inverse - gaps[i]) / tall[i];
    const width = `calc(${share.toFixed(5)} * (100% - var(--g) * ${stacks.length - 1}) + var(--g) * ${offset.toFixed(5)})`;
    return { flex: `0 0 ${width}`, width };
  });
}

/** How far a photo leans towards the pointer at its edge, in degrees. */
const TILT = 7;

const tileOf = (event: PointerEvent) => (event.target as HTMLElement).closest<HTMLElement>("[data-tile]");

/** A photo leans towards the pointer as it moves across, and lifts a little. */
function lean(event: PointerEvent) {
  if (event.pointerType !== "mouse" || prefersReducedMotion()) return;
  const tile = tileOf(event);
  if (!tile) return;
  const box = tile.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  gsap.to(tile, {
    rotationY: x * TILT * 2,
    rotationX: -y * TILT * 2,
    scale: 1.04,
    transformPerspective: 900,
    duration: 0.5,
    ease: "power3.out",
    overwrite: "auto",
  });
}

/** It settles back once the pointer leaves it. */
function settle(event: PointerEvent) {
  const tile = tileOf(event);
  if (!tile || tile.contains(event.relatedTarget as Node | null)) return;
  gsap.to(tile, { rotationX: 0, rotationY: 0, scale: 1, duration: 0.8, ease: "elastic.out(1, 0.6)", overwrite: "auto" });
}

/**
 * Only the photos, each at its own shape (never cropped), in rounded
 * masonry columns. A photo leans towards the pointer and lifts; clicking
 * opens it full screen with its caption, and the lightbox steps through the
 * photos in view.
 */
export function GalleryPhotos({ className }: { className?: string }) {
  const [kind, setKind] = useState<GalleryKind | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const photos = kind ? GALLERY_PHOTOS.filter((photo) => photo.kind === kind) : GALLERY_PHOTOS;
  const columns = useSyncExternalStore(subscribeColumns, readColumns, () => 3);
  const stacks = useMemo(() => stack(photos, columns), [photos, columns]);
  const widths = useMemo(() => columnWidths(stacks), [stacks]);

  return (
    <div className={cn("mx-auto max-w-[var(--site-w,1440px)] px-5 md:px-10 lg:px-[60px]", className)}>
      <div className="flex flex-col gap-4 pb-6 lg:pb-8 xl:flex-row xl:items-end xl:justify-between">
        <h1
          data-enter-load="lines"
          className={cn(TITLE, "text-ink")}
        >
          {GALLERY_COPY.heading}
        </h1>
        <div data-enter-load="rise" role="group" aria-label="Show photos from" className="flex flex-wrap gap-1.5 xl:justify-end">
          {FILTERS.map((option) => {
            const on = option.id === kind;
            return (
              <button
                key={option.id ?? "all"}
                type="button"
                aria-pressed={on}
                onClick={() => setKind(option.id)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-[14px] outline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-ink",
                  on ? "border-electric bg-electric text-white" : "border-ink/16 text-ink/80 hover:border-ink/40 hover:text-ink",
                )}
              >
                {option.label}
                <span className={cn("ml-1.5 tabular-nums", on ? "text-white/75" : "text-ink/58")}>{option.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        data-enter-load="rise"
        role="group"
        aria-label="Photos"
        onPointerMove={lean}
        onPointerOut={settle}
        className="flex items-start gap-[var(--g)] [--g:12px] lg:[--g:20px]"
      >
        {stacks.map((column, c) => (
          <ul key={c} className="flex min-w-0 flex-1 flex-col gap-[var(--g)]" style={widths[c]}>
            {column.map(({ photo, index }) => (
              <li key={photo.slug} className="relative hover:z-10">
                <button
                  type="button"
                  data-tile
                  aria-haspopup="dialog"
                  aria-label={`${photo.caption}: open full screen`}
                  onClick={() => setOpenIndex(index)}
                  className="relative block w-full cursor-zoom-in overflow-hidden rounded-lg bg-mist shadow-[0_0_0_rgba(12,42,71,0)] outline-offset-4 transition-shadow duration-500 will-change-transform hover:shadow-[0_28px_60px_-16px_rgba(12,42,71,0.35)] focus-visible:outline-2 focus-visible:outline-ink lg:rounded-[11px]"
                >
                  <Image
                    src={gallerySrc(photo.slug)}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 1440px) 440px, (min-width: 768px) 32vw, 48vw"
                    className="block h-auto w-full"
                  />
                </button>
              </li>
            ))}
          </ul>
        ))}
      </div>

      <GalleryLightbox photos={photos} index={openIndex} onIndexChange={setOpenIndex} />
    </div>
  );
}
