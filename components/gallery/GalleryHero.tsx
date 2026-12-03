"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

interface PhotoCluster {
  id: string;
  name: string;
  src: string;
  title: string;
  caption: string;
  category: string;
  desktopStyle: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
    width: string;
    zIndex: number;
  };
}

const CLUSTERS: PhotoCluster[] = [
  {
    id: "top-left",
    name: "Tech Fest & Mainstage",
    src: "/gallery-hero/cluster-top-left-v2.png",
    title: "Tech Fest '26 & Opening Keynote",
    caption: "The packed auditorium and dynamic mainstage lighting that launched our flagship technical symposium.",
    category: "Technical & Mainstage",
    desktopStyle: {
      top: "13%",
      left: "3%",
      width: "clamp(230px, 20vw, 335px)",
      zIndex: 11,
    },
  },
  {
    id: "bottom-left",
    name: "Hackathon Sprint",
    src: "/gallery-hero/cluster-bottom-left-v2.png",
    title: "Midnight Hackathon Collaboration",
    caption: "Teams designing, troubleshooting, and deploying real-world solutions under pressure.",
    category: "Hackathon",
    desktopStyle: {
      bottom: "5%",
      left: "5%",
      width: "clamp(190px, 16vw, 260px)",
      zIndex: 14,
    },
  },
  {
    id: "top-right",
    name: "Our Champions & Heritage",
    src: "/gallery-hero/cluster-top-right-v2.png",
    title: "Victory, Medals & Chapter Pride",
    caption: "Our student leaders and competitive teams celebrating with medals alongside the official ISTE banner.",
    category: "Team & Achievers",
    desktopStyle: {
      top: "9.5%",
      right: "4.5%",
      width: "clamp(230px, 20vw, 330px)",
      zIndex: 12,
    },
  },
  {
    id: "bottom-right",
    name: "Night Illuminations & The Collective",
    src: "/gallery-hero/cluster-bottom-right-v2.png",
    title: "Glowing ISTE Letters & Annual Gathering",
    caption: "The signature 3D glowing stage installation illuminated against the night crowd and stairs gathering.",
    category: "Atmosphere & Community",
    desktopStyle: {
      bottom: "4.5%",
      right: "4%",
      width: "clamp(240px, 21vw, 350px)",
      zIndex: 13,
    },
  },
];

/* ── 2 to 3+ Archival Club Group Photos in Background Slideshow ── */
const BACKGROUND_SLIDES = [
  {
    id: "management-core",
    src: "/teams-sketchbook/management-team.jpg",
    title: "ISTE Management Core",
    tag: "Core Team",
    caption: "Leadership & Event Organizers 2025-26",
  },
  {
    id: "webdev-tech",
    src: "/teams-sketchbook/webdev-team.jpg",
    title: "Technical & Web Development Wing",
    tag: "Tech Symposium",
    caption: "Hackathon infrastructure & digital projects",
  },
  {
    id: "documentation-media",
    src: "/teams-sketchbook/documentation-team.jpg",
    title: "Documentation & Media Collective",
    tag: "Media Archive",
    caption: "Capturing stories & chapter chronicle",
  },
  {
    id: "chapter-collective",
    src: "/pic-1.jpeg",
    title: "Annual Chapter Gathering",
    tag: "Chapter Assembly",
    caption: "Student members and faculty advisors",
  },
];

