import { cn } from "@/lib/utils";

interface EventsHeaderProps {
  className?: string;
}

export function EventsHeader({ className }: EventsHeaderProps) {
  return (
    <header className={cn("flex flex-col items-center text-center", className)}>
      <h1 className="font-[family-name:var(--font-plus-jakarta)] text-3xl font-bold tracking-tight text-white sm:text-5xl md:text-[56px] md:leading-[1.15]">
        The Pulse of Progress
      </h1>
      <p className="mt-4 max-w-[680px] font-[family-name:var(--font-plus-jakarta)] text-[15px] leading-relaxed text-[#c4c7c8] sm:mt-5 sm:text-[17px]">
        A chronological legacy of technical excellence, fostering innovation and
        community growth through high-impact initiatives.
      </p>
    </header>
  );
}
