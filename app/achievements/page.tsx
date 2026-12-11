"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import {
  Search,
  Trophy,
  Award,
  Rocket,
  FileBadge,
  Target,
  Users,
  BookOpen,
  Presentation,
  ChevronRight,
  Briefcase,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Plus,
  X,
  CheckCircle2,
  Building2,
} from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import LogoLoop from "@/components/ui/LogoLoop";
import ClickSpark from "@/components/ui/ClickSpark";
import { useAdmin } from "@/context/AdminContext";
import {
  achievementsData,
  chapterMilestones,
  statisticsData,
  type AchievementScope,
  type AchievementTier,
} from "@/lib/data/achievements";

const categoryIcons: Record<string, React.ElementType> = {
  All: Target,
  Hackathon: Rocket,
  Research: BookOpen,
  Project: Briefcase,
  Competition: Trophy,
  Award: Award,
  Certification: FileBadge,
  Workshop: Presentation,
  Leadership: Users,
};

const categories = [
  "All",
  "Hackathon",
  "Research",
  "Project",
  "Competition",
  "Award",
  "Certification",
];

const tiers: ("All Tiers" | AchievementTier)[] = [
  "All Tiers",
  "International",
  "National",
  "State",
  "University",
];

const years = ["All Years", "2025", "2024", "2023"];

const tierBadgeStyles: Record<string, string> = {
  International: "bg-amber-500/15 text-amber-300 border-amber-400/30",
  National: "bg-[var(--primary)]/15 text-[var(--primary)] border-[var(--primary)]/30",
  State: "bg-sky-500/15 text-sky-300 border-sky-400/30",
  University: "bg-purple-500/15 text-purple-300 border-purple-400/30",
};

const tierGlowMap: Record<string, string> = {
  International: "rgba(245, 158, 11, 0.20)",
  National: "rgba(0, 255, 200, 0.16)",
  State: "rgba(56, 189, 248, 0.16)",
  University: "rgba(168, 85, 247, 0.16)",
};

const tierBarColors: Record<AchievementTier, string> = {
  International: "bg-amber-400",
  National: "bg-[var(--primary)]",
  State: "bg-sky-400",
  University: "bg-purple-400",
};

