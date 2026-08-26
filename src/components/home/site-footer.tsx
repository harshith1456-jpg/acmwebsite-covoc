import Image from "next/image";
import Link from "next/link";

import { homeAssets } from "@/components/home/assets";

const SITEMAP = [
  { href: "/home", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/home#gallery", label: "Gallery" },
  { href: "/home#team", label: "Team" },
  { href: "/home#projects", label: "Projects" },
] as const;

const CHAPTER = [
  { href: "https://dl.acm.org/", label: "ACM Digital Library" },
  { href: "#membership", label: "Member Benefits" },
  { href: "#", label: "Code of Conduct" },
  { href: "#", label: "Brand Assets" },
] as const;

const SOCIAL = [
  { href: "https://github.com/", icon: homeAssets.iconGithub, label: "GitHub" },
  {
    href: "https://www.linkedin.com/",
    icon: homeAssets.iconLinkedin,
    label: "LinkedIn",
  },
  {
    href: "https://www.instagram.com/",
    icon: homeAssets.iconInstagram,
    label: "Instagram",
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 bg-[#0d0e0f] pt-16 pb-12 md:pt-[97px] md:pb-12">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 px-5 md:gap-24 md:px-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          <div className="flex flex-col gap-8 md:col-span-5">
            <div className="flex items-center gap-4">
              <div className="relative size-12 overflow-hidden">
                <Image
                  src={homeAssets.logoFooter}
                  alt="ACM VNRVJIET"
                  fill
                  className="object-contain"
                  sizes="48px"
                />
              </div>
              <div className="h-8 w-px bg-white/10" aria-hidden />
              <p className="text-[24px] font-bold tracking-[-0.6px] text-white">
                ACM VNRVJIET
              </p>
            </div>
            <p className="max-w-[384px] text-[16px] leading-[26px] text-[var(--acm-muted)]">
              A premier student organization at VNR Vignana Jyothi Institute of
              Engineering and Technology, dedicated to elevating the computing
              community since 2012.
            </p>
            <div className="flex gap-4">
              {SOCIAL.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex size-10 items-center justify-center rounded-full border border-white/10"
                >
                  <span className="relative size-5 overflow-hidden">
                    <Image
                      src={item.icon}
                      alt=""
                      fill
                      className="object-contain"
                      sizes="20px"
                    />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 md:col-start-9">
            <h3 className="mb-8 text-[12px] font-bold uppercase tracking-[1.2px] text-white">
              SITEMAP
            </h3>
            <ul className="flex flex-col gap-4">
              {SITEMAP.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[16px] leading-6 text-[var(--acm-muted)] hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div id="chapter" className="md:col-span-2 md:col-start-11">
            <h3 className="mb-8 text-[12px] font-bold uppercase tracking-[1.2px] text-white">
              CHAPTER
            </h3>
            <ul className="flex flex-col gap-4">
              {CHAPTER.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[16px] leading-6 text-[var(--acm-muted)] hover:text-white"
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/5 pt-8 md:flex-row md:items-center md:justify-between md:pt-12">
          <p className="text-[12px] leading-4 text-[var(--acm-muted)]">
            © 2026 ACM Student Chapter VNRVJIET. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-8">
            {["Privacy Policy", "Terms of Use", "Cookie Settings"].map(
              (label) => (
                <Link
                  key={label}
                  href="#"
                  className="text-[12px] font-medium leading-4 text-[var(--acm-muted)] hover:text-white"
                >
                  {label}
                </Link>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
