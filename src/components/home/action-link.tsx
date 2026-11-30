import Link from "next/link";

import { Icon } from "@/components/home/icon";
import { cn } from "@/lib/utils";

/**
 * solid: navy, the main action on the white page. outline: the quieter one
 * beside it. outlineLight: the quieter one on a dark ground. white: for
 * blue bands, the film or a photo.
 */
type Tone = "solid" | "blue" | "outline" | "outlineLight" | "white";

const TONES: Record<Tone, string> = {
  solid: "bg-ink text-white",
  blue: "bg-pop-blue text-white",
  outline: "border border-ink/25 bg-transparent text-ink hover:border-ink hover:text-white focus-visible:text-white",
  outlineLight:
    "border border-white/40 bg-transparent text-white hover:border-white hover:text-ink focus-visible:text-ink",
  white: "bg-white text-ink hover:text-white focus-visible:text-white",
};

/**
 * The colour that sweeps across on hover. The white button turns ACM blue
 * with a white label: the deeper blue, so white text stays readable on it.
 */
const FILLS: Record<Tone, string> = {
  solid: "bg-pop-blue",
  blue: "bg-ink",
  outline: "bg-ink",
  outlineLight: "bg-white",
  white: "bg-pop-blue",
};

// Round arrow badge for the chip style, contrasting with each tone.
const CHIPS: Record<Tone, string> = {
  solid: "bg-white text-ink",
  blue: "bg-white text-pop-blue",
  outline: "bg-ink text-white group-hover:bg-white group-hover:text-ink",
  outlineLight: "bg-white text-ink group-hover:bg-ink group-hover:text-white",
  white: "bg-ink text-white",
};

type DataAttributes = { [key: `data-${string}`]: string | undefined };

type ActionLinkProps = DataAttributes & {
  href: string;
  children: string;
  tone?: Tone;
  arrow?: boolean;
  /** Put the arrow in a round badge at the end of the pill. */
  chip?: boolean;
  external?: boolean;
  className?: string;
  size?: "md" | "lg";
  onClick?: () => void;
};

/**
 * Pill button. On hover (or keyboard focus) a fill sweeps in from the left,
 * and on the way out it carries on off to the right, so it always moves the
 * way you read. The arrow slides out ahead and a fresh one slides in behind.
 */
export function ActionLink({
  href,
  children,
  tone = "solid",
  arrow = true,
  chip = false,
  external,
  className,
  size = "md",
  onClick,
  ...data
}: ActionLinkProps) {
  const classes = cn(
    "group relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full font-display leading-none transition-[color,border-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
    size === "md" ? "h-[52px] text-[16px]" : "h-[60px] text-[18px]",
    chip ? (size === "md" ? "gap-4 pl-6 pr-1.5" : "gap-5 pl-8 pr-2") : size === "md" ? "px-6" : "px-8",
    TONES[tone],
    className,
  );

  // Out to the right, in from the left: the outgoing arrow leads, the new
  // one follows a beat behind.
  const arrowSwap = (
    <span className="relative inline-flex size-[18px] shrink-0 overflow-hidden">
      <Icon
        name="arrowRight"
        className="size-[18px] transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-x-[130%] group-focus-visible:translate-x-[130%] motion-reduce:transition-none"
      />
      <Icon
        name="arrowRight"
        className="absolute inset-0 size-[18px] -translate-x-[130%] transition-transform delay-100 duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none"
      />
    </span>
  );

  const inner = (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 origin-right scale-x-0 rounded-[inherit] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100 motion-reduce:transition-none",
          FILLS[tone],
        )}
      />
      <span>{children}</span>
      {arrow && chip ? (
        <span
          className={cn(
            "inline-flex shrink-0 items-center justify-center rounded-full transition-colors duration-300",
            size === "md" ? "size-10" : "size-12",
            CHIPS[tone],
          )}
        >
          {arrowSwap}
        </span>
      ) : arrow ? (
        arrowSwap
      ) : null}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} onClick={onClick} {...data}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} onClick={onClick} {...data}>
      {inner}
    </Link>
  );
}
