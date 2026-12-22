"use client";

import { useState, useEffect, useMemo } from "react";
import { useAdmin } from "@/context/AdminContext";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  ExternalLink,
  ArrowRight,
  X,
  Clock,
  Trophy,
  Users,
  Sparkles,
  Filter,
  CheckCircle2,
  ChevronRight,
  MessageSquare,
  Award,
  Radio,
  Layers
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CountUp from "react-countup";
import { FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import ClickSpark from "@/components/ui/ClickSpark";

/* Deterministic date formatter ensuring SSR and Client render identical strings */
function formatDate(dateStr: string) {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const day = String(d.getDate()).padStart(2, "0");
    const month = months[d.getMonth()];
    const year = d.getFullYear();
    return `${month} ${day}, ${year}`;
  } catch {
    return dateStr;
  }
}

function formatDateTime(dateStr: string) {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const day = String(d.getDate()).padStart(2, "0");
    const month = months[d.getMonth()];
    const year = d.getFullYear();
    let hours = d.getHours();
    const minutes = String(d.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${month} ${day}, ${year} · ${hours}:${minutes} ${ampm}`;
  } catch {
    return dateStr;
  }
}

const CLUB_DOMAINS = [
  "Technical",
  "Non-Technical",
  "Hackathons",
  "Robotics & IoT",
  "Design & Media",
  "Cultural",
];

export default function EventsPage() {
  const { events } = useAdmin();
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [activeView, setActiveView] = useState<"upcoming" | "completed">("upcoming");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [domainIndex, setDomainIndex] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [feedbackData, setFeedbackData] = useState({ name: "", email: "", feedback: "" });

  useEffect(() => {
    setIsMounted(true);
    const timer = setInterval(() => {
      setDomainIndex((prev) => (prev + 1) % CLUB_DOMAINS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  // Comprehensive mock events catalogue (Upcoming & Completed)
  const dummyEvents = useMemo(() => [
    {
      id: 1,
      name: "HackNova 2026: National 24h Hackathon",
      category: "Hackathon",
      description: "The flagship 24-hour collegiate hackathon bringing 500+ builders together to engineer production-grade prototypes across AI Agents, High-Throughput Systems, and Decentralized Infrastructure.",
      date: "2026-04-18T09:00",
      location: "Main Auditorium & Innovation Lab",
      poster: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
      formLink: "https://forms.google.com",
      type: "upcoming",
      statBadge: "₹1,00,000 Cash Pool",
      highlights: ["₹1,00,000 Cash Pool", "24-Hour Code Sprint", "Hardware & Cloud Grants", "VC & Industry Mentors"]
    },
    {
      id: 2,
      name: "EdgeCraft: TinyML & Embedded Vision",
      category: "Workshop",
      description: "An intensive hands-on lab on compiling quantized vision neural nets onto ESP32-S3 and Raspberry Pi microcomputers. Complete hardware kits and sensor arrays provided on arrival.",
      date: "2026-04-26T10:00",
      location: "Systems & Embedded IoT Lab (Room 304)",
      poster: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
      formLink: "https://forms.google.com",
      type: "upcoming",
      statBadge: "Hardware Kits Provided",
      highlights: ["Hardware Kits Provided", "Microcontroller Flashing", "Edge AI Certification", "Live Benchmarking"]
    },
    {
      id: 3,
      name: "CodeSprint: Algorithmic Blitz",
      category: "Contest",
      description: "High-speed 3-hour competitive programming showdown. Tackle complex dynamic programming, graph topologies, and concurrency bottlenecks on our custom arena server.",
      date: "2026-05-09T14:00",
      location: "Turing Computing Arena & Online",
      poster: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
      formLink: "https://forms.google.com",
      type: "upcoming",
      statBadge: "ELO Rating Arena",
      highlights: ["Live ELO Rating", "Top 10 Fast-Track Interviews", "Mechanical Keyboards & Swag", "3 Hours Blitz"]
    },
    {
      id: 4,
      name: "DevForge: Production Next.js Architecture",
      category: "Workshop",
      description: "Deep-dive engineering workshop on scalable full-stack web applications: React Server Components, Server Actions, streaming SSR, Redis caching, and resilient database schemas.",
      date: "2026-05-23T11:00",
      location: "Seminar Hall 2",
      poster: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
      formLink: "https://forms.google.com",
      type: "upcoming",
      statBadge: "Next.js 15 Deep-Dive",
      highlights: ["Fullstack Next.js 15", "Edge Deployments", "Live Code Review", "Verified Credential"]
    },
    {
      id: 5,
      name: "HackNova 2024",
      category: "Hackathon",
      description: "Over 450 participants and 80 teams built real-world solutions under 24 hours of non-stop development. The winning team built an offline edge vision tool for rural crop diagnostics.",
      date: "2024-10-15T09:00",
      year: "2024",
      location: "Main Auditorium",
      poster: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
      formLink: "#",
      type: "completed",
      statBadge: "450+ Hackers · 80 Teams",
      highlights: ["450 Participants", "80 Projects Deployed", "₹75,000 Awarded", "24h Code Sprint"]
    },
    {
      id: 6,
      name: "NeuralCraft: AI & Vision Symposium",
      category: "Symposium",
      description: "A two-day symposium demystifying transformer attention mechanisms, diffusion pipelines, and self-supervised training with industry researchers.",
      date: "2024-08-23T10:00",
      year: "2024",
      location: "CS Block, Auditorium A",
      poster: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
      formLink: "#",
      type: "completed",
      statBadge: "180 Attendees · 8 Papers",
      highlights: ["180 Attendees", "Hands-on PyTorch Labs", "Transformer Deep Dive", "8 Research Papers"]
    },
    {
      id: 7,
      name: "RoboClash: Autonomous Arena Derby",
      category: "Robotics",
      description: "High-voltage collegiate robotics tournament featuring line-following time trials, obstacle evasion rovers, and fighting bot skirmishes in the main arena.",
      date: "2024-11-05T13:00",
      year: "2024",
      location: "Indoor Sports Complex Arena",
      poster: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1200&q=80",
      formLink: "#",
      type: "completed",
      statBadge: "40 Combat Bots · 5 Tracks",
      highlights: ["40 Combat Bots", "5 Arena Tracks", "Live Video Telemetry", "₹50,000 Prize Pool"]
    },
    {
      id: 8,
      name: "WebForge Expo: 12-Hour Sprint",
      category: "Sprint",
      description: "30 teams raced against the clock to design, develop, and launch functional web apps evaluated on UX ergonomics, performance scores, and technical depth.",
      date: "2024-09-08T09:30",
      year: "2024",
      location: "Campus Tech Park Hub",
      poster: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      formLink: "#",
      type: "completed",
      statBadge: "120 Devs · 30 Shipped",
      highlights: ["120 Developers", "30 Live Projects", "100% Edge Deployed", "Live Audience Voting"]
    },
    {
      id: 9,
      name: "CloudScale: Kubernetes & Cloud Masterclass",
      category: "Bootcamp",
      description: "Comprehensive engineering masterclass on container orchestration, Helm charts, distributed tracing, and production-grade CI/CD pipelines on AWS.",
      date: "2024-04-12T10:00",
      year: "2024",
      location: "Virtual Computing Lab",
      poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
      formLink: "#",
      type: "completed",
      statBadge: "210 Certified Engineers",
      highlights: ["210 Certified", "Live Cluster Provisioning", "$100 Cloud Credits Per Attendee"]
    }
  ], []);

  const allEvents = useMemo(() => {
    if (events && events.length > 0) {
      const customIds = new Set(events.map(e => e.id));
      const filteredCatalog = dummyEvents.filter(d => !customIds.has(d.id));
      return [...events, ...filteredCatalog];
    }
    return dummyEvents;
  }, [events, dummyEvents]);
  const upcomingEvents = useMemo(() => allEvents.filter(e => e.type === "upcoming" || e.status === "upcoming"), [allEvents]);
  const completedEvents = useMemo(() => allEvents.filter(e => e.type === "completed" || e.status === "completed"), [allEvents]);

  // Nearest upcoming event for countdown and spotlight
  const nextEvent = upcomingEvents[0] || null;
  const remainingUpcomingEvents = upcomingEvents.slice(1);

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    if (!nextEvent) return;
    const target = new Date(nextEvent.date).getTime();

    const updateTimer = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [nextEvent]);

  // Categories list
  const categories = useMemo(() => {
    const list = activeView === "upcoming" ? upcomingEvents : completedEvents;
    const set = new Set<string>();
    list.forEach(e => {
      if (e.category) set.add(e.category);
    });
    return ["All", ...Array.from(set)];
  }, [activeView, upcomingEvents, completedEvents]);

  // Filtered lists
  const filteredRemainingUpcoming = useMemo(() => {
    if (selectedCategory === "All") return remainingUpcomingEvents;
    return remainingUpcomingEvents.filter(e => e.category === selectedCategory);
  }, [remainingUpcomingEvents, selectedCategory]);

  const filteredCompletedEvents = useMemo(() => {
    if (selectedCategory === "All") return completedEvents;
    return completedEvents.filter(e => e.category === selectedCategory);
  }, [completedEvents, selectedCategory]);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      localStorage.setItem("iste_feedback", JSON.stringify(feedbackData));
    }
    setIsFeedbackOpen(false);
    setFeedbackData({ name: "", email: "", feedback: "" });
    alert("Thank you! Your feedback has been saved.");
  };

  return (
    <ClickSpark
      sparkColor={["#00ffc8", "#7b2fff", "#00d4ff", "#ffffff"]}
      sparkSize={14}
      sparkRadius={28}
      sparkCount={9}
      duration={450}
      glow={0.5}
      extraScale={1}
      shape="line"
    >
      <div className="min-h-screen bg-[#040508] text-white pt-28 pb-24 relative overflow-hidden selection:bg-[var(--primary)] selection:text-black">
      
      {/* ── CINEMATIC AMBIENT BACKGROUND (Poster Aura + Topo Contours + Mesh) ── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">

        {/* 1. Base Dark Canvas */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070910] via-[#040508] to-[#020204]" />

        {/* 2. Dynamic Ambient Event Poster Auras — organic color echoes of live events */}
        <div className="absolute -top-12 left-[-5%] sm:left-[5%] w-[550px] sm:w-[700px] h-[500px] rounded-full overflow-hidden blur-[100px] opacity-40 mix-blend-screen">
          <img
            src={nextEvent?.poster || "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"}
            alt=""
            className="w-full h-full object-cover scale-150 filter saturate-[2] brightness-125"
          />
        </div>
        
        <div className="absolute top-[8%] right-[-5%] sm:right-[5%] w-[500px] sm:w-[650px] h-[550px] rounded-full overflow-hidden blur-[110px] opacity-35 mix-blend-screen">
          <img
            src={remainingUpcomingEvents[0]?.poster || "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"}
            alt=""
            className="w-full h-full object-cover scale-150 filter saturate-[1.8] brightness-110"
          />
        </div>

        {/* 3. Deep Atmospheric Mesh Washes */}
        <div className="absolute top-[28%] left-[20%] w-[600px] h-[450px] rounded-full bg-[radial-gradient(circle,rgba(123,47,255,0.22)_0%,transparent_70%)] blur-[100px]" />
        <div className="absolute top-[50%] right-[15%] w-[550px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(0,255,200,0.12)_0%,transparent_70%)] blur-[95px]" />
        <div className="absolute bottom-[5%] left-[10%] w-[700px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(14,24,42,0.6)_0%,transparent_75%)] blur-[120px]" />

        {/* 4. Topographic Contour Wave Vectors — fine organic architectural craft */}
        <svg
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[1800px] h-[750px] opacity-[0.22] pointer-events-none"
          viewBox="0 0 1800 750"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M-100 130 C 320 290, 720 50, 1150 230 C 1420 340, 1620 190, 1900 260" stroke="url(#topo-grad-1)" strokeWidth="1.2" strokeDasharray="4 6" />
          <path d="M-100 200 C 270 350, 680 110, 1100 300 C 1370 410, 1570 250, 1900 330" stroke="url(#topo-grad-1)" strokeWidth="1.4" />
          <path d="M-100 270 C 220 410, 640 170, 1050 370 C 1320 480, 1520 310, 1900 400" stroke="url(#topo-grad-1)" strokeWidth="1.2" />
          <path d="M-100 340 C 170 470, 590 230, 1000 440 C 1270 550, 1470 370, 1900 470" stroke="url(#topo-grad-2)" strokeWidth="1.5" />
          <path d="M-100 410 C 120 530, 540 290, 950 510 C 1220 620, 1420 430, 1900 540" stroke="url(#topo-grad-2)" strokeWidth="1.2" strokeDasharray="8 4" />
          <path d="M-100 480 C 70 590, 490 350, 900 580 C 1170 690, 1370 490, 1900 610" stroke="url(#topo-grad-2)" strokeWidth="1" />
          <path d="M-100 550 C 20 650, 440 410, 850 650 C 1120 760, 1320 550, 1900 680" stroke="url(#topo-grad-1)" strokeWidth="1" strokeDasharray="3 5" />
          <defs>
            <linearGradient id="topo-grad-1" x1="0" y1="0" x2="1800" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00ffc8" stopOpacity="0" />
              <stop offset="30%" stopColor="#00ffc8" stopOpacity="0.6" />
              <stop offset="70%" stopColor="#7b2fff" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#7b2fff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="topo-grad-2" x1="0" y1="0" x2="1800" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7b2fff" stopOpacity="0" />
              <stop offset="35%" stopColor="#00d4ff" stopOpacity="0.5" />
              <stop offset="75%" stopColor="#00ffc8" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#00ffc8" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* 5. Film Grain Texture */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.032] mix-blend-overlay" aria-hidden="true">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>

        {/* 6. Cinematic Radial Vignette — dark perimeter focusing light on content */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_25%,transparent_40%,rgba(2,2,4,0.75)_100%)]" />
      </div>

      {/* Floating Admin Button */}
      <Link href="/admin" className="fixed top-24 right-4 md:top-28 md:right-8 z-[60] group cursor-pointer">
        <button className="cursor-pointer bg-[var(--bg2)] px-4 py-2 md:px-5 md:py-2.5 rounded-full font-sans text-[var(--primary)] text-xs tracking-wider border border-[var(--border)] shadow-[var(--glow)] group-hover:bg-[var(--primary)] group-hover:text-black group-hover:shadow-[0_0_25px_rgba(0,255,200,0.6)] transition-all uppercase font-bold flex items-center gap-2 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[var(--primary)] group-hover:bg-black animate-pulse" />
          <span>Release Event</span>
        </button>
      </Link>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 max-w-7xl">

        {/* ── 1. PAGE HERO & LIVE COUNTDOWN ─────────────────────────────── */}
        <div className="pt-4 pb-12 text-center flex flex-col items-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] mb-6 backdrop-blur-md">
            <Radio className="text-[var(--primary)] animate-pulse" size={14} />
            <span className="font-sans text-xs uppercase tracking-widest text-[var(--text)]">
              ISTE Technical Programs &amp; Symposiums
            </span>
          </div>

          {/* Dynamic rotating domain headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tight text-white mb-4 uppercase leading-tight">
            <span className="inline-block align-bottom overflow-hidden py-1 -my-1">
              <AnimatePresence mode="wait">
                <motion.span
                  key={CLUB_DOMAINS[domainIndex]}
                  initial={{ y: 28, opacity: 0, filter: "blur(6px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -28, opacity: 0, filter: "blur(6px)" }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  style={{ backgroundImage: "var(--grad)" }}
                  className="text-transparent bg-clip-text inline-block drop-shadow-[0_0_30px_rgba(0,255,200,0.3)]"
                >
                  {CLUB_DOMAINS[domainIndex]}
                </motion.span>
              </AnimatePresence>
            </span>{" "}
            <span className="text-white">Events</span>
          </h1>

          <p className="max-w-2xl text-sm sm:text-base text-[var(--muted)] text-balance mb-9">
            From hardcore coding marathons and IoT hardware labs to debates, creative design, and college galas — explore the full spectrum of what our club offers.
          </p>

          {/* Live Countdown Banner to Nearest Flagship Event */}
          {nextEvent && (
            <div className="w-full max-w-2xl bg-[var(--bg2)] border border-[var(--border)] rounded-2xl p-4 sm:p-5 shadow-[0_0_30px_rgba(0,255,200,0.06)] backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <span className="font-sans text-[11px] uppercase tracking-wider text-[var(--primary)] flex items-center justify-center sm:justify-start gap-1.5 font-bold mb-0.5">
                  <Clock size={13} /> Next Mission Countdown
                </span>
                <p className="text-sm font-semibold text-white line-clamp-1">{nextEvent.name}</p>
              </div>

              {/* Digital countdown cells */}
              <div className="flex items-center gap-2 sm:gap-3 font-sans" suppressHydrationWarning>
                {[
                  { label: "DAYS", value: isMounted ? timeLeft.days : 0 },
                  { label: "HOURS", value: isMounted ? String(timeLeft.hours).padStart(2, "0") : "00" },
                  { label: "MIN", value: isMounted ? String(timeLeft.minutes).padStart(2, "0") : "00" },
                  { label: "SEC", value: isMounted ? String(timeLeft.seconds).padStart(2, "0") : "00" }
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <span className="bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-base sm:text-lg font-bold text-[var(--primary)] min-w-[42px] text-center shadow-inner">
                      {item.value}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-gray-400 mt-1">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── 2. QUICK STATS STRIP ──────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-14">
          {[
            { label: "Events Hosted", end: 9, suffix: "+", icon: Layers },
            { label: "Active Participants", end: 1500, suffix: "+", icon: Users },
            { label: "Prizes & Grants", end: 275000, prefix: "₹", icon: Trophy },
            { label: "Industry Mentors", end: 12, suffix: "+", icon: Sparkles }
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="bg-[var(--bg2)] border border-[var(--border)] rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 backdrop-blur-sm hover:border-[var(--primary)]/50 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[var(--primary)] group-hover:scale-110 transition-transform flex-shrink-0">
                  <Icon size={18} />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-display font-black text-white">
                    {stat.prefix}
                    <CountUp end={stat.end} duration={2.5} separator="," />
                    {stat.suffix}
                  </div>
                  <div className="text-xs text-[var(--muted)] font-sans uppercase tracking-wider">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── 3. VIEW TOGGLE TABS & CATEGORY FILTERS ────────────────────── */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
          
          {/* Main View Switcher */}
          <div className="bg-black/50 backdrop-blur-md border border-white/10 p-1.5 rounded-full flex gap-1.5 shadow-lg">
            <button
              onClick={() => {
                setActiveView("upcoming");
                setSelectedCategory("All");
              }}
              className={`px-5 py-2.5 rounded-full font-sans text-xs sm:text-sm uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                activeView === "upcoming"
                  ? "bg-[var(--primary)] text-black font-bold shadow-[var(--glow)]"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Radio size={14} className={activeView === "upcoming" ? "animate-pulse" : ""} />
              <span>Upcoming Events ({upcomingEvents.length})</span>
            </button>
            <button
              onClick={() => {
                setActiveView("completed");
                setSelectedCategory("All");
              }}
              className={`px-5 py-2.5 rounded-full font-sans text-xs sm:text-sm uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                activeView === "completed"
                  ? "bg-[var(--secondary)] text-white font-bold shadow-[0_0_20px_rgba(123,47,255,0.4)]"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Layers size={14} />
              <span>Mission Logs &amp; Archive ({completedEvents.length})</span>
            </button>
          </div>

          {/* Category Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 no-scrollbar">
            <Filter size={13} className="text-[var(--muted)] mr-1 hidden sm:block" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full font-sans text-xs uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer border ${
                  selectedCategory === cat
                    ? "bg-white/15 border-white/40 text-white font-bold"
                    : "bg-white/[0.03] border-white/10 text-gray-400 hover:text-white hover:border-white/25"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ── 4. VIEW CONTENT AREA ──────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {activeView === "upcoming" ? (
            <motion.div
              key="upcoming-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              {/* FEATURED / SPOTLIGHT EVENT CARD */}
              {nextEvent && (selectedCategory === "All" || nextEvent.category === selectedCategory) && (
                <div className="mb-10">
                  <div className="text-xs font-sans uppercase tracking-widest text-[var(--primary)] mb-3 flex items-center gap-2">
                    <Sparkles size={14} />
                    <span>Featured Flagship Mission</span>
                  </div>

                  <div className="relative rounded-3xl overflow-hidden border border-[var(--border)] bg-[var(--bg2)] group hover:border-[var(--primary)] transition-all duration-300 shadow-[0_0_40px_rgba(0,255,200,0.08)]">
                    
                    {/* Background poster with cinematic overlay scrim */}
                    <div className="absolute inset-0 z-0">
                      <img
                        src={nextEvent.poster}
                        alt={nextEvent.name}
                        className="w-full h-full object-cover object-center filter brightness-50 group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black via-[#080c1a]/95 to-[#080c1a]/40" />
                    </div>

                    <div className="relative z-10 p-6 sm:p-8 md:p-10 max-w-2xl flex flex-col justify-between min-h-[420px]">
                      <div>
                        {/* Badges */}
                        <div className="flex flex-wrap items-center gap-2.5 mb-4">
                          <span className="px-3 py-1 rounded-full text-xs font-sans font-bold uppercase tracking-wider bg-[var(--primary)] text-black">
                            {nextEvent.category || "Flagship"}
                          </span>
                          {nextEvent.statBadge && (
                            <span className="px-3 py-1 rounded-full text-xs font-sans font-semibold uppercase tracking-wider bg-white/10 text-white border border-white/15 backdrop-blur-md">
                              {nextEvent.statBadge}
                            </span>
                          )}
                        </div>

                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-white mb-4 uppercase tracking-tight leading-tight group-hover:text-[var(--primary)] transition-colors">
                          {nextEvent.name}
                        </h2>

                        <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 line-clamp-3">
                          {nextEvent.description}
                        </p>

                        <div className="flex flex-wrap gap-4 text-xs sm:text-sm font-sans text-[var(--text)] mb-6">
                          <span className="flex items-center gap-1.5" suppressHydrationWarning>
                            <Calendar size={14} className="text-[var(--primary)]" />
                            {formatDateTime(nextEvent.date)}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin size={14} className="text-[var(--primary)]" />
                            {nextEvent.location}
                          </span>
                        </div>

                        {/* Highlights pills */}
                        {nextEvent.highlights && nextEvent.highlights.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-8">
                            {nextEvent.highlights.map((h: string, idx: number) => (
                              <span
                                key={idx}
                                className="text-xs px-2.5 py-1 rounded-md bg-black/40 border border-white/10 text-gray-300 font-sans"
                              >
                                ✓ {h}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* CTAs */}
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        {nextEvent.formLink && nextEvent.formLink !== "#" ? (
                          <a
                            href={nextEvent.formLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-black font-bold font-sans text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-[var(--glow)] hover:scale-[1.02] cursor-pointer"
                          >
                            <span>Register Now</span>
                            <ExternalLink size={15} />
                          </a>
                        ) : null}

                        <button
                          onClick={() => setSelectedEvent(nextEvent)}
                          className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-sans text-xs uppercase tracking-wider border border-white/15 transition-all flex items-center gap-2 cursor-pointer"
                        >
                          <span>Full Brief &amp; Schedule</span>
                          <ChevronRight size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* REMAINING UPCOMING MISSIONS GRID */}
              <div>
                <div className="text-xs font-sans uppercase tracking-widest text-[var(--muted)] mb-4">
                  All Scheduled Sessions ({filteredRemainingUpcoming.length})
                </div>

                {filteredRemainingUpcoming.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredRemainingUpcoming.map((ev) => (
                      <div
                        key={ev.id}
                        onClick={() => setSelectedEvent(ev)}
                        className="bg-[var(--bg2)] border border-[var(--border)] rounded-2xl overflow-hidden hover:border-[var(--primary)] transition-all duration-300 group cursor-pointer flex flex-col justify-between hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(0,255,200,0.12)]"
                      >
                        <div className="relative h-48 w-full overflow-hidden bg-black/40">
                          <img
                            src={ev.poster}
                            alt={ev.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg2)] via-transparent to-transparent" />
                          <div className="absolute top-3 left-3">
                            <span className="px-2.5 py-1 rounded-md text-[11px] font-sans font-bold uppercase tracking-wider bg-black/80 text-[var(--primary)] border border-white/10 backdrop-blur-md">
                              {ev.category || "Upcoming"}
                            </span>
                          </div>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-lg font-bold font-display text-white mb-2 group-hover:text-[var(--primary)] transition-colors line-clamp-1">
                              {ev.name}
                            </h3>
                            <p className="text-xs text-gray-400 line-clamp-2 mb-4 leading-relaxed">
                              {ev.description}
                            </p>
                          </div>

                          <div>
                            <div className="flex flex-col gap-1.5 text-xs font-sans text-[var(--text)] pt-3 border-t border-white/10 mb-4">
                              <span className="flex items-center gap-1.5" suppressHydrationWarning>
                                <Calendar size={13} className="text-[var(--primary)]" />
                                {formatDate(ev.date)}
                              </span>
                              <span className="flex items-center gap-1.5 line-clamp-1">
                                <MapPin size={13} className="text-[var(--primary)]" />
                                {ev.location}
                              </span>
                            </div>

                            <div className="flex items-center justify-between text-xs font-sans">
                              <span className="text-[var(--primary)] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 font-bold">
                                View Details <ArrowRight size={13} />
                              </span>
                              {ev.statBadge && (
                                <span className="text-[10px] text-gray-400 border border-white/10 px-2 py-0.5 rounded">
                                  {ev.statBadge}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm italic py-8">No events match the selected category.</p>
                )}
              </div>

              {/* TERMINAL CALLOUT: "THAT'S ALL FOR NOW" */}
              <div className="mt-14 p-6 sm:p-8 rounded-2xl border border-dashed border-white/20 bg-white/[0.02] backdrop-blur-sm flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-[var(--secondary)]/50 transition-all">
                <div className="text-center sm:text-left">
                  <div className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-gray-400 mb-1">
                    <span className="w-2 h-2 rounded-full bg-[var(--primary)] animate-pulse" />
                    <span>Status: End of Live Roster</span>
                  </div>
                  <h4 className="text-xl font-bold font-display text-white mb-1">
                    That&apos;s all we have lined up for now.
                  </h4>
                  <p className="text-sm text-gray-400 max-w-xl">
                    New technical symposiums, code sprints, and bootcamps are actively being planned. In the meantime, explore what we built in past seasons.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setActiveView("completed");
                    setSelectedCategory("All");
                    window.scrollTo({ top: 380, behavior: "smooth" });
                  }}
                  className="group px-6 py-3 rounded-full bg-[var(--secondary)]/20 hover:bg-[var(--secondary)] border border-[var(--secondary)] text-white font-sans text-xs uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 shadow-[0_0_20px_rgba(123,47,255,0.25)] hover:shadow-[0_0_30px_rgba(123,47,255,0.5)]"
                >
                  <span>Explore Past Mission Logs</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform text-[var(--primary)]" />
                </button>
              </div>
            </motion.div>
          ) : (
            /* ── COMPLETED EVENTS / INTERACTIVE VERTICAL TIMELINE ─────────── */
            <motion.div
              key="completed-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <span className="font-sans text-xs uppercase tracking-widest text-[var(--secondary)] font-bold">
                    Chronological Archive
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-display font-black text-white mt-1 uppercase">
                    Past Mission Records
                  </h2>
                  <p className="text-sm text-gray-400 mt-2">
                    Verified event records, outcomes, and participation statistics from previous college terms.
                  </p>
                </div>

                {filteredCompletedEvents.length > 0 ? (
                  <div className="relative border-l-2 border-white/10 ml-4 sm:ml-32 md:ml-40 pl-6 sm:pl-8 space-y-12">
                    {filteredCompletedEvents.map((ev, index) => (
                      <div key={ev.id} className="relative group">
                        
                        {/* Timeline Node & Year Tag */}
                        <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[var(--bg)] border-2 border-[var(--secondary)] group-hover:border-[var(--primary)] group-hover:scale-125 transition-all shadow-[0_0_12px_rgba(123,47,255,0.6)]" />

                        <div className="hidden sm:block absolute -left-36 md:-left-44 top-0 text-right pr-6 w-32 font-sans">
                          <span className="text-xs text-[var(--secondary)] font-bold block">{ev.year || "2024"}</span>
                          <span className="text-[11px] text-gray-400 block" suppressHydrationWarning>
                            {formatDate(ev.date)}
                          </span>
                        </div>

                        {/* Interactive Event Card */}
                        <div
                          onClick={() => setSelectedEvent(ev)}
                          className="bg-[var(--bg2)] border border-[var(--border)] rounded-2xl p-5 sm:p-6 hover:border-[var(--primary)] transition-all duration-300 cursor-pointer shadow-lg hover:shadow-[0_0_30px_rgba(0,255,200,0.1)] flex flex-col md:flex-row gap-5 items-start md:items-center justify-between"
                        >
                          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-black/50 border border-white/10 flex-shrink-0">
                              <img
                                src={ev.poster}
                                alt={ev.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              />
                            </div>
                            <div>
                              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                <span className="px-2 py-0.5 rounded text-[10px] font-sans uppercase tracking-wider bg-[var(--secondary)]/20 text-purple-300 border border-[var(--secondary)]/30 font-bold">
                                  {ev.category || "Completed"}
                                </span>
                                {ev.statBadge && (
                                  <span className="px-2 py-0.5 rounded text-[10px] font-sans uppercase tracking-wider bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/20">
                                    {ev.statBadge}
                                  </span>
                                )}
                              </div>
                              <h3 className="text-lg sm:text-xl font-bold font-display text-white group-hover:text-[var(--primary)] transition-colors">
                                {ev.name}
                              </h3>
                              <p className="text-xs text-gray-400 line-clamp-2 mt-1 leading-relaxed max-w-xl">
                                {ev.description}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 font-sans text-xs text-[var(--primary)] font-bold whitespace-nowrap self-end md:self-center">
                            <span>Open Log</span>
                            <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm italic text-center py-8">No records match the selected category.</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── 5. COMMUNITY & CONNECT STRIP ──────────────────────────────── */}
        <div className="mt-20 pt-10 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h4 className="text-base font-bold text-white mb-1">Stay Connected With ISTE Chapters</h4>
            <p className="text-xs text-gray-400">Receive announcements, workshop invites, and project calls directly.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsFeedbackOpen(true)}
              className="px-4 py-2.5 rounded-full bg-[var(--bg2)] border border-[var(--border)] text-xs font-sans text-white hover:border-[var(--primary)] hover:text-[var(--primary)] transition-all cursor-pointer flex items-center gap-2"
            >
              <MessageSquare size={14} className="text-[var(--primary)]" />
              <span>Share Feedback</span>
            </button>

            <a
              href="https://instagram.com/iste"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-[var(--bg2)] border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all cursor-pointer"
              aria-label="Instagram"
            >
              <FaInstagram size={16} />
            </a>
            <a
              href="https://linkedin.com/company/iste"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-[var(--bg2)] border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all cursor-pointer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={16} />
            </a>
            <a
              href="https://twitter.com/iste"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-[var(--bg2)] border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all cursor-pointer"
              aria-label="Twitter"
            >
              <FaTwitter size={16} />
            </a>
          </div>
        </div>

      </div>

      {/* ── 6. EVENT DETAIL MODAL ─────────────────────────────────────── */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 15 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[var(--bg2)] border border-[var(--border)] rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(0,255,200,0.15)] relative max-h-[90vh] flex flex-col md:flex-row"
            >
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 z-20 bg-black/60 border border-white/20 p-2 rounded-full hover:bg-white/20 transition-colors text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              {/* Poster Column */}
              <div className="w-full md:w-2/5 h-56 md:h-auto relative bg-black flex-shrink-0">
                <img
                  src={selectedEvent.poster}
                  alt={selectedEvent.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[var(--bg2)] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-sans font-bold uppercase tracking-wider bg-[var(--primary)] text-black">
                    {selectedEvent.category || "Mission"}
                  </span>
                </div>
              </div>

              {/* Details Column */}
              <div className="w-full md:w-3/5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
                <div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-display font-black text-white mb-3 uppercase leading-tight">
                    {selectedEvent.name}
                  </h2>

                  <div className="flex flex-wrap gap-4 text-xs font-sans text-[var(--primary)] mb-5">
                    <span className="flex items-center gap-1.5" suppressHydrationWarning>
                      <Calendar size={14} />
                      {formatDateTime(selectedEvent.date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} />
                      {selectedEvent.location}
                    </span>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    {selectedEvent.description}
                  </p>

                  {selectedEvent.highlights && selectedEvent.highlights.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-[11px] font-sans text-gray-400 uppercase tracking-widest mb-2.5">
                        Key Features &amp; Stats
                      </h4>
                      <ul className="flex flex-wrap gap-2">
                        {selectedEvent.highlights.map((h: string, idx: number) => (
                          <li
                            key={idx}
                            className="text-xs px-3 py-1 rounded-md bg-white/[0.04] border border-white/10 text-gray-200 font-sans flex items-center gap-1.5"
                          >
                            <CheckCircle2 size={12} className="text-[var(--primary)]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  {selectedEvent.type === "upcoming" && selectedEvent.formLink && selectedEvent.formLink !== "#" ? (
                    <a
                      href={selectedEvent.formLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-black font-bold font-sans text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-[var(--glow)] cursor-pointer"
                    >
                      <span>Register Online</span>
                      <ExternalLink size={15} />
                    </a>
                  ) : (
                    <span className="text-xs font-sans text-gray-400">
                      Archive Record · Status: Completed
                    </span>
                  )}

                  <button
                    onClick={() => setSelectedEvent(null)}
                    className="px-4 py-2 rounded-xl text-xs font-sans text-gray-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 7. FEEDBACK MODAL ─────────────────────────────────────────── */}
      <AnimatePresence>
        {isFeedbackOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setIsFeedbackOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[var(--bg2)] border border-[var(--border)] rounded-2xl p-6 md:p-8 relative shadow-2xl"
            >
              <button
                onClick={() => setIsFeedbackOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              <h2 className="text-xl font-bold font-display text-white mb-2 flex items-center gap-2">
                <MessageSquare className="text-[var(--primary)]" size={20} />
                <span>Suggest or Feedback</span>
              </h2>
              <p className="text-xs text-gray-400 mb-6">
                Tell us what workshop or tech domain you&apos;d love to see next on campus.
              </p>

              <form onSubmit={handleFeedbackSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-sans text-gray-400 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={feedbackData.name}
                    onChange={(e) => setFeedbackData({ ...feedbackData, name: e.target.value })}
                    className="w-full bg-black/60 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[var(--primary)] transition-colors"
                    placeholder="Alex Morgan"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans text-gray-400 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={feedbackData.email}
                    onChange={(e) => setFeedbackData({ ...feedbackData, email: e.target.value })}
                    className="w-full bg-black/60 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[var(--primary)] transition-colors"
                    placeholder="alex@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans text-gray-400 mb-1">Idea or Suggestion</label>
                  <textarea
                    required
                    value={feedbackData.feedback}
                    onChange={(e) => setFeedbackData({ ...feedbackData, feedback: e.target.value })}
                    className="w-full bg-black/60 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[var(--primary)] transition-colors h-28 resize-none"
                    placeholder="What topics should we cover? (e.g. Distributed Systems, Rust, WebGPU...)"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 bg-[var(--primary)] text-black font-bold font-sans text-xs uppercase tracking-wider py-3 rounded-lg hover:shadow-[var(--glow)] transition-all cursor-pointer"
                >
                  Submit Suggestion
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      </div>
    </ClickSpark>
  );
}
