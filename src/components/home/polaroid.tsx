import Image from "next/image";

import { cn } from "@/lib/utils";

type PolaroidProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  sizes: string;
  /** Photo shape; 4:3 unless the layout wants another. */
  aspect?: string;
  className?: string;
};

/** An event photo as an instant print: white frame, deeper at the bottom, with a caption. */
export function Polaroid({ src, alt, width, height, caption, sizes, aspect = "aspect-[4/3]", className }: PolaroidProps) {
  return (
    <figure
      className={cn(
        "rounded-[4px] bg-white p-2 pb-0 ring-1 ring-ink/5 shadow-[0_18px_40px_-12px_rgba(6,26,46,0.45),0_2px_6px_rgba(6,26,46,0.18)] lg:p-2.5 lg:pb-0",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        className={cn("h-auto w-full rounded-[2px] object-cover", aspect)}
      />
      <figcaption className="px-0.5 py-2.5 font-display text-[12px] leading-[1.2] text-ink/80 lg:py-3 lg:text-[13px]">
        {caption}
      </figcaption>
    </figure>
  );
}
