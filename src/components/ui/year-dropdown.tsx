"use client";

import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

interface YearDropdownProps {
  years: readonly string[];
  selectedYear: string;
  onSelectYear: (year: string) => void;
  className?: string;
  label?: string;
}

/**
 * Clean, pill-styled dropdown on the right side for filtering by year.
 */
export function YearDropdown({
  years,
  selectedYear,
  onSelectYear,
  className,
  label = "Year",
}: YearDropdownProps) {
  return (
    <div className={cn("flex items-center justify-end gap-2.5", className)}>
      <label htmlFor="year-select" className="text-[13.5px] font-medium text-ink/60">
        {label}
      </label>
      <div className="relative inline-flex items-center">
        <select
          id="year-select"
          value={selectedYear}
          onChange={(e) => onSelectYear(e.target.value)}
          aria-label={`Select ${label.toLowerCase()}`}
          className="cursor-pointer appearance-none rounded-full border border-ink/15 bg-white/80 py-1.5 pl-4 pr-9 font-display text-[14px] font-medium text-ink shadow-[0_2px_8px_-2px_rgba(0,0,0,0.06)] backdrop-blur-md transition-all hover:border-ink/35 hover:bg-white focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/20"
        >
          {years.map((y) => (
            <option key={y} value={y} className="bg-white text-ink py-1">
              {y}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 size-4 text-ink/50"
        />
      </div>
    </div>
  );
}
