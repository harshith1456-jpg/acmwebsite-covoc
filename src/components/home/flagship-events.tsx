import Image from "next/image";

import { homeAssets } from "@/components/home/assets";
import { SectionHeading } from "@/components/home/section-heading";

const EVENTS = [
  {
    title: "Winter Coding Contest 5.0",
    badge: "Coding Contest",
    description:
      "The fifth iteration of our flagship competitive programming contest, pushing boundaries of algorithmic thinking.",
    image: homeAssets.winterCoding,
    colClass: "md:col-span-7",
  },
  {
    title: "Webathon 4.0",
    badge: "Hackathon",
    description:
      "A 24-hour marathon of web development and innovation for creative minds.",
    image: homeAssets.webathon,
    colClass: "md:col-span-5",
  },
] as const;

export function FlagshipEventsSection() {
  return (
    <section id="events" className="px-5 py-16 md:px-20 md:py-[120px]">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-12 md:gap-20">
        <SectionHeading
          eyebrow="Experiences That Define Us"
          title="Flagship Events"
          titleClassName="md:leading-10"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {EVENTS.map((event) => (
            <article
              key={event.title}
              className={`relative h-[360px] overflow-hidden rounded-xl md:h-[500px] ${event.colClass}`}
            >
              <Image
                src={event.image}
                alt={event.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 60vw"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[rgba(18,19,21,0.9)] from-[12%] via-transparent to-transparent px-6 pb-6 pt-40 md:px-10 md:pb-6">
                <div className="flex flex-col gap-4">
                  <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-[6px]">
                    {event.badge}
                  </span>
                  <h3 className="text-[24px] font-bold leading-9 text-[#e3e2e3] md:text-[30px]">
                    {event.title}
                  </h3>
                  <p className="max-w-[448px] text-[16px] leading-6 text-[var(--acm-muted)]">
                    {event.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
