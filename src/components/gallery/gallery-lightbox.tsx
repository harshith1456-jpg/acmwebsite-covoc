"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";

import { Icon } from "@/components/home/icon";
import { getLenis } from "@/components/motion/smooth-scroll";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { gallerySrc, type GalleryPhoto } from "@/constants/gallery";
import { cn } from "@/lib/utils";

/** How far a finger has to travel sideways to count as a swipe, in px. */
const SWIPE = 50;

const CONTROL =
  "size-11 rounded-full border-white/25 bg-transparent text-white hover:border-white/60 hover:bg-white/10 hover:text-white focus-visible:border-white focus-visible:ring-white/30 dark:bg-transparent";

type GalleryLightboxProps = {
  photos: readonly GalleryPhoto[];
  /** The photo on show, or null when the lightbox is closed. */
  index: number | null;
  onIndexChange: (index: number | null) => void;
};

/**
 * One photo at a time, as big as the screen allows, with its caption. The
 * arrow keys, the buttons and a sideways swipe move through the photos in
 * view; Escape or the close button puts you back where you were.
 */
export function GalleryLightbox({ photos, index, onIndexChange }: GalleryLightboxProps) {
  const open = index !== null;
  // Keep the last photo while the lightbox fades out.
  const [shownIndex, setShownIndex] = useState(0);
  if (index !== null && index !== shownIndex) setShownIndex(index);
  const photo = photos[index ?? shownIndex] ?? photos[0];
  const position = (index ?? shownIndex) + 1;
  const touchX = useRef<number | null>(null);

  // The page's smooth scrolling would otherwise keep moving the page behind.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    return () => lenis?.start();
  }, [open]);

  if (!photo) return null;

  const step = (by: number) => {
    if (index === null) return;
    onIndexChange((index + by + photos.length) % photos.length);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const onTouchStart = (event: TouchEvent) => {
    touchX.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: TouchEvent) => {
    const start = touchX.current;
    const end = event.changedTouches[0]?.clientX;
    touchX.current = null;
    if (start === null || end === undefined || Math.abs(end - start) < SWIPE) return;
    step(end < start ? 1 : -1);
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onIndexChange(null)}>
      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-base/95 duration-200 supports-backdrop-filter:backdrop-blur-sm"
        className="inset-0 top-0 left-0 flex h-[100svh] w-full max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none bg-transparent p-0 text-white ring-0 duration-200 sm:max-w-none data-open:zoom-in-100 data-closed:zoom-out-100"
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <DialogClose
          render={<Button variant="outline" size="icon" className={cn(CONTROL, "absolute right-5 top-4 z-10 md:right-10 lg:right-[60px] lg:top-6")} />}
        >
          <Icon name="close" />
          <span className="sr-only">Close</span>
        </DialogClose>

        <div className="relative min-h-0 flex-1 px-5 pt-20 md:px-10 lg:px-[60px] lg:pt-24">
          <div className="relative size-full">
            <Image
              key={photo.slug}
              src={gallerySrc(photo.slug)}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 85vw, 100vw"
              className="object-contain animate-in fade-in-0 duration-300"
            />
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-[var(--site-w,1440px)] items-center gap-4 px-5 py-5 md:px-10 lg:px-[60px] lg:py-7">
          <div className="min-w-0 flex-1">
            <DialogTitle className="text-[16px] font-normal leading-[1.4] text-white lg:text-[18px]">{photo.caption}</DialogTitle>
            <DialogDescription className="mt-1 text-[13px] tabular-nums text-white/55 lg:text-[14px]">
              {position} of {photos.length}
            </DialogDescription>
          </div>
          {photos.length > 1 && (
            <div className="flex shrink-0 gap-2">
              <Button variant="outline" size="icon" className={CONTROL} onClick={() => step(-1)}>
                <Icon name="arrowLeft" />
                <span className="sr-only">Previous photo</span>
              </Button>
              <Button variant="outline" size="icon" className={CONTROL} onClick={() => step(1)}>
                <Icon name="arrowRight" />
                <span className="sr-only">Next photo</span>
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
