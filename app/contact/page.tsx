"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Play, Send } from "lucide-react";
import { FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import {
  contactInfo,
  instagramPreview,
  linkedinPosts,
  socialLinks,
  youtubeVideos,
} from "@/lib/data/contact";

const IG_GRADIENT = "linear-gradient(45deg, #f58529, #dd2a7b 50%, #8134af)";
const LI_BLUE = "#0A66C2";
const YT_RED = "#FF0033";

const rise = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

function SectionText({
  eyebrow,
  eyebrowColor,
  title,
  body,
  points,
  cta,
}: {
  eyebrow: React.ReactNode;
  eyebrowColor: string;
  title: string;
  body: string;
  points: string[];
  cta: React.ReactNode;
}) {
  return (
    <motion.div {...rise}>
      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: eyebrowColor }}>
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">{title}</h2>
      <p className="mt-4 max-w-lg leading-relaxed text-white/65">{body}</p>
      <ul className="mt-5 space-y-2">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-3 text-sm text-white/75">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: eyebrowColor }} />
            {p}
          </li>
        ))}
      </ul>
      <div className="mt-7">{cta}</div>
    </motion.div>
  );
}

/* ── Instagram: phone mockup with a profile grid ────────────────────── */
function InstagramPhone() {
  const ig = socialLinks.instagram;
  return (
    <motion.div {...rise} className="relative mx-auto w-[min(320px,86vw)]">
      <div aria-hidden className="absolute -inset-10 -z-10 rounded-full opacity-40 blur-3xl" style={{ background: IG_GRADIENT }} />
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative overflow-hidden rounded-[46px] border-[10px] border-[#161922] bg-[#0b0d12] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]"
      >
        {/* status bar + notch */}
        <div className="relative flex h-8 items-center justify-between px-6 text-[10px] font-semibold text-white/80">
          <span>9:41</span>
          <span className="absolute left-1/2 top-1.5 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
          <span>5G</span>
        </div>

        {/* profile header */}
        <div className="px-4 pt-2">
          <div className="text-center text-sm font-semibold text-white">{ig.handle}</div>
          <div className="mt-3 flex items-center gap-4">
            <div className="rounded-full p-[2.5px]" style={{ background: IG_GRADIENT }}>
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#0b0d12] bg-white">
                <img src="/logo-2.png" alt="" className="h-11 w-11 object-contain" />
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-white">ISTE MBU</div>
              <div className="text-[11px] leading-snug text-white/60">Student chapter · MBU &amp; SVEC, Tirupati. Events, workshops and wins.</div>
            </div>
          </div>
          <a
            href={ig.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-lg py-1.5 text-center text-xs font-semibold text-white"
            style={{ background: "#0095f6" }}
          >
            Follow
          </a>

          {/* story highlights */}
          <div className="mt-3 flex justify-between">
            {["Events", "Workshops", "Hacks", "Team"].map((h, i) => (
              <div key={h} className="flex flex-col items-center gap-1">
                <div className="h-11 w-11 overflow-hidden rounded-full border border-white/20 p-[2px]">
                  <img src={instagramPreview[i].image} alt="" className="h-full w-full rounded-full object-cover" />
                </div>
                <span className="text-[9px] text-white/70">{h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* post grid */}
        <div className="mt-3 grid grid-cols-3 gap-[2px] border-t border-white/10 pt-[2px]">
          {instagramPreview.map((p) => (
            <a
              key={p.image}
              href={ig.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden"
              aria-label={p.caption}
            >
              <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <span className="absolute inset-0 flex items-center justify-center bg-black/55 px-1 text-center text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                {p.caption}
              </span>
            </a>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── LinkedIn: company page card + recent posts ─────────────────────── */
function LinkedInPage() {
  const li = socialLinks.linkedin;
  return (
    <motion.div {...rise} className="relative">
      <div aria-hidden className="absolute -inset-8 -z-10 rounded-[40px] opacity-25 blur-3xl" style={{ background: LI_BLUE }} />
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f141c]">
        <div
          className="relative h-28"
          style={{
            background: `linear-gradient(120deg, ${LI_BLUE}, #0b3d73 55%, #071120)`,
          }}
        >
          <div
            aria-hidden
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />
        </div>
        <div className="px-5 pb-5">
          <div className="relative z-10 -mt-10 flex items-end justify-between gap-3">
            <div className="flex h-20 w-20 items-center justify-center rounded-xl border-4 border-[#0f141c] bg-white">
              <img src="/logo-2.png" alt="" className="h-14 w-14 object-contain" />
            </div>
            <a
              href={li.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-1 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold text-white transition hover:brightness-110"
              style={{ background: LI_BLUE }}
            >
              + Follow
            </a>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold text-white">{li.name}</h3>
          <p className="text-sm text-white/65">Indian Society for Technical Education · Student chapter</p>
          <p className="mt-1 text-xs text-white/45">Higher Education · Tirupati, Andhra Pradesh</p>
        </div>

        <div className="space-y-3 border-t border-white/10 bg-black/20 p-4">
          {linkedinPosts.map((post) => (
            <div key={post.text} className="rounded-xl border border-white/10 bg-[#0f141c] p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white">
                  <img src="/logo-2.png" alt="" className="h-6 w-6 object-contain" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-white">{li.name}</div>
                  <div className="text-[11px] text-white/45">{post.when} · Public</div>
                </div>
                <span className="rounded-full border px-2 py-0.5 text-[10px] font-semibold" style={{ borderColor: `${LI_BLUE}88`, color: "#70b5f9" }}>
                  {post.tag}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/75">{post.text}</p>
              <div className="mt-3 flex gap-5 border-t border-white/5 pt-2.5 text-xs font-medium text-white/45">
                <span>Like</span>
                <span>Comment</span>
                <span>Repost</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ── YouTube: player + up next ───────────────────────────────────────── */
function YouTubePlayer() {
  const yt = socialLinks.youtube;
  const [active, setActive] = useState(0);
  const main = youtubeVideos[active];
  return (
    <motion.div {...rise} className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
      <a
        href={yt.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block self-start overflow-hidden rounded-2xl border border-white/10 bg-black"
        aria-label={`Watch ${main.title} on YouTube`}
      >
        <div className="relative aspect-video">
          <img key={main.image} src={main.image} alt="" className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/30" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl shadow-[0_10px_40px_rgba(255,0,51,0.5)] transition-transform group-hover:scale-110" style={{ background: YT_RED }}>
            <Play className="h-7 w-7 fill-white text-white" />
          </span>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <div className="font-display text-lg font-bold text-white sm:text-2xl">{main.title}</div>
            <div className="mt-3 flex items-center gap-3 text-xs text-white/70">
              <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/25">
                <span className="absolute inset-y-0 left-0 w-1/3 rounded-full" style={{ background: YT_RED }} />
              </span>
              <span>{main.length}</span>
            </div>
          </div>
        </div>
      </a>

      <div className="flex flex-col gap-3">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Up next</div>
        {youtubeVideos.map((v, i) => (
          <button
            key={v.title}
            onClick={() => setActive(i)}
            className={`group flex items-center gap-3 rounded-xl border p-2 text-left transition ${
              i === active ? "border-[#FF0033]/50 bg-[#FF0033]/[0.07]" : "border-white/10 bg-white/[0.02] hover:border-white/25"
            }`}
            aria-pressed={i === active}
          >
            <span className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-lg">
              <img src={v.image} alt="" loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1 text-[10px] font-semibold text-white">{v.length}</span>
            </span>
            <span className="min-w-0">
              <span className="line-clamp-2 text-sm font-semibold text-white/90">{v.title}</span>
              <span className="mt-1 block text-[11px] text-white/45">ISTE MBU</span>
            </span>
          </button>
        ))}
      </div>
    </motion.div>
  );
}

/* ── Message form (opens the visitor's mail app) ─────────────────────── */
function MessageForm() {
  const [form, setForm] = useState({ name: "", email: "", topic: "General question", message: "" });
  const [sent, setSent] = useState(false);
  const topics = ["General question", "Join the chapter", "Event collaboration", "Sponsorship", "Add my project"];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[${form.topic}] Message from ${form.name}`;
    const body = `${form.message}\n\n${form.name}\n${form.email}`;
    window.location.href = `mailto:${contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-cyan-300/60 focus:bg-white/[0.06]";

  return (
    <motion.form {...rise} onSubmit={submit} className="rounded-2xl border border-white/10 bg-[#0b1120]/80 p-6 backdrop-blur sm:p-8">
      <h3 className="font-display text-2xl font-bold text-white">Write to us</h3>
      <p className="mt-1 text-sm text-white/55">Your mail app opens with the message ready to send.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-white/60">Name</span>
          <input required minLength={2} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} placeholder="Your name" autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-white/60">Email</span>
          <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} placeholder="you@example.com" autoComplete="email" />
        </label>
      </div>
      <fieldset className="mt-4">
        <legend className="mb-2 text-xs font-semibold text-white/60">Topic</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => setForm({ ...form, topic: t })}
              aria-pressed={form.topic === t}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                form.topic === t ? "border-cyan-300/70 bg-cyan-300/10 text-white" : "border-white/10 text-white/60 hover:border-white/25"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="mt-4 block">
        <span className="mb-1.5 block text-xs font-semibold text-white/60">Message</span>
        <textarea required minLength={10} rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${field} resize-none`} placeholder="How can we help?" />
      </label>
      <button
        type="submit"
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-[#071120] transition hover:brightness-110"
      >
        {sent ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
        {sent ? "Opened in your mail app" : "Send message"}
      </button>
    </motion.form>
  );
}

function DirectCards() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${contactInfo.email}`;
    }
  };
  const card = "rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur";
  return (
    <motion.div {...rise} className="flex flex-col gap-4">
      <div className={card}>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">
          <Mail className="h-4 w-4" /> Email
        </div>
        <a href={`mailto:${contactInfo.email}`} className="mt-2 block break-all font-display text-lg font-semibold text-white hover:text-cyan-200">
          {contactInfo.email}
        </a>
        <button onClick={copy} className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-white/55 transition hover:text-white">
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy address"}
        </button>
      </div>
      <div className={card}>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-purple-300">
          <Phone className="h-4 w-4" /> Phone
        </div>
        <a href={contactInfo.phoneHref} className="mt-2 block font-display text-lg font-semibold text-white hover:text-purple-200">
          {contactInfo.phone}
        </a>
        <p className="mt-1 text-xs text-white/45">Mon to Sat, 9 am to 5 pm</p>
      </div>
      <div className={card}>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
          <MapPin className="h-4 w-4" /> Visit
        </div>
        <p className="mt-2 font-display text-lg font-semibold text-white">{contactInfo.address}</p>
        <a
          href={contactInfo.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-white/55 transition hover:text-white"
        >
          Open in Maps <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.div>
  );
}

export default function ContactPage() {
  const channels = [
    { label: "Instagram", handle: `@${socialLinks.instagram.handle}`, href: "#instagram", icon: FaInstagram, bg: IG_GRADIENT },
    { label: "LinkedIn", handle: socialLinks.linkedin.name, href: "#linkedin", icon: FaLinkedinIn, bg: LI_BLUE },
    { label: "YouTube", handle: socialLinks.youtube.handle, href: "#youtube", icon: FaYoutube, bg: YT_RED },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#070a12] text-white">
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background: [
              "radial-gradient(ellipse 55% 40% at 10% 5%, rgba(221,42,123,0.13), transparent 65%)",
              "radial-gradient(ellipse 50% 40% at 90% 10%, rgba(10,102,194,0.16), transparent 65%)",
              "radial-gradient(ellipse 60% 45% at 50% 105%, rgba(255,0,51,0.08), transparent 70%)",
            ].join(", "),
          }}
        />
      </div>

      {/* 1. Title + channel switchboard */}
      <section className="relative z-10 pb-16 pt-[calc(95px+3.5rem)]">
        <div className="container mx-auto px-[5vw]">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Contact us</span>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Let&apos;s{" "}
            <span className="relative inline-block">
              <span className="relative z-10">talk</span>
              <span aria-hidden className="absolute inset-x-[-0.15em] bottom-[0.08em] z-0 h-[0.38em] -skew-x-6 rounded-sm bg-cyan-400/40" />
            </span>
            .
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Questions about joining, an event you want to run with us, or a project to feature. Pick the channel that suits you, or write to us directly below.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {channels.map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-white/25"
              >
                <span aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40" style={{ background: c.bg }} />
                <span className="relative flex h-11 w-11 items-center justify-center rounded-xl text-white" style={{ background: c.bg }}>
                  <c.icon className="h-5 w-5" />
                </span>
                <div className="relative mt-4 font-display text-lg font-bold text-white">{c.label}</div>
                <div className="relative flex items-center justify-between text-sm text-white/55">
                  <span className="truncate">{c.handle}</span>
                  <ArrowUpRight className="h-4 w-4 rotate-90 transition-transform group-hover:translate-y-0.5" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Instagram */}
      <section id="instagram" className="relative z-10 scroll-mt-[95px] border-t border-white/5 py-24">
        <div className="container mx-auto grid items-center gap-14 px-[5vw] lg:grid-cols-2">
          <SectionText
            eyebrow={<><FaInstagram className="h-4 w-4" /> Instagram</>}
            eyebrowColor="#f472b6"
            title="Behind the scenes, every week"
            body="Event photos, reels from workshops, and the first word on registrations. If you want to know what the chapter is up to right now, start here."
            points={["Event announcements and registration links", "Reels from workshops and hackathons", "Member spotlights and results"]}
            cta={
              <a
                href={socialLinks.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
                style={{ background: IG_GRADIENT }}
              >
                Follow @{socialLinks.instagram.handle} <ArrowUpRight className="h-4 w-4" />
              </a>
            }
          />
          <InstagramPhone />
        </div>
      </section>

      {/* 3. LinkedIn */}
      <section id="linkedin" className="relative z-10 scroll-mt-[95px] border-t border-white/5 py-24">
        <div className="container mx-auto grid items-center gap-14 px-[5vw] lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <LinkedInPage />
          </div>
          <div className="order-1 lg:order-2">
            <SectionText
              eyebrow={<><FaLinkedinIn className="h-4 w-4" /> LinkedIn</>}
              eyebrowColor="#70b5f9"
              title="For partners, alumni and recruiters"
              body="Our professional page covers chapter achievements, industry talks and collaboration calls. It is the best place for companies and institutions to reach us."
              points={["Achievements and competition results", "Industry talks and alumni sessions", "Collaboration and sponsorship updates"]}
              cta={
                <a
                  href={socialLinks.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
                  style={{ background: LI_BLUE }}
                >
                  Follow on LinkedIn <ArrowUpRight className="h-4 w-4" />
                </a>
              }
            />
          </div>
        </div>
      </section>

      {/* 4. YouTube */}
      <section id="youtube" className="relative z-10 scroll-mt-[95px] border-t border-white/5 py-24">
        <div className="container mx-auto px-[5vw]">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <motion.div {...rise}>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#ff4d6d]">
                <FaYoutube className="h-4 w-4" /> YouTube
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">Missed a session? Watch it here</h2>
              <p className="mt-4 max-w-xl leading-relaxed text-white/65">
                Full workshop recordings, event recaps and talks from alumni, so you can learn at your own pace.
              </p>
            </motion.div>
            <motion.a
              {...rise}
              href={socialLinks.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 lg:self-auto"
              style={{ background: YT_RED }}
            >
              <FaYoutube className="h-4 w-4" /> Subscribe to {socialLinks.youtube.handle}
            </motion.a>
          </div>
          <YouTubePlayer />
        </div>
      </section>

      {/* 5. Direct contact */}
      <section id="message" className="relative z-10 scroll-mt-[95px] border-t border-white/5 py-24">
        <div className="container mx-auto grid gap-6 px-[5vw] lg:grid-cols-[1.5fr_1fr]">
          <MessageForm />
          <DirectCards />
        </div>
      </section>
    </div>
  );
}
