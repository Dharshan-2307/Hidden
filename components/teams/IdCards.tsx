"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, RotateCw } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import Portrait from "./Portrait";
import type { Person } from "@/lib/data/team-people";

/** Accent for a badge: `accent` for fills/rings, `ink` for text on the light card. */
export type BadgeTheme = { accent: string; ink: string; label: string };

/* ── Large flippable ID card (faculty + executive board) ─────────────── */
export function LeaderIdCard({
  person,
  theme,
  idNumber,
}: {
  person: Person;
  theme: BadgeTheme;
  idNumber: string;
}) {
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotion();
  const hasContact = Boolean(person.linkedin || person.email);

  return (
    <div className="relative w-full" style={{ perspective: 1200 }}>
      <motion.div
        className="grid w-full cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduce ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => setFlipped((f) => !f)}
      >
        {/* FRONT */}
        <div
          aria-hidden={flipped}
          className="relative flex flex-col overflow-hidden rounded-[18px] bg-[#f3f6fa] text-[#0b1220] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.65)] [grid-area:1/1]"
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
        >
          <SlotHole />
          <div className="flex items-center gap-2 px-4 pt-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-2.png" alt="" className="h-7 w-7 rounded-full object-cover ring-1 ring-black/10" />
            <div className="min-w-0 flex-1 leading-none">
              <div className="font-display text-sm font-bold tracking-tight">ISTE</div>
              <div className="mt-0.5 text-[0.52rem] font-semibold uppercase leading-tight tracking-[0.08em] text-[#475569]">
                MBU &amp; SVEC Chapter
              </div>
            </div>
          </div>

          <div className="relative px-4 pt-4">
            <Portrait
              person={person}
              gradient={`${theme.accent}, ${theme.accent}`}
              className="mx-auto aspect-square w-[72%]"
            />
            <span
              className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full px-2.5 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.14em] text-white shadow-md"
              style={{ backgroundColor: theme.ink }}
            >
              {theme.label}
            </span>
          </div>

          <div className="flex flex-1 flex-col items-center px-4 pb-4 pt-5 text-center">
            <h3 className="font-display text-base font-bold leading-tight sm:text-lg">
              {person.name || "To be announced"}
            </h3>
            <span
              className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] sm:text-[0.68rem]"
              style={{ color: theme.ink }}
            >
              {person.role}
            </span>
            {person.department && (
              <span className="mt-1 text-[0.68rem] leading-snug text-[#475569] sm:text-xs">{person.department}</span>
            )}
            <div className="mt-auto flex w-full items-end justify-between pt-4">
              <div className="text-left leading-tight">
                <div className="text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-[#64748b]">ID No.</div>
                <div className="text-[0.7rem] font-semibold tabular-nums">{idNumber}</div>
              </div>
              <span className="flex items-center gap-1 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-[#64748b]">
                <RotateCw size={11} aria-hidden /> Flip
              </span>
            </div>
          </div>
          <div className="h-1.5 w-full" style={{ backgroundColor: theme.accent }} />
        </div>

        {/* BACK */}
        <div
          aria-hidden={!flipped}
          className="relative flex flex-col overflow-hidden rounded-[18px] bg-[#f3f6fa] text-[#0b1220] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.65)] [grid-area:1/1]"
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <SlotHole />
          <div className="flex flex-1 flex-col px-4 pb-4 pt-8">
            <span className="text-[0.6rem] font-bold uppercase tracking-[0.18em]" style={{ color: theme.ink }}>
              {person.role}
            </span>
            <h3 className="mt-1 font-display text-base font-bold leading-tight sm:text-lg">
              {person.name || "To be announced"}
            </h3>
            <p className="mt-3 text-[0.78rem] leading-relaxed text-[#334155] sm:text-sm">
              {person.bio || "Details coming soon."}
            </p>

            {hasContact && (
              <div className="mt-4 flex gap-2">
                {person.linkedin && (
                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={flipped ? 0 : -1}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`${person.name} on LinkedIn`}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0b1220] text-white transition-colors hover:bg-[#0A66C2]"
                  >
                    <FaLinkedin size={14} />
                  </a>
                )}
                {person.email && (
                  <a
                    href={`mailto:${person.email}`}
                    tabIndex={flipped ? 0 : -1}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Email ${person.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0b1220] text-white transition-colors hover:bg-[#334155]"
                  >
                    <Mail size={14} />
                  </a>
                )}
              </div>
            )}

            <div className="mt-auto border-t border-dashed border-[#cbd5e1] pt-3 text-[0.6rem] leading-relaxed text-[#64748b]">
              <div className="flex justify-between">
                <span>Valid</span>
                <span className="font-semibold text-[#0b1220]">2025 – 26</span>
              </div>
              <div className="flex justify-between">
                <span>ID No.</span>
                <span className="font-semibold tabular-nums text-[#0b1220]">{idNumber}</span>
              </div>
            </div>
          </div>
          <div className="h-1.5 w-full" style={{ backgroundColor: theme.accent }} />
        </div>
      </motion.div>

      {/* Keyboard / screen-reader control for the flip */}
      <button
        type="button"
        aria-pressed={flipped}
        aria-label={`${flipped ? "Show front of" : "Show details for"} ${person.name || person.role}`}
        onClick={() => setFlipped((f) => !f)}
        className="sr-only focus:not-sr-only focus:absolute focus:bottom-2 focus:left-1/2 focus:z-10 focus:-translate-x-1/2 focus:rounded-full focus:bg-[#0b1220] focus:px-3 focus:py-1.5 focus:text-xs focus:text-white"
      >
        {flipped ? "Show front" : "Show details"}
      </button>
    </div>
  );
}

/* ── Compact badge (division members) ────────────────────────────────── */
export function MemberIdCard({ person, color }: { person: Person; color: string }) {
  const isLead = person.role === "Team Lead" || person.role === "Co-Lead";
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1828]/90 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-white/25 motion-reduce:hover:translate-y-0">
      <div className="h-1 w-full" style={{ backgroundColor: color }} />
      <span aria-hidden className="mx-auto mt-2 h-1.5 w-8 rounded-full bg-black/60 shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]" />
      <div className="px-3 pt-2">
        <Portrait person={person} gradient={`${color}, ${color}`} className="aspect-[4/5] w-full" />
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-2.5">
        <h4 className="text-sm font-semibold leading-tight text-white">{person.name || "To be announced"}</h4>
        <div className="mt-1 flex items-center gap-1.5">
          {isLead ? (
            <span
              className="rounded-full px-1.5 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[#071120]"
              style={{ backgroundColor: color }}
            >
              {person.role}
            </span>
          ) : (
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#94a3b8]">{person.role}</span>
          )}
        </div>
      </div>
    </article>
  );
}

function SlotHole() {
  return (
    <span
      aria-hidden
      className="absolute left-1/2 top-2.5 h-2 w-11 -translate-x-1/2 rounded-full bg-[#071120] shadow-[inset_0_1px_3px_rgba(0,0,0,0.9)]"
    />
  );
}
