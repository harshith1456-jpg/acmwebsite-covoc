"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { homeAssets } from "@/components/home/assets";
import { HeroCtaButtons } from "@/components/home/hero-cta-buttons";
import { cn } from "@/lib/utils";

const ROTATING_WORDS = [
  "Technical Events.",
  "Hackathons.",
  "Workshops.",
  "Seminars.",
  "Competitions.",
] as const;

const SLIDES = [
  homeAssets.hero,
  homeAssets.winterCoding,
  homeAssets.webathon,
] as const;

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const wordRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const wordIndex = useRef(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headlineRef.current) {
        gsap.from(headlineRef.current.children, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
        });
      }

      const tick = () => {
        if (!wordRef.current) return;
        gsap.to(wordRef.current, {
          y: -20,
          opacity: 0,
          duration: 0.35,
          ease: "power2.in",
          onComplete: () => {
            wordIndex.current = (wordIndex.current + 1) % ROTATING_WORDS.length;
            if (wordRef.current) {
              wordRef.current.textContent = ROTATING_WORDS[wordIndex.current];
              gsap.fromTo(
                wordRef.current,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
              );
            }
          },
        });
      };

      const interval = window.setInterval(tick, 2800);
      return () => window.clearInterval(interval);
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveSlide((s) => (s + 1) % SLIDES.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-[640px] overflow-hidden md:min-h-[832px]">
      {SLIDES.map((src, i) => (
        <div
          key={src}
          className={cn(
            "absolute inset-0 transition-opacity duration-700",
            i === activeSlide ? "opacity-100" : "opacity-0",
          )}
          aria-hidden={i !== activeSlide}
        >
          <Image
            src={src}
            alt=""
            fill
            priority={i === 0}
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(18,19,21,0.49)] from-[18.75%] to-[#121315]" />
        </div>
      ))}

      <div className="relative z-10 mx-auto flex min-h-[640px] w-full max-w-[1440px] flex-col justify-center px-5 pb-36 pt-28 md:min-h-[832px] md:px-20 md:pb-48 md:pt-40">
        <div ref={headlineRef} className="max-w-[1056px]">
          <h1 className="font-[family-name:var(--font-plus-jakarta)] text-[40px] font-semibold leading-[1.05] tracking-[-1.44px] text-[#e3e2e3] md:text-[72px] md:leading-[67px]">
            ACM VNRVJIET is a community
            <br className="hidden sm:block" /> connecting students through
          </h1>
          <p className="mt-2 overflow-hidden">
            <span
              ref={wordRef}
              className="inline-block bg-gradient-to-r from-[#00a6ff] to-[#01ffea] bg-clip-text font-[family-name:var(--font-plus-jakarta)] text-[48px] font-bold leading-none text-transparent md:text-[96px] lg:text-[112px]"
            >
              {ROTATING_WORDS[0]}
            </span>
          </p>
        </div>

        <HeroCtaButtons />
      </div>

      <div
        className="absolute bottom-[160px] left-0 right-0 z-10 flex justify-center gap-4 md:bottom-[210px]"
        role="tablist"
        aria-label="Hero slides"
      >
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === activeSlide}
            aria-label={`Slide ${i + 1}`}
            className={cn(
              "h-1 w-12 rounded-full transition-colors",
              i === activeSlide ? "bg-white" : "bg-white/30",
            )}
            onClick={() => setActiveSlide(i)}
          />
        ))}
      </div>
    </section>
  );
}
