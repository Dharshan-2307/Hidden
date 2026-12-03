import type { Metadata } from "next";
import PolaroidWall from "@/components/gallery/PolaroidWall";

export const metadata: Metadata = {
  title: "Memory Pinboard · ISTE Polaroid Gallery",
  description:
    "Explore the ISTE analog Polaroid memory board. Pinned memories from hackathons, cultural festivals, and late-night build sessions.",
};

export default function Gallery2Page() {
  return (
    <main className="w-full min-h-screen bg-[#11141c]">
      <h1 className="sr-only">ISTE Memory Pinboard — Polaroid Gallery & Moments</h1>
      <PolaroidWall />
    </main>
  );
}
