"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Plus, Search, X } from "lucide-react";
import ClickSpark from "@/components/ui/ClickSpark";
import MemberProjects from "@/components/achievements/MemberProjects";
import { useAdmin } from "@/context/AdminContext";
import {
  achievementsData,
  chapterMilestones,
  type AchievementScope,
  type AchievementTier,
} from "@/lib/data/achievements";
import {
  ChapterProfile,
  FeaturedTrophy,
  Gem,
  LockedTile,
  RARITY,
  RARITY_ORDER,
  TrophyTile,
  UnlockToasts,
  lockedGoals,
} from "@/components/achievements/Trophies";

const scopes: ("All" | AchievementScope)[] = ["All", "Club", "Member"];

export default function AchievementsPage() {
  const { achievements: adminAchievements } = useAdmin();
  const [rarity, setRarity] = useState<"All" | AchievementTier>("All");
  const [scope, setScope] = useState<"All" | AchievementScope>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const allAchievements = useMemo(() => [...adminAchievements, ...achievementsData], [adminAchievements]);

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

  const clubCount = allAchievements.filter((a) => a.scope === "Club").length;
  const memberCount = allAchievements.filter((a) => a.scope === "Member").length;

  const featured = useMemo(() => {
    const rank = (t: AchievementTier) => RARITY_ORDER.indexOf(t);
    // Rarest tier wins; within a tier, the one flagged `featured` goes first.
    return [...allAchievements].sort(
      (a, b) => rank(a.tier) - rank(b.tier) || Number(b.featured) - Number(a.featured)
    )[0];
  }, [allAchievements]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allAchievements
      .filter((a) => (rarity === "All" || a.tier === rarity) && (scope === "All" || a.scope === scope))
      .filter(
        (a) =>
          !q ||
          a.title.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.teamName.toLowerCase().includes(q) ||
          (a.wing ?? "").toLowerCase().includes(q) ||
          (a.teamMembers ?? []).some((m: string) => m.toLowerCase().includes(q))
      )
      .sort((a, b) => RARITY_ORDER.indexOf(a.tier) - RARITY_ORDER.indexOf(b.tier));
  }, [allAchievements, rarity, scope, searchQuery]);

  const visibleLocks =
    scope === "All" && searchQuery.trim() === ""
      ? lockedGoals.filter((g) => rarity === "All" || g.tier === rarity)
      : [];

  const resetFilters = () => {
    setRarity("All");
    setScope("All");
    setSearchQuery("");
  };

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
      sparkColor={["#fbbf24", "#c084fc", "#38bdf8", "#ffffff"]}
      sparkSize={14}
      sparkRadius={28}
      sparkCount={9}
      duration={450}
      glow={0.5}
      extraScale={1}
      shape="line"
    >
      <div className="relative min-h-screen overflow-hidden bg-[#070a12] font-sans text-[var(--text)]">
        {/* ── Backdrop: trophy-room lighting ─────────────────────────────── */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
          <div
            className="absolute inset-0"
            style={{
              background: [
                "radial-gradient(ellipse 70% 45% at 50% -6%, rgba(251, 191, 36, 0.26), transparent 65%)",
                "radial-gradient(ellipse 55% 45% at 8% 30%, rgba(192, 132, 252, 0.22), transparent 64%)",
                "radial-gradient(ellipse 55% 45% at 92% 40%, rgba(56, 189, 248, 0.2), transparent 66%)",
                "radial-gradient(ellipse 60% 45% at 50% 100%, rgba(52, 211, 153, 0.14), transparent 68%)",
              ].join(", "),
            }}
          />
          {/* spotlight cones from the ceiling */}
          {[18, 50, 82].map((x) => (
            <div
              key={x}
              className="absolute top-0 h-[85vh] w-[30vw] -translate-x-1/2 opacity-[0.07]"
              style={{
                left: `${x}%`,
                background: "linear-gradient(180deg, #fff, transparent 85%)",
                clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)",
              }}
            />
          ))}
          <svg className="absolute inset-0 h-full w-full opacity-[0.03]">
            <filter id="ach-grain">
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#ach-grain)" />
          </svg>
        </div>

        {/* ── 1. Title + chapter profile ─────────────────────────────────── */}
        <section className="relative z-10 pb-16 pt-[calc(95px+3.5rem)]">
          <div className="container mx-auto px-[5vw]">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">The Trophy Room</span>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Our{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Achievements</span>
                <span
                  aria-hidden
                  className="absolute inset-x-[-0.15em] bottom-[0.08em] z-0 h-[0.38em] -skew-x-6 rounded-sm bg-amber-400/40"
                />
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
              Every win by <span className="font-semibold text-white">ISTE MBU</span> is on record here, ranked by competition level:{" "}
              <span className="font-semibold text-amber-300">{clubCount} chapter honours</span> and{" "}
              <span className="font-semibold text-purple-300">{memberCount} member wins</span> so far.
            </p>

            <div className="mt-10">
              <ChapterProfile achievements={allAchievements} milestones={chapterMilestones} />
            </div>
          </div>
        </section>

        {/* ── 2. Rarest trophy ───────────────────────────────────────────── */}
        {featured && (
          <section className="relative z-10 border-t border-white/5 py-20">
            <div className="container mx-auto px-[5vw]">
              <FeaturedTrophy a={featured} />
            </div>
          </section>
        )}

        {/* ── 3. Trophy case ─────────────────────────────────────────────── */}
        <section className="relative z-10 border-t border-white/5 py-20" aria-labelledby="case-heading">
          <div className="container mx-auto px-[5vw]">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">Trophy case</span>
                <h2 id="case-heading" className="mt-1 font-display text-3xl font-bold text-white sm:text-5xl">
                  Every win, by level
                </h2>
              </div>
              <p className="max-w-sm text-sm text-white/60">
                Filter by level or by who won it. Dashed cards are goals the chapter is working towards.
              </p>
            </div>

            {/* Filters */}
            <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0b1120]/80 p-4 backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by level">
                <button
                  type="button"
                  aria-pressed={rarity === "All"}
                  onClick={() => setRarity("All")}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    rarity === "All" ? "bg-white text-[#0b1120]" : "border border-white/10 text-white/70 hover:text-white"
                  }`}
                >
                  All ({allAchievements.length})
                </button>
                {RARITY_ORDER.map((t) => {
                  const r = RARITY[t];
                  const on = rarity === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setRarity(on ? "All" : t)}
                      className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                        on ? "text-[#0b1120]" : "border border-white/10 text-white/70 hover:text-white"
                      }`}
                      style={on ? { backgroundColor: r.color } : undefined}
                    >
                      <Gem color={on ? "#0b1120" : r.color} size={8} />
                      {r.name} ({allAchievements.filter((a) => a.tier === t).length})
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex rounded-full border border-white/10 p-1" role="group" aria-label="Filter by who won it">
                  {scopes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={scope === s}
                      onClick={() => setScope(s)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        scope === s ? "bg-white/15 text-white" : "text-white/60 hover:text-white"
                      }`}
                    >
                      {s === "All" ? "Everyone" : s}
                    </button>
                  ))}
                </div>
                <label className="relative block">
                  <span className="sr-only">Search achievements</span>
                  <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" aria-hidden />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search title, team, member"
                    className="w-full rounded-full border border-white/10 bg-[#070a12] py-2 pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:border-amber-300/60 focus:outline-none sm:w-64"
                  />
                </label>
              </div>
            </div>

            {/* Grid */}
            {filtered.length === 0 && visibleLocks.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-white/10 bg-[#0b1120]/80 py-16 text-center">
                <p className="text-white/70">No trophies match those filters.</p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {filtered.map((a, i) => (
                    <motion.li
                      key={a.id}
                      layout
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3, delay: Math.min(i, 8) * 0.04 }}
                    >
                      <TrophyTile a={a} />
                    </motion.li>
                  ))}
                  {visibleLocks.map((g) => (
                    <motion.li
                      key={g.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <LockedTile tier={g.tier} hint={g.hint} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>
        </section>

        {/* ── 4. Member projects ─────────────────────────────────────────── */}
        <MemberProjects />

        {/* ── 5. Claim a trophy ──────────────────────────────────────────── */}
        <section className="relative z-10 border-t border-white/5 py-16">
          <div className="container mx-auto px-[5vw]">
            <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 rounded-3xl border border-amber-300/25 bg-[#0b1120]/85 p-8 sm:p-10 md:flex-row">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">Won something recently?</h3>
                <p className="mt-2 max-w-xl text-sm text-white/65">
                  Won a hackathon, published a paper or earned a grant? Send the proof and we&apos;ll add your trophy to the room.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsSubmitOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-sm font-bold text-[#0b1120] transition-opacity hover:opacity-90"
                >
                  <Plus size={16} aria-hidden /> Claim a trophy
                </button>
                <Link
                  href="/admin"
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/70 transition-colors hover:bg-white/10"
                >
                  Lead portal
                </Link>
              </div>
            </div>
          </div>
        </section>

        <UnlockToasts items={allAchievements.slice(0, 3)} />

        {/* Submit modal */}
        <AnimatePresence>
          {isSubmitOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 px-4 pb-4 pt-[104px] backdrop-blur-sm"
              onClick={() => setIsSubmitOpen(false)}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="claim-title"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[calc(100dvh-120px)] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/15 bg-[#0b1120] p-6 sm:p-8"
              >
                <button
                  type="button"
                  onClick={() => setIsSubmitOpen(false)}
                  aria-label="Close"
                  className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
                >
                  <X size={16} />
                </button>

                {submitted ? (
                  <div className="py-10 text-center">
                    <CheckCircle2 size={44} className="mx-auto mb-3 text-amber-300" aria-hidden />
                    <h4 className="font-display text-xl font-bold text-white">Claim received</h4>
                    <p className="mt-1 text-sm text-white/60">Club leads will check your proof and add the trophy.</p>
                  </div>
                ) : (
                  <>
                    <h3 id="claim-title" className="font-display text-xl font-bold text-white">
                      Claim a trophy
                    </h3>
                    <p className="mb-5 mt-1 text-xs text-white/60">Include a repo, certificate or paper link we can verify.</p>
                    <form onSubmit={handleSubmitWin} className="space-y-4">
                      <div className="grid grid-cols-2 gap-2">
                        {(["Member", "Club"] as AchievementScope[]).map((s) => (
                          <button
                            key={s}
                            type="button"
                            aria-pressed={winForm.scope === s}
                            onClick={() => setWinForm((f) => ({ ...f, scope: s }))}
                            className={`rounded-xl border py-2.5 text-xs font-semibold transition-colors ${
                              winForm.scope === s
                                ? "border-amber-300/50 bg-amber-400/15 text-amber-300"
                                : "border-white/10 bg-[#070a12] text-white/60 hover:text-white"
                            }`}
                          >
                            {s} achievement
                          </button>
                        ))}
                      </div>
                      <Field label="Achievement title">
                        <input
                          required
                          value={winForm.title}
                          onChange={(e) => setWinForm((f) => ({ ...f, title: e.target.value }))}
                          placeholder="e.g. Smart India Hackathon winner"
                          className={inputCls}
                        />
                      </Field>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <Field label="Team or member name">
                          <input
                            required
                            value={winForm.teamName}
                            onChange={(e) => setWinForm((f) => ({ ...f, teamName: e.target.value }))}
                            className={inputCls}
                          />
                        </Field>
                        <Field label="Level">
                          <select
                            value={winForm.tier}
                            onChange={(e) => setWinForm((f) => ({ ...f, tier: e.target.value }))}
                            className={inputCls}
                          >
                            {RARITY_ORDER.map((t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>
                      <Field label="Result">
                        <input
                          required
                          value={winForm.outcome}
                          onChange={(e) => setWinForm((f) => ({ ...f, outcome: e.target.value }))}
                          placeholder="e.g. 1st place out of 300 teams"
                          className={inputCls}
                        />
                      </Field>
                      <Field label="Proof link">
                        <input
                          required
                          type="url"
                          value={winForm.proofUrl}
                          onChange={(e) => setWinForm((f) => ({ ...f, proofUrl: e.target.value }))}
                          placeholder="GitHub, Devfolio, DOI or certificate URL"
                          className={inputCls}
                        />
                      </Field>
                      <button
                        type="submit"
                        className="w-full rounded-xl bg-amber-400 py-3 text-sm font-bold text-[#0b1120] transition-opacity hover:opacity-90"
                      >
                        Send for verification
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

const inputCls =
  "w-full rounded-xl border border-white/10 bg-[#070a12] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-amber-300/60 focus:outline-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-white/70">{label}</span>
      {children}
    </label>
  );
}
