"use client";

import Link from "next/link";
import { useAdmin } from "@/context/AdminContext";
import { Megaphone, ArrowRight } from "lucide-react";

export default function AnnouncementBanner() {
  const { announcements } = useAdmin();
  const activeAnnouncements = announcements.filter((a) => a.active);

  if (activeAnnouncements.length === 0) return null;

  return (
    <section className="w-full bg-[var(--bg2)] border-y border-[var(--border)] py-3.5 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-2.5">
        {activeAnnouncements.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-sm"
          >
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-sans font-bold uppercase bg-[var(--primary)]/15 text-[var(--primary)] border border-[var(--primary)]/30 shrink-0">
                <Megaphone size={12} />
                {item.tag}
              </span>
              <p className="text-white font-medium truncate">
                <span className="font-bold">{item.title}:</span>{" "}
                <span className="text-gray-300 font-normal">{item.message}</span>
              </p>
            </div>

            {item.ctaLink && (
              <Link
                href={item.ctaLink}
                className="inline-flex items-center gap-1.5 text-xs font-sans font-bold text-[var(--primary)] hover:underline shrink-0"
              >
                {item.ctaLabel || "Learn More"}
                <ArrowRight size={13} />
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