export default function GalleryHero() {
  const { galleryHeroOverrides } = useAdmin();
  const clusters = CLUSTERS.map((c) =>
    galleryHeroOverrides[c.id] ? { ...c, ...galleryHeroOverrides[c.id] } : c
  );
  const [selectedCluster, setSelectedCluster] = useState<PhotoCluster | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 35 });

  /* Auto-cycle slideshow every 5 seconds unless paused */
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BACKGROUND_SLIDES.length);
    }, 5200);
    return () => clearInterval(interval);
  }, [isPaused]);

  useEffect(() => {
    if (!selectedCluster) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCluster(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCluster]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const handleScrollToArchive = () => {
    const el = document.getElementById("polaroid-wall");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[92vh] lg:min-h-screen bg-[#050508] text-white overflow-hidden flex flex-col justify-between pt-28 pb-12 select-none transition-colors duration-500"
    >
      {/* ═════════════════════════════════════════════════════════════════════════ */}
      {/* RICH CINEMATIC DARK BACKGROUND & AMBIENT GLOW                            */}
      {/* ═════════════════════════════════════════════════════════════════════════ */}

      {/* 1. Deep Atmospheric Gradient & Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_rgba(24,20,32,0.5)_0%,_rgba(5,5,8,0.92)_70%,_#050508_100%)] z-0" />

      {/* 2. Star/Dust Dot Matrix */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.035] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px] z-0" />

      {/* 3. Subtle Warm Amber & Violet Darkroom Ambient Lights */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse 800px 500px at 18% 22%, rgba(223, 158, 82, 0.08) 0%, transparent 65%), radial-gradient(ellipse 750px 550px at 82% 28%, rgba(139, 92, 246, 0.06) 0%, transparent 65%)",
        }}
      />

      {/* 4. Interactive Cursor Spotlight / Memory Flashlight */}
      <div
        className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${mousePos.x}% ${mousePos.y}%, rgba(223, 158, 82, 0.12) 0%, rgba(223, 158, 82, 0.03) 45%, transparent 75%)`,
        }}
      />

      {/* ═════════════════════════════════════════════════════════════════════════ */}
      {/* AMBIENT BACKGROUND SLIDESHOW (Auto-cycling 2-3+ Club Photos)             */}
      {/* ═════════════════════════════════════════════════════════════════════════ */}
      <div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={BACKGROUND_SLIDES[currentSlide].id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.22, scale: 1.0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
            style={{
              maskImage:
                "radial-gradient(ellipse 88% 78% at 50% 50%, rgba(0,0,0,1) 25%, rgba(0,0,0,0.55) 60%, transparent 95%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 88% 78% at 50% 50%, rgba(0,0,0,1) 25%, rgba(0,0,0,0.55) 60%, transparent 95%)",
            }}
          >
            <Image
              src={BACKGROUND_SLIDES[currentSlide].src}
              alt={BACKGROUND_SLIDES[currentSlide].title}
              fill
              priority
              className="object-cover object-center filter contrast-[112%] brightness-[85%] saturate-[112%]"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ═════════════════════════════════════════════════════════════════════════ */}
      {/* OUTER CONSTELLATION BOUNDARY WRAPPER                                     */}
      {/* ═════════════════════════════════════════════════════════════════════════ */}
      <div className="relative z-10 w-full max-w-[1520px] mx-auto px-6 sm:px-10 md:px-14 flex-1 flex flex-col justify-between">
        
        {/* Top Header Badge & Interactive Slideshow Controller */}
        <div className="w-full pt-1 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-8 sm:w-14 h-[1px] bg-white/20"></span>
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.28em] text-gray-400 font-medium uppercase">
              ISTE PHOTOGRAPHY ARCHIVE
            </span>
            <span className="w-8 sm:w-14 h-[1px] bg-white/20"></span>
          </div>

          {/* Discreet Ambient Slideshow Switcher Pill */}
          <div
            className="flex items-center gap-2.5 bg-black/40 border border-white/10 px-3 py-1.5 rounded-full backdrop-blur-md pointer-events-auto shadow-[0_4px_16px_rgba(0,0,0,0.6)]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <span className="w-2 h-2 rounded-full bg-[#df9e52] animate-pulse"></span>
            <span className="text-[11px] font-mono tracking-wider text-gray-300 font-medium">
              {BACKGROUND_SLIDES[currentSlide].tag}
            </span>

            <span className="text-white/20 select-none">•</span>

            {/* Slide Navigation Dots */}
            <div className="flex items-center gap-1.5">
              {BACKGROUND_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === currentSlide
                      ? "w-4 bg-[#df9e52]"
                      : "w-1.5 bg-white/30 hover:bg-white/60"
                  }`}
                  aria-label={`Show ${slide.title}`}
                  title={slide.title}
                />
              ))}
            </div>

            {/* Prev / Next Controls */}
            <div className="flex items-center gap-0.5 ml-1 text-gray-400">
              <button
                onClick={() =>
                  setCurrentSlide(
                    (prev) => (prev - 1 + BACKGROUND_SLIDES.length) % BACKGROUND_SLIDES.length
                  )
                }
                className="hover:text-white transition-colors p-0.5"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() =>
                  setCurrentSlide((prev) => (prev + 1) % BACKGROUND_SLIDES.length)
                }
                className="hover:text-white transition-colors p-0.5"
                aria-label="Next slide"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Center Main Content */}
        <div className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-4 max-w-3xl mx-auto my-auto py-10">
          
          {/* Edition Label */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-3.5 font-mono text-xs tracking-[0.3em] text-gray-400 font-medium"
          >
            <span className="text-[#df9e52]/60">—</span>
            <span>2026 EDITION</span>
            <span className="text-[#df9e52]/60">—</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.3rem] font-bold tracking-[-0.03em] leading-[1.05] font-sans"
          >
            <span className="text-white block drop-shadow-[0_2px_12px_rgba(255,255,255,0.18)]">
              Every Moment,
            </span>
            <span className="text-[#df9e52] block mt-1 drop-shadow-[0_4px_24px_rgba(223,158,82,0.35)]">
              Pinned in Time.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-sm sm:text-base md:text-lg max-w-lg mx-auto mt-4 leading-relaxed font-normal tracking-wide"
          >
            A glimpse into the events, people and memories that define our ISTE journey.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8"
          >
            <button
              onClick={handleScrollToArchive}
              className="group px-8 py-3.5 rounded-full bg-[#df9e52] hover:bg-[#ebaa5e] text-black font-semibold text-sm sm:text-base flex items-center gap-3 transition-all duration-300 shadow-[0_4px_25px_rgba(223,158,82,0.35)] hover:shadow-[0_6px_35px_rgba(223,158,82,0.55)] hover:scale-[1.03] active:scale-[0.98]"
            >
              <Camera className="w-4 h-4 text-black transition-transform duration-300 group-hover:-rotate-12" />
              <span>Explore Photo Archive</span>
              <ArrowRight className="w-4 h-4 text-black transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.div>

          {/* Archival Catalog Counters */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 sm:mt-12 flex items-center justify-center gap-4 sm:gap-7 font-mono text-xs sm:text-sm tracking-wider"
          >
            <div className="flex items-center gap-2 text-gray-400">
              <span className="text-[#df9e52] text-xs">✦</span>
              <span className="font-bold text-white tracking-widest text-sm sm:text-base">88+</span>
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-gray-400 font-medium">
                Exposures
              </span>
            </div>

            <span className="text-white/20 select-none">•</span>

            <div className="flex items-center gap-2 text-gray-400">
              <span className="font-bold text-white tracking-widest text-sm sm:text-base">18+</span>
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-gray-400 font-medium">
                Events
              </span>
              <span className="text-[#df9e52] text-xs">✦</span>
            </div>
          </motion.div>
        </div>

        {/* ═════════════════════════════════════════════════════════════════════════ */}
        {/* DESKTOP PHOTO CLUSTERS & DOODLES (>= 1024px)                              */}
        {/* ═════════════════════════════════════════════════════════════════════════ */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none z-10">
          
          {/* 4 Seamless Natural Photo Clusters with Fluid Clamp & Atmospheric Shadows */}
          {clusters.map((c, index) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 + index * 0.1, ease: "easeOut" }}
              style={{
                position: "absolute",
                top: c.desktopStyle.top,
                bottom: c.desktopStyle.bottom,
                left: c.desktopStyle.left,
                right: c.desktopStyle.right,
                width: c.desktopStyle.width,
                zIndex: c.desktopStyle.zIndex,
              }}
              className="pointer-events-auto cursor-pointer group"
              onClick={() => setSelectedCluster(c)}
            >
              <div className="relative transition-all duration-300 ease-out group-hover:scale-106 group-hover:z-50 filter drop-shadow-[0_18px_35px_rgba(0,0,0,0.85)] group-hover:drop-shadow-[0_28px_50px_rgba(0,0,0,0.95)]">
                <Image
                  src={c.src}
                  alt={c.name}
                  width={400}
                  height={320}
                  priority
                  className="w-full h-auto object-contain select-none pointer-events-none"
                  draggable={false}
                />
              </div>
            </motion.div>
          ))}

          {/* ── Hand-Drawn Annotations & Doodles (Crisp White Chalk/Ink) ── */}

          {/* 1. TOP-RIGHT: "Our People" + Curved Arrow + Accent Burst */}
          <div
            style={{ top: "6%", right: "13%" }}
            className="absolute z-20 pointer-events-none flex flex-col items-center"
          >
            <span
              className="text-white text-2xl tracking-wide select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
              style={{ fontFamily: "'Caveat', cursive", transform: "rotate(3deg)" }}
            >
              Our People
            </span>
            <svg
              className="w-16 h-12 text-white/90 stroke-current -mt-0.5 -mr-4"
              viewBox="0 0 70 50"
              fill="none"
            >
              <path
                d="M 52 6 C 42 18, 26 32, 12 40"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M 20 36 L 11 40 L 14 49"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Doodle Accent Burst near Top-Right */}
          <div style={{ top: "18%", right: "26%" }} className="absolute z-20 pointer-events-none">
            <svg className="w-6 h-6 text-white/70 stroke-current" viewBox="0 0 24 24" fill="none">
              <line x1="12" y1="2" x2="12" y2="7" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="4" y1="6" x2="8" y2="10" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="20" y1="6" x2="16" y2="10" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>

          {/* 2. MID-RIGHT: "ISTE Forever ♡" */}
          <div
            style={{ top: "43%", right: "5%" }}
            className="absolute z-20 pointer-events-none flex flex-col items-center"
          >
            <span
              className="text-white text-xl tracking-wide select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
              style={{ fontFamily: "'Caveat', cursive", transform: "rotate(-4deg)" }}
            >
              ISTE Forever ♡
            </span>
          </div>

          {/* 3. BOTTOM-RIGHT: "More Memories..." (Points to stairs photo) */}
          <div
            style={{ bottom: "11%", right: "3%" }}
            className="absolute z-20 pointer-events-none flex flex-col items-center"
          >
            <span
              className="text-white text-xl tracking-wide select-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]"
              style={{ fontFamily: "'Caveat', cursive", transform: "rotate(2deg)" }}
            >
              More Memories...
            </span>
            <svg
              className="w-14 h-12 text-white/90 stroke-current -mt-0.5 -ml-4"
              viewBox="0 0 60 50"
              fill="none"
            >
              <path
                d="M 45 6 C 32 16, 18 28, 10 39"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M 18 35 L 9 39 L 12 47"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Doodle Accent Burst near Stage Letters (Bottom-Right) */}
          <div style={{ bottom: "21%", right: "28%" }} className="absolute z-20 pointer-events-none">
            <svg className="w-6 h-6 text-white/70 stroke-current" viewBox="0 0 24 24" fill="none">
              <line x1="2" y1="12" x2="7" y2="12" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="5" y1="5" x2="9" y2="9" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="5" y1="19" x2="9" y2="15" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>

          {/* 4. BOTTOM-LEFT: "Hackathon" + Curved Arrow */}
          <div
            style={{ bottom: "16%", left: "3.5%" }}
            className="absolute z-20 pointer-events-none flex flex-col items-center"
          >
            <span
              className="text-white text-2xl tracking-wide select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
              style={{ fontFamily: "'Caveat', cursive", transform: "rotate(-6deg)" }}
            >
              Hackathon
            </span>
            <svg
              className="w-16 h-12 text-white/90 stroke-current -mt-0.5 ml-8"
              viewBox="0 0 70 50"
              fill="none"
            >
              <path
                d="M 8 10 C 22 28, 42 35, 58 28"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M 48 24 L 59 28 L 52 36"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Doodle Accent Burst above Hackathon photo (Bottom-Left) */}
          <div style={{ bottom: "25%", left: "23%" }} className="absolute z-20 pointer-events-none">
            <svg className="w-6 h-6 text-white/70 stroke-current" viewBox="0 0 24 24" fill="none">
              <line x1="12" y1="2" x2="12" y2="7" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="4" y1="6" x2="8" y2="10" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="20" y1="6" x2="16" y2="10" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>
        </div>

      </div>

      {/* ═════════════════════════════════════════════════════════════════════════ */}
      {/* MOBILE / TABLET HORIZONTAL RIBBON (< 1024px)                              */}
      {/* ═════════════════════════════════════════════════════════════════════════ */}
      <div className="lg:hidden relative z-20 w-full mt-6 px-4">
        <div className="flex items-center justify-between px-2 mb-2">
          <span
            className="text-white text-lg font-normal"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            Featured Moments & Memories ✦
          </span>
          <span className="text-[11px] text-gray-500 font-mono">Swipe →</span>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 pt-2 no-scrollbar snap-x">
          {clusters.map((c) => (
            <div
              key={c.id}
              onClick={() => setSelectedCluster(c)}
              className="flex-shrink-0 w-72 sm:w-80 snap-center cursor-pointer transition-transform duration-200 active:scale-95 filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
            >
              <Image
                src={c.src}
                alt={c.name}
                width={320}
                height={260}
                className="w-full h-auto object-contain select-none pointer-events-none"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ═════════════════════════════════════════════════════════════════════════ */}
      {/* INTERACTIVE LIGHTBOX MODAL                                                */}
      {/* ═════════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {selectedCluster && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedCluster(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-xl w-full bg-[#111116] border border-white/10 rounded-2xl p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedCluster(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center py-2">
                <Image
                  src={selectedCluster.src}
                  alt={selectedCluster.name}
                  width={460}
                  height={380}
                  className="max-h-[50vh] w-auto object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)]"
                />
              </div>

              <div className="mt-4 border-t border-white/10 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider font-mono text-[#df9e52]">
                    {selectedCluster.category}
                  </span>
                  <span
                    className="text-gray-400 text-base"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    {selectedCluster.name}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mt-1">{selectedCluster.title}</h3>
                <p className="text-sm text-gray-400 mt-1 leading-relaxed">
                  {selectedCluster.caption}
                </p>

                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() => {
                      setSelectedCluster(null);
                      handleScrollToArchive();
                    }}
                    className="flex-1 py-2.5 rounded-full bg-[#df9e52] hover:bg-[#ebaa5e] text-black font-semibold text-xs tracking-wide uppercase transition-all shadow-md"
                  >
                    View in Archive Wall ↓
                  </button>
                  <button
                    onClick={() => setSelectedCluster(null)}
                    className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wide transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Seamless Ambient Transition to Polaroid Wall below */}
      <div className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none bg-gradient-to-b from-transparent via-[#11141c]/40 to-[#11141c] z-20" />
    </section>
  );
}
