"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { homeAssets } from "@/components/home/assets";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/home", label: "HOME" },
  { href: "/events", label: "EVENTS" },
  { href: "/home#gallery", label: "GALLERY" },
  { href: "/home#team", label: "TEAM" },
  { href: "/home#projects", label: "PROJECTS" },
] as const;

export function SiteNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full bg-gradient-to-b from-black via-black/70 to-transparent">
      <nav
        aria-label="Primary"
        className="relative mx-auto flex h-[75px] w-full max-w-[1440px] items-center px-5 md:px-20"
      >
        <Link href="/home" className="relative size-[50px] shrink-0 overflow-hidden">
          <Image
            src={homeAssets.logoNav}
            alt="ACM VNRVJIET"
            fill
            className="object-cover"
            sizes="50px"
            priority
          />
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="font-[family-name:var(--font-plus-jakarta)] text-[14.46px] tracking-[0.723px] text-[#f9f8ff] transition-opacity hover:opacity-80"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-3">
          <Link
            href="/home#contact"
            className="hidden h-8 w-[130px] items-center justify-center gap-1.5 rounded-[48px] bg-white px-6 text-[12px] font-bold tracking-[0.7px] text-black md:inline-flex"
          >
            Join Chapter
            <span className="relative size-[14px] overflow-hidden">
              <Image
                src={homeAssets.iconArrow}
                alt=""
                width={14}
                height={14}
                className="size-full rotate-[135deg] object-contain"
              />
            </span>
          </Link>

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 text-white md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Toggle menu</span>
            <span aria-hidden className="flex flex-col gap-1.5">
              <span className={cn("h-0.5 w-5 bg-white transition", open && "translate-y-2 rotate-45")} />
              <span className={cn("h-0.5 w-5 bg-white transition", open && "opacity-0")} />
              <span className={cn("h-0.5 w-5 bg-white transition", open && "-translate-y-2 -rotate-45")} />
            </span>
          </button>
        </div>
      </nav>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-white/10 bg-[#051424]/95 px-5 py-4 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="font-[family-name:var(--font-plus-jakarta)] text-sm tracking-[0.7px] text-[#f9f8ff]"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/home#contact"
                className="inline-flex h-10 items-center justify-center rounded-full bg-white px-6 text-xs font-bold tracking-[0.7px] text-black"
                onClick={() => setOpen(false)}
              >
                Join Chapter
              </Link>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
