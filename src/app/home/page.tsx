import type { Metadata } from "next";

import {
  AboutSection,
  ContactSection,
  FlagshipSection,
  HeroSection,
  MembershipSection,
  MomentsSection,
  PartnersSection,
  SiteFooter,
  SiteNavbar,
  StoriesSection,
} from "@/components/home";
import { EnterAnimations } from "@/components/motion/enter-animations";

export const metadata: Metadata = {
  title: "ACM VNRVJIET | Home",
  description:
    "ACM Student Chapter at VNRVJIET: hackathons, coding contests, workshops and a community of 1,350+ students.",
};

export default function HomePage() {
  return (
    <div className="acm-home relative min-h-screen bg-page text-ink">
      <SiteNavbar />
      <main>
        <HeroSection />
        <AboutSection />
        <FlagshipSection />
        <MomentsSection />
        <PartnersSection />
        <MembershipSection />
        <StoriesSection />
        <ContactSection />
        <EnterAnimations />
      </main>
      <SiteFooter />
    </div>
  );
}
