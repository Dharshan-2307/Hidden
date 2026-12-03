import type { Metadata } from "next";
import GalleryHero from "@/components/gallery/GalleryHero";
import PolaroidWall from "@/components/gallery/PolaroidWall";

export const metadata: Metadata = {
  title: "Gallery · Every Moment, Pinned in Time | ISTE",
  description:
    "A glimpse into the events, people and memories that define our ISTE journey. Explore the photo archive and memory pinboard.",
};

export default function GalleryPage() {
  return (
    <main className="w-full min-h-screen bg-[#050508] transition-colors duration-500">
      <GalleryHero />
      <div id="polaroid-wall" className="scroll-mt-24">
        <PolaroidWall />
      </div>
    </main>
  );
}
