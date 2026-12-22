"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import Portrait from "./Portrait";
import { facultyMembers, studentLeaders, type Person } from "@/lib/data/team-people";

const FACULTY_GRADIENT = "#f59e0b, #6BE6FF";
const BOARD_GRADIENT = "#6BE6FF, #7b2fff";

function PersonCard({ person, gradient, index }: { person: Person; gradient: string; index: number }) {
  const filled = Boolean(person.name);
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group flex flex-col rounded-[22px] border border-white/[0.08] bg-[#0F1F35]/80 p-2 sm:p-3 backdrop-blur-sm transition-colors duration-300 hover:border-white/20"
    >
      <Portrait person={person} gradient={gradient} className="aspect-[4/5] w-full" />

      <div className="flex flex-1 flex-col px-1.5 pb-2 pt-3 sm:px-2 sm:pt-4">
        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#6BE6FF] sm:text-[0.7rem] sm:tracking-[0.18em]">
          {person.role}
        </span>
        <h3
          className={`mt-1 font-display text-base font-bold leading-snug sm:text-lg ${
            filled ? "text-white" : "text-white/45"
          }`}
        >
          {filled ? person.name : "To be announced"}
        </h3>
        {person.department && <p className="mt-0.5 text-xs text-[#B8C7D9]">{person.department}</p>}
        {person.bio && <p className="mt-2 hidden text-sm leading-relaxed text-[#B8C7D9] sm:block">{person.bio}</p>}

        {(person.linkedin || person.email) && (
          <div className="mt-auto flex gap-2 pt-4">
            {person.linkedin && (
              <a
                href={person.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`${person.name} on LinkedIn`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#071120] text-[#B8C7D9] transition-colors hover:border-[#0A66C2] hover:text-white"
              >
                <FaLinkedin size={14} />
              </a>
            )}
            {person.email && (
              <a
                href={`mailto:${person.email}`}
                aria-label={`Email ${person.name}`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#071120] text-[#B8C7D9] transition-colors hover:border-[#6BE6FF] hover:text-white"
              >
                <Mail size={14} />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

function GroupHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8C7D9]">{eyebrow}</span>
        <h3 className="font-display text-2xl font-bold text-white">{title}</h3>
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
    </div>
  );
}

export default function LeadershipSection() {
  return (
    <section id="leadership" className="relative px-[5vw] pb-20 pt-[calc(95px+3.5rem)]">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6BE6FF]">ISTE MBU Chapter</span>
            <h1 className="mt-1 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              Chapter Leadership
            </h1>
          </div>
          <p className="max-w-md text-sm text-[#B8C7D9]">
            Faculty guidance and student leads coordinating every technical initiative.
          </p>
        </motion.div>

        <GroupHeading eyebrow="Guidance" title="Faculty" />
        <div className="mb-16 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {facultyMembers.map((p, i) => (
            <PersonCard key={p.id} person={p} gradient={FACULTY_GRADIENT} index={i} />
          ))}
        </div>

        <GroupHeading eyebrow="Students" title="Executive Board" />
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {studentLeaders.map((p, i) => (
            <PersonCard key={p.id} person={p} gradient={BOARD_GRADIENT} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
