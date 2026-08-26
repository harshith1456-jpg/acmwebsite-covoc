import type { Metadata } from "next";

import { EventsHeader, EventsTimeline } from "@/components/events";
import { SiteFooter, SiteNavbar } from "@/components/home";

export const metadata: Metadata = {
  title: "ACM VNRVJIET | Events - The Pulse of Progress",
  description:
    "A chronological legacy of technical excellence, fostering innovation and community growth through high-impact initiatives.",
};

export default function EventsPage() {
  return (
    <div className="relative min-h-screen bg-[linear-gradient(180deg,#051424_16.732%,#134d8a_89.558%)] text-white selection:bg-[#06a8ff] selection:text-white">
      <SiteNavbar />
      <main className="pt-28 pb-20 sm:pt-36 sm:pb-32">
        <EventsHeader className="mb-12 px-4 sm:mb-20" />
        <EventsTimeline />
      </main>
      <SiteFooter />
    </div>
  );
}
