"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  ChevronRight,
  FileBadge,
  Lock,
  Presentation,
  Rocket,
  ShieldCheck,
  Trophy,
  Users,
  X,
} from "lucide-react";
import type { Achievement, AchievementTier, ChapterMilestone } from "@/lib/data/achievements";

/* ── Competition level → label + accent colour ─────────────────────────── */

export type Rarity = { name: string; color: string };

export const RARITY: Record<AchievementTier, Rarity> = {
  International: { name: "International", color: "#fbbf24" },
  National: { name: "National", color: "#c084fc" },
  State: { name: "State", color: "#38bdf8" },
  University: { name: "University", color: "#34d399" },
};
export const RARITY_ORDER: AchievementTier[] = ["International", "National", "State", "University"];

export const categoryIcons: Record<string, React.ElementType> = {
  Hackathon: Rocket,
  Research: BookOpen,
  Project: Briefcase,
  Competition: Trophy,
  Award: Award,
  Certification: FileBadge,
  Workshop: Presentation,
  Leadership: Users,
};

/** Goals the chapter has not reached yet. Shown as locked trophies. */
export const lockedGoals = [
  { id: "g1", tier: "International" as AchievementTier, hint: "Win an international hackathon grand finale" },
  { id: "g2", tier: "National" as AchievementTier, hint: "File the chapter's first patent" },
  { id: "g3", tier: "National" as AchievementTier, hint: "Publish in an IEEE or Springer journal" },
  { id: "g4", tier: "State" as AchievementTier, hint: "Host a 24-hour state-level hackathon" },
];

const pad2 = (n: number) => String(n).padStart(2, "0");

/* ── Small pieces ──────────────────────────────────────────────────────── */

export function Gem({ color, size = 10 }: { color: string; size?: number }) {
  return (
    <span
      aria-hidden
      className="inline-block shrink-0 rotate-45 rounded-[2px]"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, #fff 0%, ${color} 45%, color-mix(in srgb, ${color} 55%, #000) 100%)`,
        boxShadow: `0 0 10px ${color}aa`,
      }}
    />
  );
}

function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref} className={className}>
      {val.toLocaleString("en-IN")}
    </span>
  );
}

/** Hexagonal medallion with the category icon. */
function Medallion({ color, icon: Icon, size = 64, locked }: { color: string; icon: React.ElementType; size?: number; locked?: boolean }) {
  const hex = "polygon(50% 0, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)";
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <div
        aria-hidden
        className="absolute inset-0 blur-xl transition-opacity duration-500 group-hover:opacity-90"
        style={{ background: locked ? "transparent" : color, opacity: 0.35 }}
      />
      <div
        className="relative flex h-full w-full items-center justify-center p-[2px]"
        style={{ clipPath: hex, background: locked ? "#334155" : `linear-gradient(160deg, #ffffff, ${color} 40%, color-mix(in srgb, ${color} 40%, #000))` }}
      >
        <div
          className="flex h-full w-full items-center justify-center"
          style={{
            clipPath: hex,
            background: locked
              ? "#0f172a"
              : `radial-gradient(circle at 35% 25%, color-mix(in srgb, ${color} 55%, #0b1120), #0b1120 75%)`,
          }}
        >
          <Icon size={size * 0.38} style={{ color: locked ? "#64748b" : "#fff" }} aria-hidden />
        </div>
      </div>
    </div>
  );
}

/** Wrapper that tilts toward the pointer and moves a holographic glare. */
export function Holo({ children, className = "", intensity = 1 }: { children: ReactNode; className?: string; intensity?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduce || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - py) * 10 * intensity}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * 12 * intensity}deg`);
    el.style.setProperty("--holo", "1");
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--holo", "0");
  };
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group relative [transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] transition-transform duration-300 ease-out ${className}`}
    >
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-[var(--holo,0)] mix-blend-color-dodge transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.45), transparent 38%), linear-gradient(115deg, transparent 20%, rgba(255,0,170,0.28) 36%, rgba(0,255,220,0.28) 50%, rgba(255,230,0,0.25) 64%, transparent 80%)",
          backgroundSize: "100% 100%, 220% 220%",
          backgroundPosition: "center, var(--mx,50%) var(--my,50%)",
        }}
      />
    </div>
  );
}

/* ── Chapter summary (total, split by level, chapter honours) ─────────── */

