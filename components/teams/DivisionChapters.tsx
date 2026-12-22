"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, MoveRight, UserPlus } from "lucide-react";
import Portrait from "./Portrait";
import { divisions, type Division } from "@/lib/data/divisions";
import { divisionMembers, type Person } from "@/lib/data/team-people";

/*
 * "The Badge Rack": every division is a bay on one long lanyard rail.
 * Desktop: the section pins and vertical scroll drives the rail sideways;
 * badges swing with scroll speed. Phones / reduced motion: stacked bays,
 * each with a swipeable rail.
 */

const NAVBAR_H = 95;
const HEADER_H = 104; // sticky title row inside the pinned frame
const FOOTER_H = 68; // division progress bar
const PIN = 10; // anchor pin height
const CLIP = 10; // visible part of the metal clip
const ROW0_STRAP = 26;
const ROW_GAP = 22;
const YOU_COLOR = "#6BE6FF";

const pad2 = (n: number) => String(n).padStart(2, "0");
const shortName = (d: Division) => d.name.replace(" Team", "");
const cardHeight = (bw: number) => bw + 78;
/** Darker version of a division colour, readable on the light badge. */
const inkOf = (c: string) => `color-mix(in srgb, ${c} 52%, #0b1220)`;

function openJoin(team: string) {
  window.dispatchEvent(new CustomEvent("openJoinModal", { detail: { team } }));
}

function useMedia(query: string) {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

/** Shared sway driven by page scroll speed (scrolling down leans badges back). */
function useScrollSwing() {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const target = useTransform(velocity, [-2600, 0, 2600], [13, 0, -13], { clamp: true });
  return useSpring(target, { stiffness: 110, damping: 8, mass: 0.9 });
}

/* ── Badge on a strap ──────────────────────────────────────────────────── */

function MiniBadge({ person, division, width }: { person: Person; division: Division; width: number }) {
  const isLead = person.role === "Team Lead" || person.role === "Co-Lead";
  const ink = inkOf(division.color);
  return (
    <article
      className="relative flex flex-col overflow-hidden rounded-[14px] bg-[#f3f6fa] text-[#0b1220] shadow-[0_16px_32px_-12px_rgba(0,0,0,0.75)]"
      style={{ width, height: cardHeight(width) }}
    >
      <span
        aria-hidden
        className="absolute left-1/2 top-2 h-1.5 w-8 -translate-x-1/2 rounded-full bg-[#071120] shadow-[inset_0_1px_2px_rgba(0,0,0,0.9)]"
      />
      <div className="flex items-center justify-between px-2.5 pt-5 text-[0.5rem] font-bold uppercase tracking-[0.14em]">
        <span className="text-[#475569]">ISTE</span>
        <span className="truncate pl-1" style={{ color: ink }}>{shortName(division)}</span>
      </div>
      <div className="px-2.5 pt-1.5">
        <Portrait person={person} gradient={`${division.color}, ${division.color}`} className="aspect-square w-full" />
      </div>
      <div className="flex flex-col items-center px-2 pt-2 text-center">
        <h4 className="w-full truncate font-display text-[0.8rem] font-bold leading-tight">
          {person.name || "To be announced"}
        </h4>
        {isLead ? (
          <span
            className="mt-1 rounded-full px-1.5 py-[1px] text-[0.5rem] font-bold uppercase tracking-[0.12em] text-[#0b1220]"
            style={{ backgroundColor: division.color }}
          >
            {person.role}
          </span>
        ) : (
          <span className="mt-1 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-[#64748b]">
            {person.role}
          </span>
        )}
      </div>
      <div className="mt-auto h-1.5 w-full" style={{ backgroundColor: division.color }} />
    </article>
  );
}

function Hanging({
  color,
  strap,
  width,
  swing,
  factor,
  children,
}: {
  color: string;
  strap: number;
  width: number;
  swing: MotionValue<number>;
  factor: number;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const nudge = useSpring(0, { stiffness: 90, damping: 6 });
  const rotate = useTransform([swing, nudge], ([s, n]: number[]) => (reduce ? 0 : s * factor + n));

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    nudge.set(((e.clientX - r.left) / r.width - 0.5) * 14);
  };

  return (
    <motion.div
      className="flex flex-col items-center"
      style={{ rotate, transformOrigin: "50% 0%", width }}
      onPointerMove={onMove}
      onPointerLeave={() => nudge.set(0)}
    >
      <span aria-hidden className="h-[10px] w-[10px] rounded-full border-2 border-white/40 bg-[#071120]" />
      <span
        aria-hidden
        className="relative flex w-[13px] justify-center overflow-hidden rounded-b-sm"
        style={{ height: strap, background: `linear-gradient(90deg, ${color}bb, ${color} 50%, ${color}bb)` }}
      >
        <span
          className="whitespace-nowrap pt-1.5 text-[0.42rem] font-bold uppercase tracking-[0.3em] text-[#071120]/70"
          style={{ writingMode: "vertical-rl" }}
        >
          {"ISTE · MBU · ".repeat(Math.ceil(strap / 60) + 1)}
        </span>
      </span>
      <span
        aria-hidden
        className="relative z-10 -mb-2 h-[18px] w-8 rounded-md border border-white/30 shadow-md"
        style={{ background: "linear-gradient(180deg, #e2e8f0, #94a3b8 55%, #cbd5e1)" }}
      />
      {children}
    </motion.div>
  );
}

function OpenSlotBadge({ width }: { width: number }) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-2 rounded-[14px] border-2 border-dashed border-[#6BE6FF]/60 bg-[#0d1828]/80 px-3 text-center"
      style={{ width, height: cardHeight(width) }}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#6BE6FF]/15 text-[#6BE6FF]">
        <UserPlus size={22} aria-hidden />
      </span>
      <span className="font-display text-sm font-bold text-white">Your badge here</span>
      <span className="text-[0.62rem] uppercase tracking-[0.16em] text-[#94a3b8]">ISTE/MBU/2026</span>
    </div>
  );
}