export default function AchievementsPage() {
  const { achievements: adminAchievements } = useAdmin();
  const [activeScope, setActiveScope] = useState<"All" | AchievementScope>("All");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeTier, setActiveTier] = useState<"All Tiers" | AchievementTier>("All Tiers");
  const [activeYear, setActiveYear] = useState<string>("All Years");
  const [searchQuery, setSearchQuery] = useState("");

  const allAchievements = useMemo(
    () => [...adminAchievements, ...achievementsData],
    [adminAchievements]
  );

  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [winForm, setWinForm] = useState({
    title: "",
    scope: "Member" as AchievementScope,
    teamName: "",
    tier: "National",
    outcome: "",
    proofUrl: "",
  });

  const { ref: statsRef, inView: statsInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const clubCount = useMemo(
    () => allAchievements.filter((a) => a.scope === "Club").length,
    [allAchievements]
  );
  const memberCount = useMemo(
    () => allAchievements.filter((a) => a.scope === "Member").length,
    [allAchievements]
  );

  const filteredAchievements = useMemo(() => {
    return allAchievements.filter((ach) => {
      const matchesScope = activeScope === "All" || ach.scope === activeScope;
      const matchesCategory = activeCategory === "All" || ach.category === activeCategory;
      const matchesTier = activeTier === "All Tiers" || ach.tier === activeTier;
      const matchesYear = activeYear === "All Years" || ach.year === activeYear;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        ach.title.toLowerCase().includes(q) ||
        ach.description.toLowerCase().includes(q) ||
        ach.teamName.toLowerCase().includes(q) ||
        (ach.wing && ach.wing.toLowerCase().includes(q)) ||
        (ach.teamMembers || []).some((m: string) => m.toLowerCase().includes(q));
      return matchesScope && matchesCategory && matchesTier && matchesYear && matchesSearch;
    });
  }, [allAchievements, activeScope, activeCategory, activeTier, activeYear, searchQuery]);

  const featuredAchievement =
    allAchievements.find((a) => a.featured) || allAchievements[0];

  const backgroundImages = useMemo(() => {
    return allAchievements.flatMap((ach) => ach.images || []).map((src) => ({ src }));
  }, [allAchievements]);

  const showSpotlight =
    activeScope === "All" &&
    activeCategory === "All" &&
    activeTier === "All Tiers" &&
    activeYear === "All Years" &&
    searchQuery.trim() === "";

  const handleSubmitWin = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsSubmitOpen(false);
      setWinForm({ title: "", scope: "Member", teamName: "", tier: "National", outcome: "", proofUrl: "" });
    }, 1800);
  };

  return (
    <ClickSpark
      sparkColor={["#fbbf24", "#00ffc8", "#7b2fff", "#ffffff"]}
      sparkSize={14}
      sparkRadius={28}
      sparkCount={9}
      duration={450}
      glow={0.5}
      extraScale={1}
      shape="line"
    >
      <div className="min-h-screen bg-[#070a12] text-[var(--text)] overflow-hidden font-sans relative">
      {/* ── GLOBAL ARCHITECTURAL BACKDROP, VICTORY AURA & LIGHTING ─────────── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Victory Aura: blurred ambient color wash from flagship victory */}
        {featuredAchievement?.images?.[0] && (
          <img
            src={featuredAchievement.images[0]}
            alt=""
            aria-hidden="true"
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1300px] h-[750px] object-cover opacity-35 blur-[95px] saturate-150"
          />
        )}

        {/* Multi-Zone Gallery Track-Lighting & Ambient Washes */}
        <div
          className="absolute inset-0"
          style={{
            background: [
              "radial-gradient(ellipse 75% 50% at 50% -4%, rgba(245, 158, 11, 0.34), transparent 65%)",
              "radial-gradient(ellipse 60% 50% at 10% 22%, rgba(0, 255, 200, 0.28), transparent 62%)",
              "radial-gradient(ellipse 60% 50% at 90% 25%, rgba(123, 47, 255, 0.30), transparent 65%)",
              "radial-gradient(ellipse 70% 50% at 18% 62%, rgba(0, 212, 255, 0.24), transparent 65%)",
              "radial-gradient(ellipse 65% 50% at 84% 80%, rgba(245, 158, 11, 0.24), transparent 68%)",
              "radial-gradient(ellipse 65% 50% at 48% 96%, rgba(123, 47, 255, 0.26), transparent 68%)",
            ].join(", "),
          }}
        />

        {/* Slow Drifting Ambient Light Orbs */}
        <motion.div
          animate={{ x: [0, 35, -20, 0], y: [0, -25, 20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[36%] left-[6%] w-[420px] h-[420px] rounded-full bg-[var(--primary)]/22 blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -30, 25, 0], y: [0, 30, -20, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[10%] right-[8%] w-[460px] h-[460px] rounded-full bg-amber-500/20 blur-[110px]"
        />

        {/* Full-Viewport Topographic Contour & Architectural Arcs */}
        <svg
          className="absolute inset-0 w-full h-full opacity-55"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ach-arc-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#00ffc8" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#7b2fff" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="ach-arc-2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00ffc8" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.5" />
            </linearGradient>
          </defs>

          {/* Sweeping topographic / architectural elevation curves */}
          <path d="M-120 180 Q 340 40, 760 210 T 1560 150" stroke="url(#ach-arc-1)" strokeWidth="1.5" />
          <path d="M-100 250 Q 380 110, 790 275 T 1560 220" stroke="url(#ach-arc-1)" strokeWidth="1.1" strokeDasharray="6 8" />
          <path d="M-140 520 Q 320 390, 740 540 T 1580 460" stroke="url(#ach-arc-2)" strokeWidth="1.5" />
          <path d="M-100 600 Q 360 470, 780 620 T 1560 550" stroke="url(#ach-arc-2)" strokeWidth="1.1" strokeDasharray="4 7" />
          <path d="M-120 800 Q 420 690, 860 820 T 1560 760" stroke="url(#ach-arc-1)" strokeWidth="1.35" />

          {/* Architectural Crest & Compass Rings */}
          <circle cx="720" cy="360" r="290" stroke="url(#ach-arc-1)" strokeWidth="1.2" strokeDasharray="4 6" />
          <circle cx="720" cy="360" r="210" stroke="url(#ach-arc-2)" strokeWidth="1" />
          <circle cx="1180" cy="700" r="220" stroke="url(#ach-arc-1)" strokeWidth="1" strokeDasharray="3 6" />
          <circle cx="240" cy="720" r="180" stroke="url(#ach-arc-2)" strokeWidth="0.95" />
        </svg>

        {/* Fine Film Grain */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" aria-hidden="true">
          <filter id="ach-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#ach-grain)" />
        </svg>
      </div>

      {/* ── 1. HERO + VERIFIABLE IMPACT STRIP ──────────────────────────────── */}
      <section className="relative pt-32 pb-20 flex flex-col justify-center z-10">
        {/* Subtle Scrolling Achievement Gallery */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute inset-0 -rotate-6 scale-110 opacity-40 flex flex-col justify-center gap-6">
            <LogoLoop
              logos={backgroundImages}
              speed={25}
              direction="left"
              gap={24}
              renderItem={(item, key) => (
                <div
                  key={key}
                  className="w-[300px] h-[190px] rounded-2xl overflow-hidden border border-white/15"
                >
                  <img
                    src={item.src}
                    className="w-full h-full object-cover opacity-75"
                    alt=""
                    loading="lazy"
                  />
                </div>
              )}
            />
            <LogoLoop
              logos={backgroundImages.slice().reverse()}
              speed={20}
              direction="right"
              gap={24}
              renderItem={(item, key) => (
                <div
                  key={key}
                  className="w-[360px] h-[220px] rounded-2xl overflow-hidden border border-white/10"
                >
                  <img
                    src={item.src}
                    className="w-full h-full object-cover grayscale opacity-60"
                    alt=""
                    loading="lazy"
                  />
                </div>
              )}
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg)]/60 via-[var(--bg)]/70 to-[var(--bg)]" />
        </div>

        <div className="container mx-auto px-[5vw] relative z-10 flex flex-col items-center text-center mt-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-[var(--border)] mb-6 backdrop-blur-md">
              <ShieldCheck size={14} className="text-[var(--primary)]" />
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--text)]">
                ISTE MBU &bull; Hall of Impact
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black uppercase tracking-tight mb-5 text-white leading-tight">
              Proven Excellence &amp;{" "}
              <span
                style={{ backgroundImage: "var(--grad)" }}
                className="text-transparent bg-clip-text inline-block drop-shadow-[0_0_30px_rgba(0,255,200,0.28)]"
              >
                Impact
              </span>
            </h1>

            <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl mx-auto mb-14 leading-relaxed">
              Verified hackathon podiums, peer-reviewed research, and national recognitions
              earned by ISTE MBU builders.
            </p>
          </motion.div>

          {/* 4-Column Verifiable Impact Strip */}
          <div
            ref={statsRef}
            className="w-full max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-4 bg-[var(--bg2)]/85 backdrop-blur-xl border border-[var(--border)] rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(0,255,200,0.05)]"
          >
            {[
              {
                label: "National & State Wins",
                value: statisticsData.nationalAndStateWins,
                icon: Trophy,
              },
              {
                label: "Hackathons & Ideathons",
                value: statisticsData.hackathonsAndIdeathons,
                icon: Rocket,
              },
              {
                label: "Research & Patents",
                value: statisticsData.researchAndPatents,
                icon: BookOpen,
              },
              {
                label: "Members Recognized",
                value: statisticsData.membersRecognized,
                icon: Users,
              },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/[0.02] border border-white/5"
                >
                  <div className="text-[var(--primary)] mb-2.5 bg-[var(--primary)]/10 p-2.5 rounded-xl border border-[var(--primary)]/20">
                    <Icon size={18} />
                  </div>
                  <div className="text-3xl sm:text-4xl font-mono font-bold text-white mb-1">
                    {statsInView ? (
                      <CountUp end={stat.value} duration={2.2} separator="," />
                    ) : (
                      "0"
                    )}
                    +
                  </div>
                  <div className="text-[11px] uppercase tracking-widest font-mono text-[var(--muted)] text-center">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 2. FLAGSHIP VICTORY SPOTLIGHT ──────────────────────────────────── */}
      {showSpotlight && featuredAchievement && (
        <section className="w-full py-16 border-t border-white/5 bg-white/[0.015] relative z-10 overflow-hidden">
          {/* Tier-Reactive Ambient Glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[340px] rounded-full blur-[120px] pointer-events-none"
            style={{
              backgroundColor:
                tierGlowMap[featuredAchievement.tier] || tierGlowMap.National,
            }}
          />
          <div className="container mx-auto px-[5vw] relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--primary)] flex items-center gap-2 mb-2">
                  <Sparkles size={14} /> Flagship Victory
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                  Featured Case Study
                </h2>
              </div>
              <p className="text-sm text-[var(--muted)] max-w-md">
                Highlighting our highest-impact recent milestone and the squad behind it.
              </p>
            </div>

            <SpotlightCard
              className="rounded-3xl border border-white/10 bg-[var(--bg2)] p-1 w-full"
              spotlightColor="rgba(0, 255, 200, 0.12)"
            >
              <div className="bg-[var(--bg2)] rounded-[22px] p-6 sm:p-10 flex flex-col lg:flex-row gap-8 lg:gap-10 relative overflow-hidden">
                <div className="flex-1 flex flex-col justify-center z-10">
                  <div className="flex flex-wrap items-center gap-2.5 mb-5">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider border ${
                        tierBadgeStyles[featuredAchievement.tier]
                      }`}
                    >
                      {featuredAchievement.tier}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-white/5 text-white border border-white/10">
                      {featuredAchievement.outcome}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-4xl font-display font-bold text-white mb-3 leading-tight">
                    {featuredAchievement.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-mono text-[var(--muted)] mb-5">
                    <span className="text-[var(--primary)] font-semibold">
                      {featuredAchievement.teamName}
                    </span>
                    {featuredAchievement.wing && (
                      <>
                        <span>&bull;</span>
                        <span>{featuredAchievement.wing}</span>
                      </>
                    )}
                    <span>&bull;</span>
                    <span>{featuredAchievement.date}</span>
                  </div>

                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-7 max-w-2xl">
                    {featuredAchievement.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/achievements/${featuredAchievement.slug}`}
                      className="inline-flex items-center gap-2 bg-white text-black font-semibold text-sm px-6 py-3 rounded-xl hover:bg-gray-200 transition-colors group"
                    >
                      Read Case Study
                      <ChevronRight
                        size={16}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </Link>
                    {featuredAchievement.proofUrl && (
                      <a
                        href={featuredAchievement.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium text-white transition-colors"
                      >
                        <ExternalLink size={15} className="text-[var(--primary)]" />
                        {featuredAchievement.proofLabel || "View Proof"}
                      </a>
                    )}
                  </div>
                </div>

                <div className="w-full lg:w-[44%] h-[260px] lg:h-auto min-h-[280px] rounded-2xl overflow-hidden relative border border-white/10 group">
                  <img
                    src={featuredAchievement.images[0]}
                    alt={featuredAchievement.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg2)]/80 via-transparent to-transparent" />
                </div>
              </div>
            </SpotlightCard>
          </div>
        </section>
      )}

      {/* ── 3. CHAPTER MILESTONES STRIP (CLUB-LEVEL HONORS) ─────────────────── */}
      <section className="w-full py-14 border-y border-white/5 relative z-10">
        <div className="container mx-auto px-[5vw]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
                Institutional &amp; Chapter Recognition
              </span>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-white mt-1">
                Chapter Milestones
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {chapterMilestones.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-[var(--bg2)]/80 border border-white/10 hover:border-[var(--border)] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--primary)]">
                      {item.issuer}
                    </span>
                    <span className="text-[11px] font-mono text-[var(--muted)] px-2 py-0.5 rounded-md bg-white/5">
                      {item.year}
                    </span>
                  </div>
                  <h3 className="text-base font-display font-bold text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. FILTERABLE HALL OF FAME (MAIN ARCHIVE) ──────────────────────── */}
      <section className="w-full py-20 relative z-10 overflow-hidden">
        {/* Subtle Laurel Crest Watermark behind Hall of Fame */}
        <svg
          className="absolute top-8 right-[-120px] w-[520px] h-[520px] opacity-[0.03] text-white pointer-events-none"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="100" cy="100" r="85" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 5" />
          <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="0.6" />
          <path d="M100 10 L100 190 M10 100 L190 100" stroke="currentColor" strokeWidth="0.5" />
        </svg>

        <div className="container mx-auto px-[5vw] relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--primary)]">
                Verified Archive
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-1">
                Hall of Fame
              </h2>
            </div>
            <p className="text-sm text-[var(--muted)] max-w-md">
              Filter by domain, competition tier, or year to inspect every documented win.
            </p>
          </div>

          {/* Interactive Impact Breakdown Bar */}
          {allAchievements.length > 0 && (
            <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-[var(--bg2)]/85 border border-white/10 backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[11px] uppercase tracking-widest text-gray-300">
                  Impact Breakdown by Tier
                </span>
                {activeTier !== "All Tiers" && (
                  <button
                    onClick={() => setActiveTier("All Tiers")}
                    className="font-mono text-[11px] text-[var(--primary)] hover:underline cursor-pointer"
                  >
                    Show All Tiers
                  </button>
                )}
              </div>

              {/* Proportional Bar */}
              <div className="w-full h-2.5 rounded-full bg-black/60 overflow-hidden flex gap-0.5 p-0.5 mb-3">
                {(["International", "National", "State", "University"] as AchievementTier[]).map(
                  (tier) => {
                    const count = allAchievements.filter((a) => a.tier === tier).length;
                    if (count === 0) return null;
                    const pct = (count / allAchievements.length) * 100;
                    const isSelected = activeTier === tier;
                    return (
                      <button
                        key={tier}
                        type="button"
                        onClick={() =>
                          setActiveTier(isSelected ? "All Tiers" : tier)
                        }
                        title={`${tier}: ${count} (${Math.round(pct)}%) — Click to filter`}
                        style={{ width: `${pct}%` }}
                        className={`h-full rounded-full transition-all cursor-pointer ${
                          tierBarColors[tier]
                        } ${
                          activeTier !== "All Tiers" && !isSelected
                            ? "opacity-25"
                            : "opacity-90 hover:opacity-100"
                        }`}
                      />
                    );
                  }
                )}
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
                {(["International", "National", "State", "University"] as AchievementTier[]).map(
                  (tier) => {
                    const count = allAchievements.filter((a) => a.tier === tier).length;
                    if (count === 0) return null;
                    const isSelected = activeTier === tier;
                    return (
                      <button
                        key={tier}
                        type="button"
                        onClick={() =>
                          setActiveTier(isSelected ? "All Tiers" : tier)
                        }
                        className={`inline-flex items-center gap-2 transition-opacity cursor-pointer ${
                          activeTier !== "All Tiers" && !isSelected
                            ? "opacity-40 hover:opacity-80"
                            : "opacity-100"
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${tierBarColors[tier]}`} />
                        <span className="text-gray-300">{tier}</span>
                        <span className="text-white font-bold">{count}</span>
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          )}

          {/* Scope Tabs: All / Club / Member */}
          <div className="flex flex-wrap items-center gap-2.5 mb-6">
            <button
              onClick={() => setActiveScope("All")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-semibold transition-all cursor-pointer ${
                activeScope === "All"
                  ? "bg-white text-black"
                  : "bg-[var(--bg2)] text-gray-300 border border-white/10 hover:border-white/25"
              }`}
            >
              <Trophy size={14} />
              All Achievements ({allAchievements.length})
            </button>
            <button
              onClick={() => setActiveScope("Club")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-semibold transition-all cursor-pointer ${
                activeScope === "Club"
                  ? "bg-[var(--primary)] text-black"
                  : "bg-[var(--bg2)] text-gray-300 border border-white/10 hover:border-[var(--primary)]/40"
              }`}
            >
              <Building2 size={14} />
              Club Achievements ({clubCount})
            </button>
            <button
              onClick={() => setActiveScope("Member")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-semibold transition-all cursor-pointer ${
                activeScope === "Member"
                  ? "bg-[var(--secondary)] text-white"
                  : "bg-[var(--bg2)] text-gray-300 border border-white/10 hover:border-[var(--secondary)]/50"
              }`}
            >
              <Users size={14} />
              Member Achievements ({memberCount})
            </button>
          </div>

          {/* Control Bar */}
          <div className="bg-[var(--bg2)] border border-white/10 rounded-3xl p-5 sm:p-7 mb-12 space-y-5">
            <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-xl">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Search by title, team, member, or wing..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[var(--bg)] border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[var(--primary)]/50 transition-colors"
                />
              </div>

              {/* Tier & Year Filters */}
              <div className="flex flex-wrap items-center gap-2">
                {tiers.map((tier) => (
                  <button
                    key={tier}
                    onClick={() => setActiveTier(tier)}
                    className={`px-3.5 py-2 rounded-lg font-mono text-xs transition-colors cursor-pointer ${
                      activeTier === tier
                        ? "bg-[var(--primary)]/15 text-[var(--primary)] border border-[var(--primary)]/40"
                        : "bg-[var(--bg)] text-gray-400 border border-white/10 hover:text-white"
                    }`}
                  >
                    {tier}
                  </button>
                ))}
                <select
                  aria-label="Filter by year"
                  value={activeYear}
                  onChange={(e) => setActiveYear(e.target.value)}
                  className="bg-[var(--bg)] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-gray-300 focus:outline-none focus:border-[var(--primary)]/50 cursor-pointer"
                >
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
              {categories.map((cat) => {
                const Icon = categoryIcons[cat] || Trophy;
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? "bg-white text-black font-semibold"
                        : "bg-white/[0.03] text-gray-400 border border-white/10 hover:text-white hover:border-white/25"
                    }`}
                  >
                    <Icon size={13} />
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid */}
          <AnimatePresence mode="popLayout">
            {filteredAchievements.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20 bg-[var(--bg2)] rounded-3xl border border-white/10"
              >
                <Search size={40} className="mx-auto text-gray-600 mb-3" />
                <p className="text-gray-400 text-base mb-4">
                  No achievements match those filters.
                </p>
                <button
                  onClick={() => {
                    setActiveScope("All");
                    setActiveCategory("All");
                    setActiveTier("All Tiers");
                    setActiveYear("All Years");
                    setSearchQuery("");
                  }}
                  className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-mono text-white transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAchievements.map((ach, i) => {
                  const CatIcon = categoryIcons[ach.category] || Trophy;
                  return (
                    <motion.div
                      key={ach.id}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25, delay: i * 0.04 }}
                      className="group bg-[var(--bg2)] rounded-2xl border border-white/10 hover:border-[var(--border)] transition-all duration-300 overflow-hidden flex flex-col"
                    >
                      {/* Cover Image + Badges */}
                      <Link href={`/achievements/${ach.slug}`} className="block relative h-52 overflow-hidden">
                        <img
                          src={ach.images[0]}
                          alt={ach.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg2)] via-transparent to-black/30" />

                        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider border backdrop-blur-md ${
                              tierBadgeStyles[ach.tier]
                            }`}
                          >
                            {ach.tier}
                          </span>
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-black/65 text-white border border-white/15 backdrop-blur-md">
                            {ach.outcome}
                          </span>
                        </div>
                      </Link>

                      {/* Card Body */}
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="flex items-center justify-between text-[11px] font-mono text-[var(--muted)] mb-3 uppercase tracking-wider">
                          <span className="inline-flex items-center gap-1.5 text-gray-300">
                            <CatIcon size={12} className="text-[var(--primary)]" />
                            {ach.category}
                            <span className="text-white/20">&bull;</span>
                            <span
                              className={
                                ach.scope === "Club"
                                  ? "text-[var(--primary)]"
                                  : "text-purple-300"
                              }
                            >
                              {ach.scope}
                            </span>
                          </span>
                          <span>{ach.date}</span>
                        </div>

                        <Link href={`/achievements/${ach.slug}`}>
                          <h3 className="text-xl font-display font-bold mb-2.5 text-white group-hover:text-[var(--primary)] transition-colors leading-snug">
                            {ach.title}
                          </h3>
                        </Link>

                        <p className="text-sm text-gray-400 mb-5 flex-grow line-clamp-2 leading-relaxed">
                          {ach.description}
                        </p>

                        {/* Attribution & Footer */}
                        <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-xs font-mono text-[var(--primary)] font-semibold truncate">
                              {ach.teamName}
                            </p>
                            {ach.wing && (
                              <p className="text-[11px] text-[var(--muted)] truncate">
                                {ach.wing}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {ach.proofUrl && (
                              <a
                                href={ach.proofUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={ach.proofLabel || "External Proof"}
                                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-gray-300 hover:text-[var(--primary)] transition-colors"
                              >
                                <ExternalLink size={13} />
                              </a>
                            )}
                            <Link
                              href={`/achievements/${ach.slug}`}
                              className="inline-flex items-center gap-1 text-xs font-mono text-white hover:text-[var(--primary)] transition-colors pl-1"
                            >
                              Details <ChevronRight size={14} />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── 5. BOTTOM CTA: SUBMIT A WIN ────────────────────────────────────── */}
      <section className="w-full py-16 border-t border-white/5 bg-[var(--bg2)]/40">
        <div className="container mx-auto px-[5vw]">
          <div className="max-w-4xl mx-auto rounded-3xl bg-[var(--bg2)] border border-[var(--border)] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-display font-bold text-white mb-2">
                Won a hackathon, grant, or paper?
              </h3>
              <p className="text-sm text-[var(--muted)] max-w-xl">
                Report your team&apos;s external win to get featured in the ISTE MBU Hall of
                Impact and build your verified club portfolio.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => setIsSubmitOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--primary)] text-black font-semibold text-sm hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Plus size={16} /> Submit a Win
              </button>
              <Link
                href="/admin"
                className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-gray-300 transition-colors"
              >
                Lead Portal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Submit Win Modal */}
      <AnimatePresence>
        {isSubmitOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg rounded-3xl bg-[var(--bg2)] border border-white/15 p-6 sm:p-8 relative"
            >
              <button
                onClick={() => setIsSubmitOpen(false)}
                aria-label="Close modal"
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>

              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2
                    size={44}
                    className="mx-auto text-[var(--primary)] mb-3"
                  />
                  <h4 className="text-xl font-display font-bold text-white mb-1">
                    Submission Received
                  </h4>
                  <p className="text-sm text-[var(--muted)]">
                    Club leads will verify your proof link and publish it shortly.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-display font-bold text-white mb-1">
                    Submit an Achievement
                  </h3>
                  <p className="text-xs text-[var(--muted)] mb-5">
                    Include a verifiable repo, certificate, or paper link for review.
                  </p>
                  <form onSubmit={handleSubmitWin} className="space-y-4">
                    <div className="grid grid-cols-2 gap-2">
                      {(["Member", "Club"] as AchievementScope[]).map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setWinForm((f) => ({ ...f, scope: s }))}
                          className={`py-2.5 rounded-xl text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                            winForm.scope === s
                              ? "bg-[var(--primary)]/15 text-[var(--primary)] border-[var(--primary)]/50"
                              : "bg-[var(--bg)] text-gray-400 border-white/10 hover:text-white"
                          }`}
                        >
                          {s} Achievement
                        </button>
                      ))}
                    </div>
                    <input
                      required
                      type="text"
                      placeholder="Achievement Title (e.g. Smart India Hackathon Winner)"
                      value={winForm.title}
                      onChange={(e) =>
                        setWinForm((f) => ({ ...f, title: e.target.value }))
                      }
                      className="w-full bg-[var(--bg)] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[var(--primary)]/50"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        required
                        type="text"
                        placeholder="Team / Member Name"
                        value={winForm.teamName}
                        onChange={(e) =>
                          setWinForm((f) => ({ ...f, teamName: e.target.value }))
                        }
                        className="w-full bg-[var(--bg)] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[var(--primary)]/50"
                      />
                      <select
                        value={winForm.tier}
                        onChange={(e) =>
                          setWinForm((f) => ({ ...f, tier: e.target.value }))
                        }
                        className="w-full bg-[var(--bg)] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[var(--primary)]/50"
                      >
                        <option value="International">International</option>
                        <option value="National">National</option>
                        <option value="State">State</option>
                        <option value="University">University</option>
                      </select>
                    </div>
                    <input
                      required
                      type="text"
                      placeholder="Outcome / Rank (e.g. 1st Place out of 300 teams)"
                      value={winForm.outcome}
                      onChange={(e) =>
                        setWinForm((f) => ({ ...f, outcome: e.target.value }))
                      }
                      className="w-full bg-[var(--bg)] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[var(--primary)]/50"
                    />
                    <input
                      required
                      type="url"
                      placeholder="Proof URL (GitHub, Devfolio, Paper DOI, Certificate)"
                      value={winForm.proofUrl}
                      onChange={(e) =>
                        setWinForm((f) => ({ ...f, proofUrl: e.target.value }))
                      }
                      className="w-full bg-[var(--bg)] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[var(--primary)]/50"
                    />
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[var(--primary)] text-black font-semibold text-sm hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      Submit for Verification
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </ClickSpark>
  );
}
