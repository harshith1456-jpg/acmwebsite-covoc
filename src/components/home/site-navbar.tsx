"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { ActionLink } from "@/components/home/action-link";
import { homeAssets } from "@/components/home/assets";
import { Icon } from "@/components/home/icon";
import { NAV_LINKS } from "@/constants/navigation";
import { ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const NAV_HEIGHT = 72;

/** Blur strength and where (as % of the blurred area's height) each layer has faded out. */
const GLASS_LAYERS = [
  { blur: 1.5, fadeAt: 100 },
  { blur: 3, fadeAt: 86 },
  { blur: 6, fadeAt: 72 },
  { blur: 11, fadeAt: 58 },
  { blur: 18, fadeAt: 46 },
] as const;

/** Over the film: white, with a soft dark halo while the frames behind are busy. */
const ON_FILM =
  "[html[data-hero-tone=dark]_&]:text-white [html[data-hero-tone=busy]_&]:text-white [html[data-hero-tone=dark]_&]:[text-shadow:0_1px_10px_rgba(0,0,0,0.35)] [html[data-hero-tone=busy]_&]:[text-shadow:0_0_1px_rgba(0,0,0,0.9),0_0_6px_rgba(0,0,0,0.75),0_0_18px_rgba(0,0,0,0.85),0_0_32px_rgba(0,0,0,0.5)]";

const ITEM_TONE = "transition-[color,text-shadow] duration-300";

export function SiteNavbar() {
  const [open, setOpen] = useState(false);
  const [glass, setGlass] = useState(false);
  const [onBlue, setOnBlue] = useState(false);

  // Blur behind the bar once the page has scrolled past the film. On the home page
  // that's when the element marked data-nav-glass-from reaches the bar;
  // elsewhere, as soon as the page scrolls at all.
  useEffect(() => {
    const marker = document.querySelector<HTMLElement>("[data-nav-glass-from]");
    // Blur from this point on, all the way down; off again above it.
    const trigger = ScrollTrigger.create({
      trigger: marker ?? document.body,
      start: marker ? `top ${NAV_HEIGHT}px` : "top -8px",
      onEnter: () => setGlass(true),
      onLeaveBack: () => setGlass(false),
    });
    // Pick up the right state if the page loads already scrolled down.
    const raf = requestAnimationFrame(() => setGlass(trigger.progress > 0 || trigger.isActive));
    return () => {
      cancelAnimationFrame(raf);
      trigger.kill();
    };
  }, []);

  // White over the blue bands (sections marked data-nav-blue), navy elsewhere.
  useEffect(() => {
    const bands = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-blue]"));
    const middle = `${NAV_HEIGHT / 2}px`;
    let triggers: Array<ReturnType<typeof ScrollTrigger.create>> = [];
    triggers = bands.map((band) =>
      ScrollTrigger.create({
        trigger: band,
        start: `top ${middle}`,
        end: `bottom ${middle}`,
        onToggle: () => setOnBlue(triggers.some((t) => t.isActive)),
      }),
    );
    const raf = requestAnimationFrame(() => setOnBlue(triggers.some((t) => t.isActive)));
    return () => {
      cancelAnimationFrame(raf);
      triggers.forEach((t) => t.kill());
    };
  }, []);

  // Lock the page behind the full-screen mobile menu.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50",
        // Navy on the white page, white over a blue band. While the hero film
        // fills the space behind the bar, the hero sets data-hero-tone on
        // <html> to match the frame there, and the bar turns white over dark
        // frames.
        open ? "bg-page text-ink" : cn("bg-transparent text-ink", onBlue && "text-white", ON_FILM),
      )}
    >
      {/* Plain blur, no tint: several blur layers, each fading out a little
          sooner than the one under it, so the blur thins smoothly from the
          top down to nothing, with no edge. */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-[128px] transition-opacity duration-500",
          glass && !open ? "opacity-100" : "opacity-0",
        )}
      >
        {GLASS_LAYERS.map(({ blur, fadeAt }) => (
          <div
            key={blur}
            className="absolute inset-0"
            style={{
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              maskImage: `linear-gradient(to bottom, #000 ${fadeAt * 0.35}%, transparent ${fadeAt}%)`,
              WebkitMaskImage: `linear-gradient(to bottom, #000 ${fadeAt * 0.35}%, transparent ${fadeAt}%)`,
            }}
          />
        ))}
      </div>
      <nav
        aria-label="Primary"
        className={cn(
          // Laptops: logo at the left, the links centred in the bar, the
          // action at the right (two equal side columns keep the middle centred).
          "relative mx-auto flex h-[72px] w-full max-w-[var(--site-w,1440px)] items-center px-5 md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6 lg:px-[60px]",
        )}
      >
        <Link href="/home" className="flex shrink-0 items-center gap-3 lg:justify-self-start" onClick={() => setOpen(false)}>
          <span className="relative size-10 overflow-hidden [html[data-hero-tone=busy]_&]:[filter:drop-shadow(0_0_8px_rgba(0,0,0,0.6))]">
            <Image src={homeAssets.logoNav} alt="" fill sizes="40px" className="object-cover" priority />
          </span>
          <span className={cn("whitespace-nowrap font-display font-semibold text-[20px] tracking-[-0.02em] md:text-[22px]", ITEM_TONE)}>
            ACM VNRVJIET
          </span>
        </Link>

        <ul data-nav-links className="hidden items-center gap-4 lg:flex lg:justify-self-center xl:gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={cn("font-display text-[16px] hover:opacity-70", ITEM_TONE)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <ActionLink
          href="https://aspireup.ai/organization/acm-vnrvjiet/event/100199"
          external
          data-nav-cta=""
          tone={onBlue ? "white" : "blue"}
          className="hidden h-11 lg:justify-self-end lg:px-5 xl:px-6 transition-[background-color,color,box-shadow] duration-300 [text-shadow:none] [html[data-hero-tone=busy]_&]:bg-white [html[data-hero-tone=busy]_&]:text-ink [html[data-hero-tone=busy]_&]:shadow-[0_2px_16px_rgba(0,0,0,0.35)] [html[data-hero-tone=dark]_&]:bg-white [html[data-hero-tone=dark]_&]:text-ink lg:inline-flex"
        >
          Join the chapter
        </ActionLink>

        <button
          type="button"
          className={cn(
            "ml-auto inline-flex size-11 items-center justify-center rounded-full lg:hidden",
            ITEM_TONE,
            !open && "[html[data-hero-tone=busy]_&]:[filter:drop-shadow(0_0_1px_rgba(0,0,0,0.9))_drop-shadow(0_0_8px_rgba(0,0,0,0.75))]",
          )}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} className="size-8" />
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </nav>

      {open ? (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[72px] flex flex-col bg-page px-5 pb-8 pt-6 text-ink md:px-10 lg:hidden">
          <ul className="flex flex-col border-t border-line">
            {NAV_LINKS.map((link) => (
              <li key={link.label} className="border-b border-line">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-5 font-display text-[40px] leading-none"
                >
                  {link.label}
                  <Icon name="arrowRight" className="size-7" />
                </Link>
              </li>
            ))}
          </ul>
          <ActionLink href="https://aspireup.ai/organization/acm-vnrvjiet/event/100199" tone="solid" className="mt-auto w-full" onClick={() => setOpen(false)}>
            Join the chapter
          </ActionLink>
        </div>
      ) : null}
    </header>
  );
}
