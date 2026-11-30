import Image from "next/image";
import Link from "next/link";

import { homeAssets } from "@/components/home/assets";
import { SocialIcon } from "@/components/home/social-icon";
import { CHAPTER, SOCIAL_LINKS } from "@/constants/home";
import { NAV_LINKS } from "@/constants/navigation";
import { BLUE_BAND } from "@/lib/glass";
import { cn } from "@/lib/utils";

const ACM_LINKS = [
  { href: "https://www.acm.org/", label: "acm.org" },
  { href: "https://dl.acm.org/", label: "ACM Digital Library" },
  { href: "https://www.acm.org/membership/membership-options", label: "ACM membership" },
] as const;

const linkClass = "text-sm text-white/75 transition-colors hover:text-white";
const sectionTitleClass = "font-display text-xs font-semibold uppercase tracking-[0.14em] text-white/55";

export function SiteFooter() {
  return (
    <footer data-nav-blue className={cn("relative overflow-hidden", BLUE_BAND)}>
      <div className="mx-auto max-w-[var(--site-w,1440px)] px-5 sm:px-8 lg:px-[60px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 py-10 max-sm:gap-y-7 max-sm:py-8 sm:grid-cols-12 sm:gap-x-8 sm:gap-y-10 sm:py-12 lg:gap-8 lg:py-14">
          <div className="col-span-2 sm:col-span-12 lg:col-span-4">
            <Link href="/home" className="inline-flex items-center gap-3">
              <Image src={homeAssets.logoFooter} alt="" width={40} height={40} className="size-10" />
              <span className="font-display text-xl font-semibold tracking-[-0.02em]">{CHAPTER.name}</span>
            </Link>
            <p className="mt-3 max-w-[38ch] text-sm leading-6 text-white/70 max-sm:hidden">
              The ACM student chapter at VNRVJIET, Hyderabad. Here since {CHAPTER.founded}.
            </p>
            <a
              href={`mailto:${CHAPTER.email}`}
              className="mt-3 inline-flex text-sm text-white/85 max-sm:flex max-sm:w-fit underline decoration-white/35 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              {CHAPTER.email}
            </a>
          </div>

          {/* Phones: the six links in three short columns across the width */}
          <nav aria-label="Footer" className="col-span-2 sm:col-span-4 lg:col-span-2">
            <h2 className={sectionTitleClass}>Explore</h2>
            <ul className="mt-4 flex flex-col gap-2.5 max-sm:mt-3 max-sm:grid max-sm:grid-cols-3 max-sm:gap-x-4 max-sm:gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-4 lg:col-span-3">
            <h2 className={sectionTitleClass}>ACM</h2>
            <ul className="mt-4 flex flex-col gap-2.5 max-sm:mt-3 max-sm:flex-row max-sm:flex-wrap max-sm:gap-x-5 max-sm:gap-y-2">
              {ACM_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-4 lg:col-span-3">
            <h2 className={sectionTitleClass}>Follow</h2>
            <ul className="mt-4 flex flex-wrap gap-2 max-sm:mt-3">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 px-3 text-sm text-white/80 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white max-sm:size-10 max-sm:justify-center max-sm:px-0"
                  >
                    <SocialIcon name={link.label} className="size-4" />
                    {/* Phones: just the icons */}
                    <span className="max-sm:sr-only">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/15 py-5 text-xs text-white/60 max-sm:gap-1 max-sm:py-4 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ACM Student Chapter, VNRVJIET</p>
          <p>Built by students, for students</p>
        </div>
      </div>
    </footer>
  );
}
