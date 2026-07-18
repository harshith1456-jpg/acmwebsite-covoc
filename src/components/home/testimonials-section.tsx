"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";

import { homeAssets } from "@/components/home/assets";
import { SectionHeading } from "@/components/home/section-heading";

const TESTIMONIALS = [
  {
    quote:
      '"The coding culture here is unmatched. I went from knowing basic syntax to winning national hackathons thanks to the seniors\' guidance."',
    name: "Siddhartha Samisetty",
    role: "FINAL YEAR STUDENT",
    avatar: homeAssets.avatarSiddhartha,
    initials: null,
  },
  {
    quote:
      '"Joining the ACM International tier gave me access to research papers that shaped my final year project. Truly a global network."',
    name: "Rahul Varma",
    role: "ALUMNUS, VNR VJIET",
    avatar: homeAssets.avatarRahul,
    initials: null,
  },
  {
    quote:
      '"Webathon was the most intense 24 hours of my life. I learned more about deployment in one night than in a month of classes."',
    name: "Ananya K.",
    role: "2ND YEAR STUDENT",
    avatar: null,
    initials: "AK",
  },
] as const;

function TestimonialCard({
  quote,
  name,
  role,
  avatar,
  initials,
}: (typeof TESTIMONIALS)[number]) {
  return (
    <article className="flex w-[min(450px,85vw)] shrink-0 flex-col gap-6 rounded-3xl border border-white/20 bg-[rgba(0,122,188,0.17)] p-[41px] backdrop-blur-[10px]">
      <p className="font-[family-name:var(--font-inter)] text-[18px] italic leading-[29.25px] text-[var(--acm-muted)]">
        {quote}
      </p>
      <div className="mt-auto flex items-center gap-4">
        {avatar ? (
          <div className="relative size-12 overflow-hidden rounded-full">
            <Image
              src={avatar}
              alt={name}
              fill
              className="object-cover"
              sizes="48px"
            />
          </div>
        ) : (
          <div className="flex size-12 items-center justify-center rounded-full bg-white/10 text-[16px] font-bold text-white">
            {initials}
          </div>
        )}
        <div>
          <p className="text-[16px] font-bold leading-6 text-white">{name}</p>
          <p className="text-[12px] uppercase tracking-[1.2px] text-[var(--acm-muted)]">
            {role}
          </p>
        </div>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.children) as HTMLElement[];
    const totalWidth = cards.reduce(
      (sum, el) => sum + el.offsetWidth + 32,
      0,
    );

    const tween = gsap.to(track, {
      x: -totalWidth / 2,
      duration: 28,
      ease: "none",
      repeat: -1,
    });

    const pause = () => tween.pause();
    const play = () => tween.play();
    track.addEventListener("mouseenter", pause);
    track.addEventListener("mouseleave", play);
    track.addEventListener("focusin", pause);
    track.addEventListener("focusout", play);

    return () => {
      tween.kill();
      track.removeEventListener("mouseenter", pause);
      track.removeEventListener("mouseleave", play);
      track.removeEventListener("focusin", pause);
      track.removeEventListener("focusout", play);
    };
  }, []);

  const loop = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="overflow-hidden py-16 md:py-[145px]">
      <div className="mx-auto mb-12 max-w-[1440px] px-5 md:mb-16 md:px-20">
        <SectionHeading
          eyebrow="MEMBER STORIES"
          title="Voices of our Community"
          titleClassName="md:leading-10"
        />
      </div>

      <div className="relative w-full overflow-hidden">
        <div ref={trackRef} className="flex w-max gap-8 px-5 md:px-0">
          {loop.map((item, i) => (
            <TestimonialCard key={`${item.name}-${i}`} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
