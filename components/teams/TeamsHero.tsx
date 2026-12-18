"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Users, Layers } from "lucide-react";

export default function TeamsHero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative pt-36 pb-20 px-[5vw] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-10 items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/15 font-mono text-[11px] uppercase tracking-widest text-[#6BE6FF] mb-6">
              <Users size={13} /> ISTE MBU &bull; Chapter Directory
            </span>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white leading-[1.03]">
              The People Behind{" "}
              <span
                style={{ backgroundImage: "var(--grad)" }}
                className="text-transparent bg-clip-text inline-block"
              >
                Every Build
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#B8C7D9] max-w-2xl mt-5 leading-relaxed">
              Seven specialized student wings — from web engineering and event operations to
              design, drafting, and documentation — working together as one chapter.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-5">
            <div className="grid grid-cols-3 gap-6 w-full lg:w-auto border border-white/10 bg-[#0b1324]/75 backdrop-blur-md rounded-2xl px-6 py-4">
              <div>
                <div className="text-2xl font-mono font-bold text-white">7</div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                  Active Wings
                </div>
              </div>
              <div className="border-l border-white/10 pl-5">
                <div className="text-2xl font-mono font-bold text-[#00ffc8]">80+</div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                  Core Members
                </div>
              </div>
              <div className="border-l border-white/10 pl-5">
                <div className="text-2xl font-mono font-bold text-white">25+</div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                  Events Run
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollTo("leadership")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-gray-200 transition-colors cursor-pointer"
              >
                Leadership <ArrowDownRight size={16} />
              </button>
              <button
                onClick={() => scrollTo("teams")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-medium text-sm transition-colors cursor-pointer"
              >
                <Layers size={15} className="text-[#6BE6FF]" /> Explore Wings
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
