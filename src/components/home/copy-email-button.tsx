"use client";

import { useEffect, useState } from "react";

import { Icon } from "@/components/home/icon";
import { cn } from "@/lib/utils";

/** Copies the address, for people who'd rather paste it into their own mail. */
export function CopyEmailButton({ email, className }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // No clipboard access: the address is right there to select.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex h-12 shrink-0 items-center gap-2 rounded-full border border-ink/15 px-5 font-display text-[15px] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white",
        className,
      )}
    >
      <Icon name={copied ? "check" : "copy"} className="size-4" />
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}
