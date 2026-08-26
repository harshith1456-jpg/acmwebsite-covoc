"use client";

import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { homeAssets } from "@/components/home/assets";

export function HeroCtaButtons() {
  const joinRef = useRef<HTMLAnchorElement>(null);
  const joinArrowRef = useRef<HTMLSpanElement>(null);
  const exploreRef = useRef<HTMLAnchorElement>(null);
  const exploreArrowRef = useRef<HTMLSpanElement>(null);

  const onJoinEnter = () => {
    const btn = joinRef.current;
    const arrow = joinArrowRef.current;
    if (!btn || !arrow) return;
    gsap.to(btn, {
      scale: 1.04,
      boxShadow: "0 0 28px rgba(6, 168, 255, 0.55)",
      duration: 0.35,
      ease: "power2.out",
    });
    gsap.to(arrow, {
      x: 3,
      y: -3,
      duration: 0.35,
      ease: "power2.out",
    });
  };

  const onJoinLeave = () => {
    const btn = joinRef.current;
    const arrow = joinArrowRef.current;
    if (!btn || !arrow) return;
    gsap.to(btn, {
      scale: 1,
      boxShadow: "0 0 0 rgba(6, 168, 255, 0)",
      duration: 0.35,
      ease: "power2.out",
    });
    gsap.to(arrow, {
      x: 0,
      y: 0,
      duration: 0.35,
      ease: "power2.out",
    });
  };

  const onExploreEnter = () => {
    const btn = exploreRef.current;
    const arrow = exploreArrowRef.current;
    if (!btn || !arrow) return;
    gsap.to(btn, {
      backgroundColor: "rgba(255, 255, 255, 0.06)",
      borderColor: "rgba(243, 243, 243, 0.55)",
      duration: 0.35,
      ease: "power2.out",
    });
    gsap.to(arrow, {
      x: 5,
      duration: 0.35,
      ease: "power2.out",
    });
  };

  const onExploreLeave = () => {
    const btn = exploreRef.current;
    const arrow = exploreArrowRef.current;
    if (!btn || !arrow) return;
    gsap.to(btn, {
      backgroundColor: "rgba(255, 255, 255, 0)",
      borderColor: "rgba(243, 243, 243, 0.33)",
      duration: 0.35,
      ease: "power2.out",
    });
    gsap.to(arrow, {
      x: 0,
      duration: 0.35,
      ease: "power2.out",
    });
  };

  return (
    <div
      className="mt-[18px] flex flex-col items-stretch gap-4 sm:mt-[19px] sm:flex-row sm:items-center sm:gap-[28.534px]"
      data-node-id="1:311"
    >
      {/* Hero join — Figma 1:312 · 203.307 × 52.313 */}
      <Link
        ref={joinRef}
        href="#contact"
        data-node-id="1:312"
        onMouseEnter={onJoinEnter}
        onMouseLeave={onJoinLeave}
        onFocus={onJoinEnter}
        onBlur={onJoinLeave}
        className="relative inline-flex h-[52.313px] w-full shrink-0 items-center justify-center gap-[10px] rounded-[48px] bg-[#06a8ff] font-[family-name:var(--font-plus-jakarta)] text-[17.56px] font-bold leading-[24.589px] tracking-[0.8617px] text-white will-change-transform sm:w-[203.307px]"
        style={{ boxShadow: "0 0 0 rgba(6, 168, 255, 0)" }}
      >
        <span>Join Chapter</span>
        <span
          ref={joinArrowRef}
          className="relative flex size-[28.534px] items-center justify-center overflow-hidden will-change-transform"
          aria-hidden
        >
          <span className="relative h-[21.06px] w-[19.294px] rotate-[135deg]">
            <Image
              src={homeAssets.iconJoinArrow}
              alt=""
              width={20}
              height={21}
              className="size-full object-contain"
              unoptimized
            />
          </span>
        </span>
      </Link>

      {/* Sec Butt — Figma 1:313 · 231.651 × 52.313 */}
      <Link
        ref={exploreRef}
        href="/events"
        data-node-id="1:313"
        onMouseEnter={onExploreEnter}
        onMouseLeave={onExploreLeave}
        onFocus={onExploreEnter}
        onBlur={onExploreLeave}
        className="relative inline-flex h-[52.313px] w-full shrink-0 items-center justify-center gap-[14px] rounded-full border-[1.189px] border-[rgba(243,243,243,0.33)] bg-transparent font-[family-name:var(--font-plus-jakarta)] text-[16.65px] font-medium leading-[19.974px] tracking-[0.7px] text-white sm:w-[231.651px]"
      >
        <span>Explore Events</span>
        <span
          ref={exploreArrowRef}
          className="relative size-[11.097px] shrink-0 overflow-hidden will-change-transform"
          aria-hidden
        >
          <Image
            src={homeAssets.iconExploreArrow}
            alt=""
            width={12}
            height={12}
            className="size-full object-contain"
            unoptimized
          />
        </span>
      </Link>
    </div>
  );
}
