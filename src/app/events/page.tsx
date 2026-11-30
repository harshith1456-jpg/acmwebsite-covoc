import type { Metadata } from "next";

import { EventsHeader, EventsTimeline } from "@/components/events";
import { SiteFooter, SiteNavbar } from "@/components/home";
import { EnterAnimations } from "@/components/motion/enter-animations";

export const metadata: Metadata = {
  title: "ACM VNRVJIET | Events: the pulse of progress",
  description:
    "A chronological legacy of technical excellence, fostering innovation and community growth through high-impact initiatives.",
};

export default function EventsPage() {
  return (
    <div className="relative min-h-screen bg-page text-ink">
      <SiteNavbar />
      <main className="relative isolate overflow-x-clip pb-24 pt-[96px] lg:pb-32 lg:pt-[112px]">
        <EventsHeader className="mb-16 lg:mb-8" />
        <EventsTimeline />
        <EnterAnimations />
      </main>
      <SiteFooter />
    </div>
  );
}