export function ChapterProfile({ achievements, milestones }: { achievements: Achievement[]; milestones: ChapterMilestone[] }) {
  const reduce = useReducedMotion();
  const total = achievements.length;
  const years = achievements.map((a) => Number(a.year)).filter(Boolean);
  const span = years.length ? `${Math.min(...years)} – ${Math.max(...years)}` : "";

  // Ring chart: one arc per level, sized by its share of all wins.
  const R = 54;
  const C = 2 * Math.PI * R;
  const GAP = total > 1 ? 4 : 0;
  let start = 0;
  const arcs = RARITY_ORDER.map((t) => {
    const n = achievements.filter((a) => a.tier === t).length;
    const len = total ? (n / total) * C : 0;
    const arc = { t, n, len: Math.max(0, len - GAP), offset: -start };
    start += len;
    return arc;
  });

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b1120]/85 p-6 backdrop-blur-md sm:p-8">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl" />
      <div className="relative flex flex-col gap-8 md:flex-row md:items-center">
        <div className="relative mx-auto h-40 w-40 shrink-0 md:mx-0">
          <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90" aria-hidden>
            <circle cx="64" cy="64" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
            {arcs.map((a, i) =>
              a.n === 0 ? null : (
                <motion.circle
                  key={a.t}
                  cx="64"
                  cy="64"
                  r={R}
                  fill="none"
                  stroke={RARITY[a.t].color}
                  strokeWidth="10"
                  strokeDashoffset={a.offset}
                  initial={{ strokeDasharray: `0 ${C}` }}
                  whileInView={{ strokeDasharray: `${a.len} ${C}` }}
                  viewport={{ once: true }}
                  transition={reduce ? { duration: 0 } : { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.25 }}
                />
              )
            )}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <CountUp to={total} className="font-display text-5xl font-bold leading-none text-white tabular-nums" />
            <span className="mt-1 text-[0.55rem] font-bold uppercase tracking-[0.14em] text-white/60">Recognitions</span>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">Honours at a glance</span>
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">ISTE MBU Chapter</h2>
          <p className="mt-1 text-sm text-white/65">
            {span ? `Recognitions from ${span}` : "Recognitions to date"}, by competition level
          </p>

          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Wins by level">
            {arcs.map((a) => {
              const r = RARITY[a.t];
              return (
                <li key={a.t} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <Gem color={r.color} />
                    <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em]" style={{ color: r.color }}>
                      {r.name}
                    </span>
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold text-white tabular-nums">{a.n}</div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Chapter honours */}
      <ul className="relative mt-8 grid gap-3 border-t border-white/10 pt-6 md:grid-cols-3" aria-label="Chapter honours">
        {milestones.map((m) => (
          <li key={m.id} className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-amber-300 ring-1 ring-amber-300/40">
              <ShieldCheck size={18} aria-hidden />
            </span>
            <div className="min-w-0">
              <div className="text-sm font-semibold leading-snug text-white">{m.title}</div>
              <div className="text-xs text-white/60">
                {m.issuer} · {m.year}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Legendary showcase (featured win) ─────────────────────────────────── */

export function FeaturedTrophy({ a }: { a: Achievement }) {
  const r = RARITY[a.tier];
  const Icon = categoryIcons[a.category] ?? Trophy;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <Holo className="rounded-[26px]" intensity={1.2}>
        <div className="rounded-[26px] p-[2px]" style={{ background: `linear-gradient(140deg, ${r.color}, #ffffff33 35%, ${r.color}66 70%, ${r.color})` }}>
          <div className="relative overflow-hidden rounded-[24px] bg-[#0b1120]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={a.images[0]} alt={a.title} className="aspect-[4/3] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-[#0b1120]/30 to-transparent" />
            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 backdrop-blur-md">
              <Gem color={r.color} />
              <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em]" style={{ color: r.color }}>
                {r.name}
              </span>
            </div>
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <Medallion color={r.color} icon={Icon} size={72} />
              <span className="rounded-full px-3 py-1 text-xs font-bold text-[#0b1120]" style={{ backgroundColor: r.color }}>
                {a.year}
              </span>
            </div>
          </div>
        </div>
      </Holo>

      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: r.color }}>
          Highest honour
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">{a.title}</h2>
        <p className="mt-3 text-lg font-semibold text-white/90">{a.outcome}</p>
        <p className="mt-1 text-sm text-white/60">
          {a.teamName}
          {a.wing ? ` · ${a.wing}` : ""} · {a.date}
        </p>
        <p className="mt-5 max-w-xl leading-relaxed text-white/75">{a.description}</p>
        {a.teamMembers.length > 0 && (
          <p className="mt-4 text-sm text-white/60">
            Won by <span className="text-white">{a.teamMembers.join(", ")}</span>
          </p>
        )}
        <Link
          href={`/achievements/${a.slug}`}
          className="group mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-[#0b1120] transition-transform hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
          style={{ backgroundColor: r.color }}
        >
          Read the story <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>
    </div>
  );
}

/* ── Trophy tiles ──────────────────────────────────────────────────────── */

export function TrophyTile({ a }: { a: Achievement }) {
  const r = RARITY[a.tier];
  const Icon = categoryIcons[a.category] ?? Trophy;
  return (
    <Holo className="h-full rounded-2xl">
      <Link
        href={`/achievements/${a.slug}`}
        className="block h-full rounded-2xl p-[1.5px] focus-visible:outline-2 focus-visible:outline-offset-4"
        style={{ background: `linear-gradient(150deg, ${r.color}, ${r.color}22 40%, transparent 60%, ${r.color}66)`, outlineColor: r.color }}
      >
        <article className="relative flex h-full flex-col overflow-hidden rounded-[15px] bg-[#0b1120] p-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={a.images[0]}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-[0.12] grayscale transition-all duration-500 group-hover:opacity-25 group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b1120]/40 via-[#0b1120]/80 to-[#0b1120]" />

          <div className="relative flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Gem color={r.color} size={9} />
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.18em]" style={{ color: r.color }}>
                {r.name}
              </span>
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[0.65rem] font-semibold text-white/80">
              {a.year}
            </span>
          </div>

          <div className="relative mt-6 flex items-center gap-4">
            <Medallion color={r.color} icon={Icon} size={60} />
            <div className="min-w-0">
              <div className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/50">
                {a.category} · {a.scope}
              </div>
              <div className="mt-0.5 text-sm font-semibold text-white">{a.outcome}</div>
            </div>
          </div>

          <h3 className="relative mt-5 font-display text-xl font-bold leading-snug text-white">{a.title}</h3>
          <p className="relative mt-2 line-clamp-2 text-sm leading-relaxed text-white/65">{a.description}</p>

          <div className="relative mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
            <span className="truncate font-semibold" style={{ color: r.color }}>
              {a.teamName}
            </span>
            <span className="shrink-0 text-white/50">{a.date}</span>
          </div>
        </article>
      </Link>
    </Holo>
  );
}

export function LockedTile({ tier, hint }: { tier: AchievementTier; hint: string }) {
  const r = RARITY[tier];
  return (
    <article className="flex h-full flex-col rounded-2xl border-2 border-dashed border-white/10 bg-white/[0.015] p-5">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 opacity-60">
          <Gem color={r.color} size={9} />
          <span className="text-[0.65rem] font-bold uppercase tracking-[0.18em]" style={{ color: r.color }}>
            {r.name}
          </span>
        </span>
        <span className="flex items-center gap-1 rounded-full bg-white/5 px-2 py-0.5 text-[0.65rem] font-semibold text-white/60">
          <Lock size={10} aria-hidden /> In progress
        </span>
      </div>
      <div className="mt-6 flex items-center gap-4">
        <Medallion color={r.color} icon={Lock} size={60} locked />
        <div className="text-sm font-semibold uppercase tracking-[0.14em] text-white/40">Next goal</div>
      </div>
      <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white/85">{hint}</h3>
      <div className="mt-auto pt-4 text-xs text-white/50">{r.name} level target</div>
    </article>
  );
}

/* ── Recent-recognition notices on arrival ──────────────────────────── */

export function UnlockToasts({ items }: { items: Achievement[] }) {
  const [i, setI] = useState(-1);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (items.length === 0) return;
    const start = setTimeout(() => setI(0), 1400);
    return () => clearTimeout(start);
  }, [items.length]);

  useEffect(() => {
    if (i < 0 || i >= items.length) return;
    const t = setTimeout(() => setI((n) => n + 1), 3400);
    return () => clearTimeout(t);
  }, [i, items.length]);

  const a = i >= 0 && i < items.length ? items[i] : null;
  const r = a ? RARITY[a.tier] : null;

  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-4 z-40 flex justify-end sm:inset-x-auto sm:bottom-6 sm:right-6" aria-live="polite">
      <AnimatePresence mode="wait">
        {a && r && (
          <motion.div
            key={a.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: 40 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="pointer-events-auto relative flex w-full max-w-sm items-center gap-3 overflow-hidden rounded-2xl border border-white/15 bg-[#0b1120]/95 p-3 pr-10 shadow-2xl backdrop-blur-md"
          >
            <span aria-hidden className="absolute inset-y-0 left-0 w-1" style={{ backgroundColor: r.color }} />
            <span
              className="ml-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
              style={{ backgroundColor: `${r.color}22`, boxShadow: `0 0 18px ${r.color}66, inset 0 0 0 1px ${r.color}88` }}
            >
              <Trophy size={20} style={{ color: r.color }} aria-hidden />
            </span>
            <div className="min-w-0">
              <div className="text-[0.62rem] font-bold uppercase tracking-[0.18em]" style={{ color: r.color }}>
                Recent recognition · {r.name}
              </div>
              <div className="truncate text-sm font-semibold text-white">{a.title}</div>
              <div className="text-xs text-white/60">{a.outcome}</div>
            </div>
            <button
              type="button"
              onClick={() => setI(items.length)}
              aria-label="Dismiss notifications"
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
            >
              <X size={14} />
            </button>
            {!reduce && (
              <motion.span
                aria-hidden
                className="absolute bottom-0 left-0 h-0.5"
                style={{ backgroundColor: r.color }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3.4, ease: "linear" }}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
