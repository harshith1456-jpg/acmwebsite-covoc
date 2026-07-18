import type { Metadata } from "next";

import {
  AboutSection,
  AnnouncementsBar,
  ContactSection,
  FlagshipEventsSection,
  HeroSection,
  MembershipSection,
  SiteFooter,
  SiteNavbar,
  StatsSection,
  TestimonialsSection,
} from "@/components/home";

export const metadata: Metadata = {
  title: "ACM VNRVJIET | Home",
  description:
    "ACM Student Chapter at VNRVJIET — connecting students through technical events, hackathons, and community.",
};

export default function HomePage() {
  return (
    <div className="acm-home relative min-h-screen bg-[linear-gradient(180deg,#051424_16.732%,#134d8a_89.558%)] text-white">
      <SiteNavbar />
      <main>
        <div className="relative">
          <HeroSection />
          <AnnouncementsBar />
        </div>
        <StatsSection />
        <AboutSection />
        <FlagshipEventsSection />
        <MembershipSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
