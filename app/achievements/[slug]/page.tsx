import Link from "next/link";
import { notFound } from "next/navigation";
import { achievementsData } from "@/lib/data/achievements";
import {
  ChevronLeft,
  Calendar,
  Users,
  Trophy,
  Image as ImageIcon,
  ExternalLink,
  Layers,
  Award,
} from "lucide-react";
import BorderGlow from "@/components/ui/BorderGlow";

export async function generateStaticParams() {
  return achievementsData.map((achievement) => ({
    slug: achievement.slug,
  }));
}

export default async function AchievementDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const achievement = achievementsData.find(
    (a) => a.slug === resolvedParams.slug
  );

  if (!achievement) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] pt-32 pb-24 relative overflow-hidden font-sans">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[420px] bg-[var(--secondary)]/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="container mx-auto px-[5vw] relative z-10 max-w-5xl">
        {/* Back Breadcrumb */}
        <Link
          href="/achievements"
          className="inline-flex items-center gap-2 text-[var(--muted)] hover:text-white transition-colors mb-10 font-mono text-xs tracking-wider uppercase group"
        >
          <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-colors">
            <ChevronLeft size={16} />
          </span>
          Back to Achievements
        </Link>

        {/* Header */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[var(--secondary)]/20 text-purple-200 border border-[var(--secondary)]/40">
              {achievement.scope} Achievement
            </span>
            <span className="inline-flex items-center gap-1.5 bg-[var(--primary)]/15 text-[var(--primary)] px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider border border-[var(--primary)]/30">
              <Award size={14} /> {achievement.tier}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white/5 text-white px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold uppercase tracking-wider border border-white/10">
              <Trophy size={14} className="text-[var(--primary)]" />{" "}
              {achievement.category}
            </span>
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-white/5 text-gray-200 border border-white/10">
              {achievement.outcome}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold mb-5 text-white leading-tight">
            {achievement.title}
          </h1>

          <div className="flex flex-wrap gap-5 text-[var(--muted)] font-mono text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-[var(--primary)]" />
              {achievement.date}
            </div>
            <div className="flex items-center gap-2">
              <Users size={16} className="text-[var(--primary)]" />
              {achievement.teamName}
            </div>
            {achievement.wing && (
              <div className="flex items-center gap-2">
                <Layers size={16} className="text-[var(--primary)]" />
                {achievement.wing}
              </div>
            )}
          </div>
        </div>

        {/* Hero Visual */}
        {achievement.images && achievement.images.length > 0 && (
          <div className="mb-14 rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            <img
              src={achievement.images[0]}
              alt={achievement.title}
              loading="lazy"
              className="w-full max-h-[540px] object-cover"
            />
          </div>
        )}

        {/* Case Study Split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
          {/* Left 2/3: Story */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-display font-bold mb-5 text-white">
              Case Study &amp; Impact
            </h2>
            <div className="space-y-4 text-gray-300 text-base sm:text-lg leading-relaxed">
              <p className="text-white/90 font-medium">{achievement.description}</p>
              {achievement.fullStory && <p>{achievement.fullStory}</p>}
            </div>
          </div>

          {/* Right 1/3: Team, Wing & Proof */}
          <div className="space-y-6">
            <BorderGlow glowColor="0 255 200" className="w-full rounded-2xl">
              <div className="bg-[var(--bg2)] p-6 rounded-xl border border-white/5 h-full">
                <h3 className="text-lg font-display font-bold mb-5 text-white flex items-center gap-2">
                  <Users size={18} className="text-[var(--primary)]" /> Team Members
                </h3>
                <ul className="space-y-3.5">
                  {achievement.teamMembers.map((member, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--primary)]/20 to-[var(--secondary)]/20 flex items-center justify-center border border-white/10 text-white font-mono font-bold text-xs">
                        {member.charAt(0)}
                      </div>
                      <span className="text-sm text-gray-200">{member}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </BorderGlow>

            {achievement.proofUrl && (
              <div className="bg-[var(--bg2)] p-6 rounded-2xl border border-white/10">
                <h3 className="text-base font-display font-bold mb-2 text-white">
                  Verified Proof
                </h3>
                <p className="text-xs text-[var(--muted)] mb-4">
                  Inspect the repository, paper, or build artifact behind this win.
                </p>
                <a
                  href={achievement.proofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[var(--primary)] text-black font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  <ExternalLink size={15} />
                  {achievement.proofLabel || "View External Proof"}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Additional Gallery */}
        {achievement.images && achievement.images.length > 1 && (
          <div>
            <h2 className="text-2xl font-display font-bold mb-6 text-white flex items-center gap-2">
              <ImageIcon size={22} className="text-[var(--primary)]" /> Gallery
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievement.images.slice(1).map((img, i) => (
                <div
                  key={i}
                  className="rounded-2xl overflow-hidden border border-white/10 group h-64"
                >
                  <img
                    src={img}
                    alt={`${achievement.title} - photo ${i + 2}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