/* ── Division intro text ───────────────────────────────────────────────── */

function DivisionIntro({ d, index, count, pinned }: { d: Division; index: number; count: number; pinned: boolean }) {
  const Icon = d.icon;
  return (
    <div className={pinned ? "w-[360px] shrink-0 xl:w-[390px]" : ""}>
      <div className="flex items-center gap-3">
        <span
          className="font-display text-6xl font-bold leading-none tabular-nums text-transparent"
          style={{ WebkitTextStroke: `1.5px ${d.color}` }}
          aria-hidden
        >
          {pad2(index + 1)}
        </span>
        <span
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${d.color}22`, boxShadow: `inset 0 0 0 1px ${d.color}55` }}
        >
          <Icon size={20} style={{ color: d.color }} aria-hidden />
        </span>
      </div>

      <h3
        id={`division-${d.id}-title`}
        className="mt-4 font-display text-[clamp(2.3rem,3.6vw,3.4rem)] font-bold uppercase leading-[0.95] tracking-tight text-white"
      >
        {shortName(d)}
        <span className="block text-[0.4em] tracking-[0.14em] text-white/40">Team</span>
      </h3>

      <p className="mt-3 text-lg font-semibold" style={{ color: d.color }}>
        {d.tagline}
      </p>
      <p
        className={`mt-2 max-w-md text-sm leading-relaxed text-[#B8C7D9] ${
          pinned ? "line-clamp-3 [@media(max-height:800px)]:hidden" : ""
        }`}
      >
        {d.description}
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${d.name} skills`}>
        {d.skills.slice(0, 4).map((s) => (
          <li key={s} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.7rem] text-[#d6e0ec]">
            {s}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-5">
        <button
          type="button"
          onClick={() => openJoin(d.name)}
          className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-[#071120] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:hover:translate-y-0"
          style={{ backgroundColor: d.color, outlineColor: d.color }}
        >
          Join the team
          <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
        </button>
        <span className="text-sm text-[#B8C7D9]">
          <span className="font-bold text-white">{count}</span> badges
        </span>
      </div>
    </div>
  );
}

function SectionTitle() {
  return (
    <div>
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6BE6FF]">Seven teams, one chapter</span>
      <h2 id="divisions-heading" className="mt-1 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
        ISTE Divisions
      </h2>
    </div>
  );
}

function ColourWash({ active }: { active: number }) {
  const colors = [...divisions.map((d) => d.color), YOU_COLOR];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {colors.map((c, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none"
          style={{
            opacity: i === active ? 1 : 0,
            background: `radial-gradient(50% 55% at 15% 55%, ${c}30, transparent 70%), radial-gradient(45% 45% at 85% 80%, ${c}20, transparent 70%)`,
          }}
        />
      ))}
    </div>
  );
}

/* ── Desktop: pinned horizontal rack ───────────────────────────────────── */

type Geometry = { bw: number; rows: 1 | 2; vw: number; avail: number };

function measureGeometry(): Geometry {
  const vh = window.innerHeight;
  const avail = vh - NAVBAR_H - HEADER_H - FOOTER_H - 36;
  const twoRow = Math.floor((avail - (PIN + ROW0_STRAP + CLIP) - ROW_GAP) / 2 - 78);
  if (twoRow >= 122) return { bw: Math.min(162, twoRow), rows: 2, vw: window.innerWidth, avail };
  return { bw: Math.max(120, Math.min(176, avail - (PIN + ROW0_STRAP + CLIP) - 78)), rows: 1, vw: window.innerWidth, avail };
}

function Rack({
  members,
  division,
  geo,
  swing,
}: {
  members: Person[];
  division: Division;
  geo: Geometry;
  swing: MotionValue<number>;
}) {
  const { bw, rows } = geo;
  const pitch = bw + 24;
  const cols = Math.ceil(members.length / rows);
  const width = cols * pitch + (rows === 2 ? pitch / 2 : 0);
  const ch = cardHeight(bw);
  const height = PIN + ROW0_STRAP + CLIP + ch + (rows === 2 ? ROW_GAP + ch : 0);

  return (
    <ul className="relative shrink-0" style={{ width, height }} aria-label={`${division.name} members`}>
      <span aria-hidden className="absolute -left-6 -right-6 top-[3px] h-[3px] rounded-full bg-gradient-to-r from-white/5 via-white/30 to-white/5" />
      {members.map((m, k) => {
        const col = Math.floor(k / rows);
        const row = k % rows;
        const strap = row === 0 ? ROW0_STRAP : ROW0_STRAP + ch + ROW_GAP;
        return (
          <li key={m.id} className="absolute top-0" style={{ left: col * pitch + row * (pitch / 2) }}>
            <Hanging color={division.color} strap={strap} width={bw} swing={swing} factor={0.75 + ((k * 37) % 10) / 20}>
              <MiniBadge person={m} division={division} width={bw} />
            </Hanging>
          </li>
        );
      })}
    </ul>
  );
}

function PinnedRack() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const bayRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [geo, setGeo] = useState<Geometry>({ bw: 150, rows: 2, vw: 1440, avail: 600 });
  const [trackW, setTrackW] = useState(0);
  const [offsets, setOffsets] = useState<number[]>([]);
  const [active, setActive] = useState(0);
  const swing = useScrollSwing();

  useEffect(() => {
    const onResize = () => setGeo(measureGeometry());
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const measure = () => {
      setTrackW(el.scrollWidth);
      setOffsets(bayRefs.current.map((b) => b?.offsetLeft ?? 0));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [geo]);

  const distance = Math.max(0, trackW - geo.vw);
  const distanceMV = useMotionValue(0);
  useEffect(() => distanceMV.set(distance), [distance, distanceMV]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform([scrollYProgress, distanceMV], ([p, d]: number[]) => -p * d);

  useMotionValueEvent(x, "change", (v) => {
    const probe = -v + geo.vw * 0.45;
    let a = 0;
    offsets.forEach((o, i) => {
      if (o <= probe) a = i;
    });
    if (distance > 0 && -v >= distance - 8) a = offsets.length - 1;
    setActive((prev) => (prev === a ? prev : a));
  });

  const jumpTo = (i: number, smooth = true) => {
    const sec = sectionRef.current;
    if (!sec || offsets.length === 0) return;
    const top = sec.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + offsets[i] - offsets[0], behavior: smooth ? "smooth" : "auto" });
  };

  const labels = [...divisions.map((d) => ({ name: shortName(d), color: d.color })), { name: "You", color: YOU_COLOR }];

  return (
    <section
      ref={sectionRef}
      id="teams"
      aria-labelledby="divisions-heading"
      className="relative border-t border-white/5"
      style={{ height: `calc(${distance}px + 100vh)` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden" style={{ paddingTop: NAVBAR_H }}>
        <ColourWash active={active} />

        <div className="relative z-10 mx-auto flex max-w-[1600px] items-end justify-between px-[5vw] pb-4" style={{ height: HEADER_H }}>
          <SectionTitle />
          <span className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#94a3b8] xl:flex">
            Keep scrolling <MoveRight size={16} aria-hidden />
          </span>
        </div>

        <motion.div ref={trackRef} style={{ x }} className="relative z-10 mt-4 flex w-max items-start pl-[5vw] pr-[6vw]">
          {divisions.map((d, i) => {
            const members = divisionMembers[d.id] ?? [];
            return (
              <div
                key={d.id}
                id={`division-${d.id}`}
                ref={(el) => {
                  bayRefs.current[i] = el;
                }}
                role="group"
                aria-labelledby={`division-${d.id}-title`}
                onFocusCapture={() => jumpTo(i, false)}
                className="flex shrink-0 items-start gap-14 pr-32"
              >
                <DivisionIntro d={d} index={i} count={members.length} pinned />
                <Rack members={members} division={d} geo={geo} swing={swing} />
              </div>
            );
          })}

          {/* Final bay: an empty badge waiting for the next member */}
          <div
            ref={(el) => {
              bayRefs.current[divisions.length] = el;
            }}
            onFocusCapture={() => jumpTo(divisions.length, false)}
            className="flex shrink-0 items-start gap-14"
          >
            <div className="w-[340px] pt-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6BE6FF]">Open roles every semester</span>
              <h3 className="mt-3 font-display text-[clamp(2.3rem,3.6vw,3.4rem)] font-bold uppercase leading-[0.95] tracking-tight text-white">
                One badge
                <span className="block text-[#6BE6FF]">is still blank</span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#B8C7D9]">
                Pick a team, learn on real events, and get your name on the rack.
              </p>
              <button
                type="button"
                onClick={() => openJoin("General")}
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#6BE6FF] px-5 py-2.5 text-sm font-bold text-[#071120] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
              >
                Apply to ISTE
                <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
            <div className="relative">
              <span aria-hidden className="absolute -left-6 -right-6 top-[3px] h-[3px] rounded-full bg-gradient-to-r from-white/5 via-white/30 to-white/5" />
              <Hanging color={YOU_COLOR} strap={ROW0_STRAP + 40} width={geo.bw + 20} swing={swing} factor={1.2}>
                <OpenSlotBadge width={geo.bw + 20} />
              </Hanging>
            </div>
          </div>
        </motion.div>

        {/* Progress across divisions */}
        <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/5 bg-[#071120]/70 backdrop-blur-md" style={{ height: FOOTER_H }}>
          <div className="relative mx-auto h-full max-w-[1600px] px-[5vw]">
            <div className="absolute inset-x-[5vw] top-0 h-[2px] bg-white/10">
              <motion.div
                className="h-full origin-left"
                style={{ scaleX: scrollYProgress, backgroundColor: labels[active]?.color }}
              />
            </div>
            <nav aria-label="Divisions" className="flex h-full items-center">
              <ul className="flex w-full justify-between gap-2">
                {labels.map((l, i) => (
                  <li key={l.name}>
                    <button
                      type="button"
                      onClick={() => jumpTo(i)}
                      aria-current={i === active ? "true" : undefined}
                      className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                        i === active ? "text-[#071120]" : "text-[#94a3b8] hover:text-white"
                      }`}
                      style={i === active ? { backgroundColor: l.color } : undefined}
                    >
                      <span
                        aria-hidden
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: i === active ? "#071120" : l.color }}
                      />
                      {l.name}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Phones, small windows, reduced motion: stacked bays ───────────────── */

function StackedRack() {
  const swing = useScrollSwing();
  const bw = 140;
  return (
    <section id="teams" aria-labelledby="divisions-heading" className="relative border-t border-white/5">
      <div className="mx-auto max-w-7xl px-[5vw] pt-20">
        <SectionTitle />
      </div>

      {divisions.map((d, i) => {
        const members = divisionMembers[d.id] ?? [];
        return (
          <article
            key={d.id}
            id={`division-${d.id}`}
            aria-labelledby={`division-${d.id}-title`}
            className="relative overflow-hidden border-b border-white/5 py-14 last:border-b-0"
            style={{ scrollMarginTop: NAVBAR_H }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: `radial-gradient(70% 50% at 10% 20%, ${d.color}24, transparent 70%)` }}
            />
            <div className="relative mx-auto max-w-7xl px-[5vw]">
              <DivisionIntro d={d} index={i} count={members.length} pinned={false} />
            </div>
            <ul
              aria-label={`${d.name} members`}
              className="relative mt-8 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-[5vw] pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              style={{
                backgroundImage: "linear-gradient(90deg, rgba(255,255,255,0.05), rgba(255,255,255,0.28), rgba(255,255,255,0.05))",
                backgroundSize: "100% 3px",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "0 3px",
                backgroundAttachment: "local",
              }}
            >
              {members.map((m, k) => (
                <li key={m.id} className="shrink-0 snap-start">
                  <Hanging color={d.color} strap={k % 2 === 0 ? 22 : 46} width={bw} swing={swing} factor={0.6 + ((k * 37) % 10) / 25}>
                    <MiniBadge person={m} division={d} width={bw} />
                  </Hanging>
                </li>
              ))}
            </ul>
            <p className="relative mt-2 px-[5vw] text-xs text-[#94a3b8]">Swipe to see every badge</p>
          </article>
        );
      })}

      <div className="mx-auto max-w-7xl px-[5vw] py-14">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <OpenSlotBadge width={bw} />
          <div>
            <h3 className="font-display text-3xl font-bold uppercase leading-none text-white">
              One badge <span className="text-[#6BE6FF]">is still blank</span>
            </h3>
            <p className="mt-3 text-sm text-[#B8C7D9]">Pick a team, learn on real events, and get your name on the rack.</p>
            <button
              type="button"
              onClick={() => openJoin("General")}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#6BE6FF] px-5 py-2.5 text-sm font-bold text-[#071120]"
            >
              Apply to ISTE <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DivisionChapters() {
  const reduce = useReducedMotion();
  const wide = useMedia("(min-width: 1024px) and (min-height: 640px)");
  return wide && !reduce ? <PinnedRack /> : <StackedRack />;
}
