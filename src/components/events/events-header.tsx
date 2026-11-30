import { cn } from "@/lib/utils";
import { TITLE } from "@/lib/type";

/**
 * The page's opening: its name, big, over two lines, and what it holds,
 * set to the right of the second line on wide screens.
 */
export function EventsHeader({ className }: { className?: string }) {
  return (
    <header className={cn("relative mx-auto max-w-[var(--site-w,1440px)] px-5 md:px-10 lg:px-[60px]", className)}>
      <h1
        data-enter-load="lines"
        className={cn(TITLE, "text-ink")}
      >
        <span className="block">The pulse of</span>
        <span className="block">progress</span>
      </h1>
      {/* Beside "progress" on wide screens, sitting on its baseline; the line is
          short, so there's room. Below the title on smaller ones. */}
      <p
        data-enter-load="rise"
        className="mt-6 max-w-[52ch] text-[17px] leading-[1.6] text-ink/80 lg:mt-8 lg:text-[19px] xl:absolute xl:bottom-[min(2.4vw,38px)] xl:right-[60px] xl:mt-0 xl:max-w-[680px] xl:text-right xl:text-balance"
      >
        A chronological legacy of technical excellence, fostering innovation and community growth through high-impact
        initiatives.
      </p>
    </header>
  );
}
