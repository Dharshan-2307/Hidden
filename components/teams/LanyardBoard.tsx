"use client";

import { useEffect, useRef, type ReactNode, type PointerEvent } from "react";
import { motion, useInView, useReducedMotion, useSpring } from "framer-motion";
import { LeaderIdCard, type BadgeTheme } from "./IdCards";
import { facultyMembers, studentLeaders } from "@/lib/data/team-people";

const FACULTY_THEME: BadgeTheme = { accent: "#f59e0b", ink: "#92400e", label: "Faculty" };
const BOARD_THEME: BadgeTheme = { accent: "#22d3ee", ink: "#0e7490", label: "Board" };

/** Strap lengths cycle so the row hangs unevenly, like real lanyards. */
const STRAP_LENGTHS = [64, 96, 76, 108];

/**
 * A card hanging from a strap. It swings into place when it scrolls into view,
 * leans toward the mouse, and swings back when the mouse leaves.
 */
function Lanyard({
  color,
  index,
  children,
}: {
  color: string;
  index: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-60px" });
  // Low damping = the card overshoots and settles like a pendulum.
  const rotate = useSpring(0, { stiffness: 70, damping: 4.5, mass: 1 });

  useEffect(() => {
    if (!inView || reduce) return;
    const t = setTimeout(() => {
      rotate.jump(index % 2 === 0 ? 9 : -9);
      rotate.set(0);
    }, index * 110);
    return () => clearTimeout(t);
  }, [inView, reduce, index, rotate]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width - 0.5; // -0.5 … 0.5
    rotate.set(dx * 12);
  };
  const onLeave = () => rotate.set(0);
  const onTap = () => {
    if (!reduce) rotate.set(rotate.get() + (index % 2 === 0 ? 6 : -6));
    setTimeout(() => rotate.set(0), 120);
  };

  const strap = STRAP_LENGTHS[index % STRAP_LENGTHS.length];

  return (
    <div ref={ref} className="flex justify-center">
      <motion.div
        className="flex w-full max-w-[250px] flex-col items-center"
        style={{ rotate, transformOrigin: "50% 0%" }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onPointerDown={onTap}
      >
        {/* anchor pin */}
        <span aria-hidden className="h-3 w-3 rounded-full border-2 border-white/40 bg-[#071120]" />
        {/* strap */}
        <span
          aria-hidden
          className="relative flex w-[18px] justify-center overflow-hidden rounded-b-sm"
          style={{
            height: strap,
            background: `linear-gradient(90deg, ${color}cc, ${color} 50%, ${color}cc)`,
          }}
        >
          <span
            className="whitespace-nowrap pt-2 text-[0.5rem] font-bold uppercase tracking-[0.3em] text-[#071120]/70"
            style={{ writingMode: "vertical-rl" }}
          >
            ISTE · MBU · ISTE · MBU
          </span>
        </span>
        {/* metal clip */}
        <span
          aria-hidden
          className="relative z-10 -mb-2 h-5 w-9 rounded-md border border-white/30 shadow-md"
          style={{ background: "linear-gradient(180deg, #e2e8f0, #94a3b8 55%, #cbd5e1)" }}
        />
        {children}
      </motion.div>
    </div>
  );
}

function Rail() {
  return (
    <div aria-hidden className="absolute inset-x-0 top-[5px] h-[3px] rounded-full bg-gradient-to-r from-transparent via-white/25 to-transparent" />
  );
}

export default function LanyardBoard() {
  return (
    <section id="leadership" className="relative px-[5vw] pb-24 pt-[calc(95px+3.5rem)]">
      <div className="mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6BE6FF]">ISTE MBU Chapter</span>
            <h1 className="mt-1 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-6xl">
              Meet the Team
            </h1>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#B8C7D9]">
            The faculty and students behind every ISTE event. Tap a card to flip it.
          </p>
        </motion.header>

        <Group eyebrow="Guidance" title="Faculty">
          {facultyMembers.map((p, i) => (
            <Lanyard key={p.id} color={FACULTY_THEME.accent} index={i}>
              <LeaderIdCard person={p} theme={FACULTY_THEME} idNumber={`ISTE/MBU/F${String(i + 1).padStart(2, "0")}`} />
            </Lanyard>
          ))}
        </Group>

        <Group eyebrow="Students" title="Executive Board">
          {studentLeaders.map((p, i) => (
            <Lanyard key={p.id} color={BOARD_THEME.accent} index={i + 1}>
              <LeaderIdCard person={p} theme={BOARD_THEME} idNumber={`ISTE/MBU/B${String(i + 1).padStart(2, "0")}`} />
            </Lanyard>
          ))}
        </Group>
      </div>
    </section>
  );
}

function Group({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <div className="mb-20 last:mb-0">
      <div className="mb-6">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8C7D9]">{eyebrow}</span>
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{title}</h2>
      </div>
      <div className="relative">
        <Rail />
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">{children}</div>
      </div>
    </div>
  );
}
