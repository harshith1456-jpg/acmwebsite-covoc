import Image from "next/image";
import Link from "next/link";

import { homeAssets } from "@/components/home/assets";
import { CHAPTER, SOCIAL_LINKS } from "@/constants/home";
import { NAV_LINKS } from "@/constants/navigation";
import { BLUE_BAND } from "@/lib/glass";
import { cn } from "@/lib/utils";

const ACM_LINKS = [
  { href: "https://www.acm.org/", label: "acm.org" },
  { href: "https://dl.acm.org/", label: "ACM Digital Library" },
  { href: "https://www.acm.org/membership/membership-options", label: "ACM membership" },
] as const;

const linkClass = "text-[16px] text-white/80 hover:text-white";

export function SiteFooter() {
  return (
    <footer data-nav-blue className={cn("relative overflow-hidden", BLUE_BAND)}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-[60px]">
        <div className="grid gap-12 pt-16 md:grid-cols-12 md:gap-8 lg:pt-24">
          <div className="md:col-span-5">
            <Link href="/home" className="inline-flex items-center gap-3">
              <Image src={homeAssets.logoFooter} alt="" width={40} height={40} className="size-10" />
              <span className="font-display font-semibold text-[22px] tracking-[-0.02em]">{CHAPTER.name}</span>
            </Link>
            <p className="mt-5 max-w-[34ch] text-[16px] leading-[1.6] text-white/75">
              The ACM student chapter at VNRVJIET, Hyderabad. Here since {CHAPTER.founded}.
            </p>
            <a href={`mailto:${CHAPTER.email}`} className="mt-5 inline-block text-[16px] text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
              {CHAPTER.email}
            </a>
          </div>

          <nav aria-label="Footer" className="md:col-span-2 md:col-start-7">
            <h2 className="font-display text-[15px] font-medium text-white/60">Explore</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h2 className="font-display text-[15px] font-medium text-white/60">ACM</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {ACM_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-display text-[15px] font-medium text-white/60">Follow</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/15 py-6 text-[14px] text-white/65 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} ACM Student Chapter, VNRVJIET</p>
          <p>Built by students, for students</p>
        </div>
      </div>
    </footer>
  );
}
