import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  align = "left",
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <p
        className={cn(
          "font-[family-name:var(--font-plus-jakarta)] text-[14px] font-medium uppercase leading-5 tracking-[1.4px] text-[var(--acm-muted)]",
          align === "center" && "text-center",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-[family-name:var(--font-plus-jakarta)] text-[40px] font-semibold leading-[1.1] text-white md:text-[64px] md:leading-[68px]",
          titleClassName,
        )}
      >
        {title}
      </h2>
    </div>
  );
}
