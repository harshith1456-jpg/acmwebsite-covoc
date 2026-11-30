import type { Metadata } from "next";

import { GalleryPhotos } from "@/components/gallery";
import { SiteFooter, SiteNavbar } from "@/components/home";
import { EnterAnimations } from "@/components/motion/enter-animations";
import { GALLERY_COPY } from "@/constants/gallery";

export const metadata: Metadata = {
  title: "ACM VNRVJIET | Gallery",
  description: GALLERY_COPY.description,
};

export default function GalleryPage() {
  return (
    <div className="relative min-h-screen bg-page text-ink">
      <SiteNavbar />
      <main className="relative isolate overflow-x-clip pb-16 pt-[96px] lg:pb-24 lg:pt-[112px]">
        <GalleryPhotos />
        <EnterAnimations />
      </main>
      <SiteFooter />
    </div>
  );
}
