"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Award, Search, X } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";
import {
  DOMAIN_COLOR,
  PROJECT_DOMAINS,
  projects,
  type Project,
  type ProjectDomain,
  type ProjectStatus,
} from "@/lib/data/projects";
import type { Person } from "@/lib/data/team-people";

const STATUS_STYLE: Record<ProjectStatus, string> = {
  Live: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  "In development": "border-sky-400/40 bg-sky-400/10 text-sky-300",
  "Award winner": "border-amber-400/40 bg-amber-400/10 text-amber-300",
};

function StatusPill({ status }: { status: ProjectStatus }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur ${STATUS_STYLE[status]}`}>
      {status === "Live" && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />}
      {status === "Award winner" && <Award className="h-3 w-3" />}
      {status === "In development" && <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />}
      {status}
    </span>
  );
}

function AvatarStack({ people, size = 30, max = 4 }: { people: Person[]; size?: number; max?: number }) {
  const shown = people.slice(0, max);
  const extra = people.length - shown.length;
  return (
    <div className="flex items-center">
      {shown.map((p, i) => (
        <img
          key={p.id}
          src={p.photo}
          alt={p.name}
          title={p.name}
          className="rounded-full border-2 border-[#0b1120] object-cover"
          style={{ width: size, height: size, marginLeft: i === 0 ? 0 : -size / 3 }}
        />
      ))}
      {extra > 0 && (
        <span
          className="flex items-center justify-center rounded-full border-2 border-[#0b1120] bg-white/10 text-[11px] font-semibold text-white"
          style={{ width: size, height: size, marginLeft: -size / 3 }}
        >
          +{extra}
        </span>
      )}
    </div>
  );
}

function StackChips({ stack, limit }: { stack: string[]; limit?: number }) {
  const shown = limit ? stack.slice(0, limit) : stack;
  const rest = stack.length - shown.length;
  return (
    <div className="flex flex-wrap gap-1.5">
      {shown.map((s) => (
        <span key={s} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-white/75">
          {s}
        </span>
      ))}
      {rest > 0 && <span className="px-1 py-0.5 text-[11px] font-medium text-white/45">+{rest}</span>}
    </div>
  );
}

/* Browser-window frame that wraps the featured screenshot. */
function BrowserFrame({ project }: { project: Project }) {
  const color = DOMAIN_COLOR[project.domain];
  const host = project.demo ? project.slug + ".iste-mbu.dev" : "github.com/iste-mbu/" + project.slug;
  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1120] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
      style={{ boxShadow: `0 30px 90px -30px ${color}55` }}
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex-1 truncate rounded-md bg-white/[0.05] px-3 py-1 text-center text-[11px] text-white/50">{host}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0" style={{ background: `linear-gradient(160deg, transparent 45%, ${color}33)` }} />
      </div>
    </div>
  );
}

function FeaturedProject({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const color = DOMAIN_COLOR[project.domain];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <button onClick={onOpen} className="block w-full text-left" aria-label={`Open ${project.title}`}>
          <BrowserFrame project={project} />
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color }}>
            Featured · {project.domain}
          </span>
          <StatusPill status={project.status} />
        </div>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">{project.title}</h2>
        <p className="mt-2 text-lg text-white/80">{project.tagline}</p>
        <p className="mt-4 leading-relaxed text-white/60">{project.description}</p>

        {project.highlight && (
          <div className="mt-5 flex items-center gap-3 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] px-4 py-3 text-sm text-amber-200">
            <Award className="h-4 w-4 shrink-0" />
            {project.highlight}
          </div>
        )}

        <div className="mt-5">
          <StackChips stack={project.stack} />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <div className="flex items-center gap-3">
            <AvatarStack people={project.members} size={36} max={5} />
            <span className="text-sm text-white/60">
              Built by <span className="font-semibold text-white">{project.members.length} members</span>
            </span>
          </div>
          <div className="flex gap-2">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/85 transition hover:border-white/40 hover:text-white"
              >
                <Github className="h-4 w-4" /> Code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#071120] transition hover:brightness-110"
                style={{ background: color }}
              >
                Live demo <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const color = DOMAIN_COLOR[project.domain];
  const [spot, setSpot] = useState({ x: 50, y: 50, on: false });

  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: Math.min(index, 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      onClick={onOpen}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setSpot({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, on: true });
      }}
      onMouseLeave={() => setSpot((s) => ({ ...s, on: false }))}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1120]/80 text-left transition-[transform,border-color] duration-300 hover:-translate-y-1.5"
      style={{ borderColor: spot.on ? `${color}66` : undefined }}
    >
      {/* cursor spotlight */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: spot.on ? 1 : 0,
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, ${color}1f, transparent 60%)`,
        }}
      />

      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-[#0b1120]/20 to-transparent" />
        <div className="absolute left-3 top-3">
          <StatusPill status={project.status} />
        </div>
        <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[11px] font-semibold text-white/80 backdrop-blur">
          {project.year}
        </span>
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-5">
        <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
          {project.domain}
        </span>
        <h3 className="mt-2 font-display text-xl font-bold text-white">{project.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-white/65">{project.tagline}</p>
        <div className="mt-4">
          <StackChips stack={project.stack} limit={3} />
        </div>
        <div className="mt-auto flex items-center justify-between pt-5">
          <AvatarStack people={project.members} />
          <span className="inline-flex items-center gap-1 text-sm font-medium text-white/60 transition group-hover:text-white">
            Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const color = DOMAIN_COLOR[project.domain];
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 px-4 pb-4 pt-[104px] backdrop-blur-sm"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[calc(100dvh-120px)] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0b1120]"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white/80 backdrop-blur transition hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="relative aspect-[16/7] overflow-hidden">
          <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] to-transparent" />
        </div>
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color }}>
              {project.domain} · {project.year}
            </span>
            <StatusPill status={project.status} />
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold text-white">{project.title}</h2>
          <p className="mt-1 text-white/75">{project.tagline}</p>
          <p className="mt-4 leading-relaxed text-white/60">{project.description}</p>

          {project.highlight && (
            <div className="mt-5 flex items-center gap-3 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] px-4 py-3 text-sm text-amber-200">
              <Award className="h-4 w-4 shrink-0" />
              {project.highlight}
            </div>
          )}

          <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Built with</h3>
          <div className="mt-2">
            <StackChips stack={project.stack} />
          </div>

          <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Team</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {project.members.map((p) => (
              <li key={p.id} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
                <img src={p.photo} alt="" className="h-10 w-10 rounded-full object-cover" />
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white">{p.name}</div>
                  <div className="truncate text-xs text-white/50">{p.role}</div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/85 transition hover:border-white/40 hover:text-white"
              >
                <Github className="h-4 w-4" /> View code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#071120] transition hover:brightness-110"
                style={{ background: color }}
              >
                Live demo <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** "Member projects" section shown on /achievements. */
export default function MemberProjects() {
  const [domain, setDomain] = useState<"All" | ProjectDomain>("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Project | null>(null);

  const featured = projects.find((p) => p.featured) ?? projects[0];
  const builders = new Set(projects.flatMap((p) => p.members.map((m) => m.id))).size;
  const liveCount = projects.filter((p) => p.status !== "In development").length;

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: projects.length };
    for (const p of projects) c[p.domain] = (c[p.domain] ?? 0) + 1;
    return c;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (domain !== "All" && p.domain !== domain) return false;
      if (!q) return true;
      return [p.title, p.tagline, ...p.stack, ...p.members.map((m) => m.name)].join(" ").toLowerCase().includes(q);
    });
  }, [domain, query]);

  return (
    <section id="projects" className="relative z-10 scroll-mt-[95px] border-t border-white/5 py-20" aria-labelledby="projects-heading">
      <div className="container mx-auto px-[5vw]">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Member projects</span>
            <h2 id="projects-heading" className="mt-1 font-display text-3xl font-bold text-white sm:text-5xl">
              Built by our members
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/60">
            Apps, devices and models our members designed and shipped, from hackathon builds to tools the campus uses every day.
          </p>
        </div>

        <dl className="mt-8 flex flex-wrap gap-3">
          {[
            { k: "Projects", v: projects.length, c: "#22d3ee" },
            { k: "Builders", v: builders, c: "#a78bfa" },
            { k: "Live or awarded", v: liveCount, c: "#34d399" },
            { k: "Domains", v: PROJECT_DOMAINS.length, c: "#fb923c" },
          ].map((s) => (
            <div key={s.k} className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 backdrop-blur">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">{s.k}</dt>
              <dd className="mt-0.5 font-display text-2xl font-bold" style={{ color: s.c }}>
                {s.v}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-14">
          <FeaturedProject project={featured} onOpen={() => setOpen(featured)} />
        </div>

        <div className="mt-20 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">All projects</h3>
            <p className="mt-2 text-sm text-white/60">Filter by domain or search by name, tech or member.</p>
          </div>
          <label className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, tech, people"
              aria-label="Search projects"
              className="w-full rounded-full border border-white/10 bg-white/[0.04] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-cyan-300/50 focus:bg-white/[0.06]"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects by domain">
          {(["All", ...PROJECT_DOMAINS] as const).map((d) => {
            const active = domain === d;
            const c = d === "All" ? "#e2e8f0" : DOMAIN_COLOR[d];
            return (
              <button
                key={d}
                type="button"
                aria-pressed={active}
                onClick={() => setDomain(d)}
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition"
                style={{
                  borderColor: active ? c : "rgba(255,255,255,0.1)",
                  background: active ? `${c}1a` : "rgba(255,255,255,0.02)",
                  color: active ? "#fff" : "rgba(255,255,255,0.65)",
                }}
              >
                <span className="h-2 w-2 rounded-full" style={{ background: c }} />
                {d}
                <span className="text-xs text-white/40">{counts[d] ?? 0}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} onOpen={() => setOpen(p)} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-white/15 p-10 text-center text-white/55">
            No projects match that search.{" "}
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setDomain("All");
              }}
              className="font-semibold text-cyan-300 hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>{open && <ProjectModal project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
