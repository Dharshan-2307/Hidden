"use client";

/* ═══════════════════════════════════════════════════════════════════════
   PolaroidWall.tsx — ISTE Memory Pinboard & Polaroid Archive
   ─────────────────────────────────────────────────────────────
   A tactile, analog memory board capturing real student club energy:
   • Scattered polaroids with authentic tilt & drop-shadows
   • Realistic 3D push-pins and semi-transparent washi tape corners
   • Handwritten captions & vintage ink verification stamps
   • Filter by category or explore grouped by event
   • Interactive lightbox with double-sided photo inspection (flip card)
   • Responsive design & subtle Web Audio paper rustle/shutter sounds
   ═══════════════════════════════════════════════════════════════════════ */

import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useAdmin } from "@/context/AdminContext";
import {
  GALLERY_EVENTS,
  CATEGORY_META,
  TOTAL_EVENTS,
  TOTAL_PHOTOS,
  type GalleryCategory,
  type GalleryEvent,
} from "@/lib/data/gallery-data";
import {
  Sparkles,
  Layers,
  Grid,
  Shuffle,
  Volume2,
  VolumeX,
  ArrowLeft,
  ArrowRight,
  X,
  RotateCw,
  Search,
  Lightbulb,
  Film,
} from "lucide-react";
import "./PolaroidWall.css";

/* ── Web Audio Synthesizer (Zero asset dependency) ── */
function playPaperRustle() {
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    // Noise buffer for subtle paper friction
    const bufferSize = ctx.sampleRate * 0.08;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1200, ctx.currentTime);
    filter.Q.setValueAtTime(1.8, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    whiteNoise.start(ctx.currentTime);
  } catch {}
}

function playShutterClick() {
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(90, ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.06);
  } catch {}
}

/* Deterministic pseudo-random angle generator based on string seed */
function getPseudoAngle(seed: string, offset: number = 0): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const angles = [-3.8, 2.5, -1.8, 3.2, -2.5, 1.9, -3.2, 2.8, -1.2, 3.6];
  const idx = Math.abs(hash + offset) % angles.length;
  return angles[idx];
}

interface FlattenedPhoto {
  photoIndex: number;
  src: string;
  caption: string;
  phase?: string;
  eventId: string;
  eventTitle: string;
  category: GalleryCategory;
  date: string;
  tagline: string;
  uniqueKey: string;
  attachmentType: "pin-red" | "pin-cyan" | "pin-gold" | "tape-yellow" | "tape-cyan" | "tape-purple";
  stamp: string | null;
  note?: string;
}

/* ── Option B: Freshly Developed Prints for Hanging Clothesline Reel ── */
interface ClotheslinePrint {
  id: string;
  src: string;
  title: string;
  caption: string;
  date: string;
  tag: string;
  tagColor: string;
  tilt: string;
  swayDuration: string;
  swayDelay: string;
  description: string;
  note: string;
}

const CLOTHESLINE_PRINTS: ClotheslinePrint[] = [
  {
    id: "cl-1",
    src: "/teams-sketchbook/management-team.jpg",
    title: "Executive Core '25",
    caption: "The organizers behind the curtain",
    date: "Annual Term 2025",
    tag: "Core Leadership",
    tagColor: "#f59e0b",
    tilt: "-3.5deg",
    swayDuration: "3.6s",
    swayDelay: "0s",
    description: "The core committee directing symposiums, hackathons, and chapter workshops.",
    note: "Night before TechFest kickoff — pizza boxes stacked to the ceiling, final badges printed at 4 AM.",
  },
  {
    id: "cl-2",
    src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
    title: "HackNova Midnight",
    caption: "3 AM coding under electric blue lights",
    date: "Oct 14, 2024",
    tag: "Hackathon",
    tagColor: "#00f0ff",
    tilt: "2.5deg",
    swayDuration: "4.2s",
    swayDelay: "0.4s",
    description: "24 hours of non-stop innovation, debugging, and deploying real-world solutions under pressure.",
    note: "Team Alpha deployed their winning model with exactly 4 minutes left on the countdown clock.",
  },
  {
    id: "cl-3",
    src: "/teams-sketchbook/webdev-team.jpg",
    title: "Web Systems & Dev",
    caption: "Designing platforms & live portals",
    date: "Symposium Wing",
    tag: "Tech Core",
    tagColor: "#c084fc",
    tilt: "-1.5deg",
    swayDuration: "3.9s",
    swayDelay: "0.8s",
    description: "The engineering team maintaining the registration portal and real-time live scoring.",
    note: "Server load peaked at 12,000 req/sec during registration opening — zero downtime recorded.",
  },
  {
    id: "cl-4",
    src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
    title: "Symposium Keynote",
    caption: "Full auditorium launch ceremony",
    date: "Nov 02, 2024",
    tag: "Mainstage",
    tagColor: "#f59e0b",
    tilt: "3.2deg",
    swayDuration: "4.6s",
    swayDelay: "0.2s",
    description: "Our flagship technical symposium bringing together delegates, speakers, and industry innovators.",
    note: "Standing room only in the main hall. Lighting crew dialed in the warm tungsten mood perfectly.",
  },
  {
    id: "cl-5",
    src: "/pic-1.jpeg",
    title: "Chapter Assembly",
    caption: "Laughter on the campus stairs",
    date: "Heritage '25",
    tag: "Community",
    tagColor: "#00f0ff",
    tilt: "-2.8deg",
    swayDuration: "4.0s",
    swayDelay: "0.6s",
    description: "Student leaders, mentors, and fresh recruits celebrating after the closing ceremony.",
    note: "Group photo took 15 tries because someone kept making funny faces in the front row.",
  },
];

export default function PolaroidWall() {
  const { eventGallery, hiddenGalleryIds } = useAdmin();
  /* ── State ─────────────────────────────────────────────────── */
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | "all">("all");
  const [viewMode, setViewMode] = useState<"scatter" | "grouped">("scatter");
  const [searchQuery, setSearchQuery] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  // Generic phase / folder filters per event (eventId -> active phase or 'all')
  const [eventPhaseFilters, setEventPhaseFilters] = useState<Record<string, string>>({});

  // Lightbox selection
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [selectedCustomPhoto, setSelectedCustomPhoto] = useState<ClotheslinePrint | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [visibleCount, setVisibleCount] = useState(20);

  useEffect(() => {
    setVisibleCount(20);
  }, [activeCategory, searchQuery]);

  /* ── Darkroom developing: prints start as negatives and develop once in view ── */
  const rootRef = useRef<HTMLDivElement>(null);
  const [safelight, setSafelight] = useState(false);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const frames = Array.from(
      root.querySelectorAll<HTMLElement>(".pw-photo-frame:not(.is-developed), .pw-clothesline-img-wrap:not(.is-developed)")
    );
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      frames.forEach((f) => f.classList.add("is-developed"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.style.setProperty("--dev-delay", `${Math.round(Math.random() * 450)}ms`);
          el.classList.add("is-developed");
          io.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );
    frames.forEach((f) => io.observe(f));
    return () => io.disconnect();
  });

  /* ── Flatten all photos for Free Pinboard view ─────────────── */
  const allPhotos: FlattenedPhoto[] = useMemo(() => {
    const list: FlattenedPhoto[] = [];
    const attachments = [
      "pin-red",
      "tape-yellow",
      "pin-cyan",
      "tape-cyan",
      "pin-gold",
      "tape-purple",
    ] as const;
    const stamps = [null, "ISTE VERIFIED", null, "ORIGINAL PRINT", null, "ARCHIVE '24", null];

    eventGallery.forEach((photo: any, idx: number) => {
      const uniqueKey = `admin-${photo.id || idx}`;
      list.push({
        photoIndex: idx,
        src: photo.src,
        caption: photo.caption || "ISTE Moment",
        eventId: "admin-uploads",
        eventTitle: photo.eventTitle || "ISTE Campus Moments",
        category: photo.category || "tech",
        date: photo.date || "2025",
        tagline: "Added via Admin Portal",
        uniqueKey,
        attachmentType: attachments[idx % attachments.length],
        stamp: "ISTE VERIFIED",
      });
    });

    GALLERY_EVENTS.forEach((event) => {
      event.photos.forEach((photo, idx) => {
        const uniqueKey = `${event.id}-${idx}`;
        if (hiddenGalleryIds.includes(uniqueKey)) return;
        const attachIdx = Math.abs(uniqueKey.length + idx * 3) % attachments.length;
        const stampIdx = Math.abs(uniqueKey.length + idx * 7) % stamps.length;

        list.push({
          photoIndex: idx,
          src: photo.src,
          caption: photo.caption,
          phase: photo.phase,
          eventId: event.id,
          eventTitle: event.title,
          category: event.category,
          date: event.date,
          tagline: event.tagline,
          uniqueKey,
          attachmentType: attachments[attachIdx],
          stamp: stamps[stampIdx],
        });
      });
    });
    return list;
  }, [eventGallery, hiddenGalleryIds]);

  /* ── Filtered events & photos ──────────────────────────────── */
  const filteredEvents = useMemo(() => {
    return GALLERY_EVENTS.map((event) => ({
      ...event,
      photos: event.photos.filter(
        (_p, idx) => !hiddenGalleryIds.includes(`${event.id}-${idx}`)
      ),
    })).filter((event) => {
      if (event.photos.length === 0) return false;
      const matchesCat = activeCategory === "all" || event.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.photos.some((p) => p.caption.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery, hiddenGalleryIds]);

  const displayedPhotos = useMemo(() => {
    return allPhotos.filter((p) => {
      const matchesCat = activeCategory === "all" || p.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        p.eventTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.phase && p.phase.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCat && matchesSearch;
    });
  }, [allPhotos, activeCategory, searchQuery]);

  /* ── Actions ───────────────────────────────────────────────── */
  const handleShuffle = () => {
    if (soundEnabled) playPaperRustle();
    setShuffleSeed((s) => s + 1);
  };

  const handlePhaseSelect = (eventId: string, phase: string) => {
    if (soundEnabled) playPaperRustle();
    setEventPhaseFilters((prev) => ({
      ...prev,
      [eventId]: phase,
    }));
  };

  const handleOpenPhoto = (indexInDisplayed: number) => {
    if (soundEnabled) playShutterClick();
    setSelectedCustomPhoto(null);
    setSelectedPhotoIndex(indexInDisplayed);
    setIsFlipped(false);
  };

  const handleOpenClotheslinePrint = (item: ClotheslinePrint) => {
    if (soundEnabled) playShutterClick();
    setSelectedPhotoIndex(null);
    setSelectedCustomPhoto(item);
    setIsFlipped(false);
  };

  const handleCloseModal = () => {
    setSelectedPhotoIndex(null);
    setSelectedCustomPhoto(null);
    setIsFlipped(false);
  };

  const handleLightboxNav = useCallback(
    (dir: "prev" | "next") => {
      if (soundEnabled) playPaperRustle();
      setIsFlipped(false);

      if (selectedCustomPhoto) {
        const currIdx = CLOTHESLINE_PRINTS.findIndex((p) => p.id === selectedCustomPhoto.id);
        const nextIdx =
          dir === "prev"
            ? (currIdx > 0 ? currIdx - 1 : CLOTHESLINE_PRINTS.length - 1)
            : (currIdx < CLOTHESLINE_PRINTS.length - 1 ? currIdx + 1 : 0);
        setSelectedCustomPhoto(CLOTHESLINE_PRINTS[nextIdx]);
        return;
      }

      setSelectedPhotoIndex((curr) => {
        if (curr === null) return null;
        if (dir === "prev") {
          return curr > 0 ? curr - 1 : displayedPhotos.length - 1;
        } else {
          return curr < displayedPhotos.length - 1 ? curr + 1 : 0;
        }
      });
    },
    [displayedPhotos.length, soundEnabled, selectedCustomPhoto]
  );

  /* ── Keyboard Shortcuts for Lightbox ───────────────────────── */
  useEffect(() => {
    if (selectedPhotoIndex === null && selectedCustomPhoto === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleCloseModal();
      if (e.key === "ArrowLeft") handleLightboxNav("prev");
      if (e.key === "ArrowRight") handleLightboxNav("next");
      if (e.key === "f" || e.key === "F" || e.key === " ") {
        setIsFlipped((f) => !f);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhotoIndex, selectedCustomPhoto, handleLightboxNav]);

  const currentModalPhoto = selectedCustomPhoto
    ? {
        photoIndex: 0,
        src: selectedCustomPhoto.src,
        caption: selectedCustomPhoto.caption,
        phase: selectedCustomPhoto.tag,
        eventId: selectedCustomPhoto.id,
        eventTitle: selectedCustomPhoto.title,
        category: "tech" as GalleryCategory,
        date: selectedCustomPhoto.date,
        tagline: selectedCustomPhoto.description,
        uniqueKey: selectedCustomPhoto.id,
        attachmentType: "tape-yellow" as const,
        stamp: "DRYING LINE // ARCHIVE",
        note: selectedCustomPhoto.note,
      }
    : selectedPhotoIndex !== null && displayedPhotos[selectedPhotoIndex]
    ? displayedPhotos[selectedPhotoIndex]
    : null;

  /* ── Background Photo Mosaic ── */
  const bgMosaicPhotos: string[] = [];

  return (
    <div ref={rootRef} className={`pw-root ${safelight ? "pw-safelight" : ""}`}>
      {/* ─── Solution 1: Faint Defocused Background Photo Mosaic ─── */}
      <div className="pw-bg-mosaic-container" aria-hidden="true">
        <div className="pw-bg-mosaic-grid">
          {bgMosaicPhotos.map((src, i) => (
            <div key={`bg-mosaic-${i}`} className="pw-bg-mosaic-card">
              <img src={src} alt="" className="pw-bg-mosaic-img" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
      <div className="pw-bg-mosaic-overlay" aria-hidden="true" />

      {/* Overhead warm studio lights */}
      <div className="pw-overhead-lights" aria-hidden="true" />

      {/* ─── HEADER SECTION ─── */}
      <header className="pw-header">
        <div className="pw-header-stamp-row">
          <span className="pw-stamp-badge">
            <Sparkles size={13} />
            ISTE MEMORY PINBOARD // 2024–2025
          </span>
          <span className="pw-stamp-badge alt">
            ✦ {TOTAL_EVENTS} EVENTS · {TOTAL_PHOTOS}+ POLAROID EXPOSURES
          </span>
        </div>

        <h2 className="pw-header-title">
          The Physical Archive <span className="accent">&amp; Living Pinboard.</span>
        </h2>

        <p className="pw-header-subtitle">
          Real polaroids from 3 AM hackathon sprints, electric stage lights, and candid moments.
          <em> Freshly developed from the lab, pinned by hand.</em>
        </p>

        {/* ─── OPTION B: CLOTHESLINE DRYING WIRE REEL (FEATURED MOMENTS) ─── */}
        <div className="pw-clothesline-wrapper">
          <div className="pw-clothesline-header">
            <span className="pw-clothesline-tag">
              <Sparkles size={13} />
              DARKROOM DRYING LINE // FEATURED HIGHLIGHTS
            </span>
            <span className="pw-clothesline-hint">
              Swaying prints fresh from the chemical wash · Click to inspect ✦
            </span>
          </div>

          <div className="pw-clothesline-track">
            {/* Hanging Wire Cable */}
            <div className="pw-clothesline-wire" />
            <div className="pw-wire-anchor left" />
            <div className="pw-wire-anchor right" />

            {/* The 5 hanging polaroids */}
            <div className="pw-clothesline-cards">
              {CLOTHESLINE_PRINTS.map((item) => (
                <div
                  key={item.id}
                  className="pw-clothesline-card"
                  style={
                    {
                      "--base-tilt": item.tilt,
                      "--sway-dur": item.swayDuration,
                      "--sway-delay": item.swayDelay,
                      transform: `rotate(${item.tilt})`,
                    } as React.CSSProperties
                  }
                  onClick={() => handleOpenClotheslinePrint(item)}
                >
                  {/* Wooden Clothespin Peg */}
                  <div className="pw-clothespin" />

                  {/* Photo Frame */}
                  <div className="pw-clothesline-img-wrap">
                    <img
                      src={item.src}
                      alt={item.caption}
                      className="pw-clothesline-img"
                      loading="lazy"
                    />
                    <span
                      className="pw-clothesline-badge"
                      style={{ color: item.tagColor, borderColor: `${item.tagColor}40` }}
                    >
                      {item.tag}
                    </span>
                  </div>

                  {/* Handwritten Chin Caption */}
                  <p className="pw-clothesline-caption">&ldquo;{item.caption}&rdquo;</p>
                  <p className="pw-clothesline-date">{item.title} · {item.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ─── CONTROL PANEL / CONTROLS CARD ─── */}
        <div className="pw-controls-card">
          {/* Category Filter Buttons */}
          <div className="pw-filters-wrap">
            <button
              className={`pw-filter-btn ${activeCategory === "all" ? "active" : ""}`}
              onClick={() => {
                setActiveCategory("all");
                if (soundEnabled) playPaperRustle();
              }}
            >
              ✦ All Prints
            </button>
            <button
              className={`pw-filter-btn ${activeCategory === "tech" ? "active tech" : ""}`}
              onClick={() => {
                setActiveCategory("tech");
                if (soundEnabled) playPaperRustle();
              }}
            >
              ⚡ {CATEGORY_META.tech.label}
            </button>
            <button
              className={`pw-filter-btn ${activeCategory === "culture" ? "active culture" : ""}`}
              onClick={() => {
                setActiveCategory("culture");
                if (soundEnabled) playPaperRustle();
              }}
            >
              🎭 {CATEGORY_META.culture.label}
            </button>
            <button
              className={`pw-filter-btn ${activeCategory === "bts" ? "active bts" : ""}`}
              onClick={() => {
                setActiveCategory("bts");
                if (soundEnabled) playPaperRustle();
              }}
            >
              🍕 {CATEGORY_META.bts.label}
            </button>
          </div>

          {/* Secondary Actions: Search, View Mode, Sound, Shuffle */}
          <div className="pw-actions-wrap">
            {/* View Mode Toggle */}
            <div className="pw-view-toggle">
              <button
                className={`pw-toggle-btn ${viewMode === "scatter" ? "active" : ""}`}
                onClick={() => setViewMode("scatter")}
                title="Free Pinboard Scatter"
              >
                <Grid size={14} />
                Pinboard
              </button>
              <button
                className={`pw-toggle-btn ${viewMode === "grouped" ? "active" : ""}`}
                onClick={() => setViewMode("grouped")}
                title="Grouped by Event"
              >
                <Layers size={14} />
                By Event
              </button>
            </div>

            {/* Shuffle / Re-pin */}
            <button
              className="pw-shuffle-btn"
              onClick={handleShuffle}
              title="Shuffle pinboard rotations"
            >
              <Shuffle size={14} />
              Re-pin
            </button>

            {/* Darkroom safelight */}
            <button
              className={`pw-safelight-btn ${safelight ? "active" : ""}`}
              onClick={() => setSafelight((s) => !s)}
              aria-pressed={safelight}
              title={safelight ? "Turn the room lights back on" : "Switch to darkroom safelight"}
            >
              <Lightbulb size={14} />
              Safelight
            </button>

            {/* Sound Toggle */}
            <button
              className={`pw-sound-btn ${soundEnabled ? "active" : ""}`}
              onClick={() => setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? "Mute audio effects" : "Enable paper & shutter audio"}
            >
              {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>
          </div>
        </div>

        {/* Quick Link to compare with the PhotoBooth section */}
        <div>
          <Link href="/gallery" className="pw-switch-banner">
            <span>Looking for the 35mm Parisian Photo Booth?</span>
            <span className="text-cyan-400 font-semibold underline">Switch to Photo Booth View →</span>
          </Link>
        </div>
      </header>

      {/* ─── MAIN STAGE / BOARD CONTENT ─── */}
      <main className="pw-stage">
        {displayedPhotos.length === 0 ? (
          <div className="text-center py-24 text-gray-400 font-sans">
            No memories match your filter criteria. Try resetting the category!
          </div>
        ) : viewMode === "scatter" ? (
          /* ─── 1. FREE PINBOARD (SCATTER VIEW) ─── */
          <div className="w-full">
            <motion.div
              layout
              className="pw-board-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
            <AnimatePresence>
              {displayedPhotos.slice(0, visibleCount).map((photo, index) => {
                const angle = getPseudoAngle(photo.uniqueKey, shuffleSeed);

                return (
                  <motion.div
                    key={photo.uniqueKey}
                    layout
                    initial={{ opacity: 0, scale: 0.88, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(index * 0.03, 0.4),
                      type: "spring",
                      stiffness: 260,
                      damping: 24,
                    }}
                    className="pw-polaroid-wrapper"
                    onClick={() => handleOpenPhoto(index)}
                  >
                    <div
                      className="pw-polaroid"
                      style={{ transform: `rotate(${angle}deg)` }}
                    >
                      {/* Attachment (Push-pin or Washi tape) */}
                      {photo.attachmentType === "pin-red" && <div className="pw-pin" />}
                      {photo.attachmentType === "pin-cyan" && <div className="pw-pin cyan" />}
                      {photo.attachmentType === "pin-gold" && <div className="pw-pin gold" />}
                      {photo.attachmentType === "tape-yellow" && <div className="pw-tape" />}
                      {photo.attachmentType === "tape-cyan" && <div className="pw-tape cyan" />}
                      {photo.attachmentType === "tape-purple" && <div className="pw-tape purple" />}

                      {/* Photo Frame */}
                      <div className="pw-photo-frame">
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          loading="lazy"
                          className="pw-photo-img"
                        />
                        <div className="pw-photo-vignette" />
                      </div>

                      {/* Chin with Handwritten Caption & Event Tag */}
                      <div className="pw-chin">
                        <p className="pw-caption">{photo.caption}</p>
                        <div className="pw-event-tag">
                          <span className="truncate max-w-[160px]">
                            {photo.eventTitle}
                            {photo.phase && <span className="pw-phase-tag-badge"> · {photo.phase}</span>}
                          </span>
                          <span className="pw-date-stamp">{photo.date.split(",")[0]}</span>
                        </div>
                      </div>

                      {/* Optional Ink Stamp */}
                      {photo.stamp && (
                        <div className={`pw-rubber-stamp ${photo.stamp.includes("VERIFIED") ? "verified" : ""}`}>
                          {photo.stamp}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
          {visibleCount < displayedPhotos.length && (
            <div className="text-center py-12 w-full flex justify-center">
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) playPaperRustle();
                  setVisibleCount((prev) => prev + 20);
                }}
                className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-sans text-xs uppercase tracking-[0.2em] transition-all hover:scale-105 active:scale-95 shadow-lg flex items-center gap-2 cursor-pointer"
              >
                <span>Load More Memories ({displayedPhotos.length - visibleCount} remaining)</span>
                <span>↓</span>
              </button>
            </div>
          )}
          </div>
        ) : (
          /* ─── 2. GROUPED BY EVENT VIEW (WITH GENERIC SUB-PHASE / ALBUM FILTERS) ─── */
          <div className="space-y-16">
            {filteredEvents.map((event) => {
              // Automatically extract unique phases from this event's photos
              const availablePhases = Array.from(
                new Set(event.photos.map((p) => p.phase).filter(Boolean) as string[])
              );
              const activePhase = eventPhaseFilters[event.id] || "all";
              const visiblePhotos =
                activePhase === "all"
                  ? event.photos
                  : event.photos.filter((p) => p.phase === activePhase);

              return (
                <section key={event.id} className="pw-event-section">
                  {/* Event Cork Strip Header */}
                  <div
                    className="pw-event-board-header"
                    style={{
                      ["--event-accent" as any]: CATEGORY_META[event.category].accent,
                      borderLeftColor: CATEGORY_META[event.category].accent,
                    }}
                  >
                    <div className="pw-event-board-header-top">
                      <div className="pw-event-header-left">
                        <h3>
                          <span>{CATEGORY_META[event.category].icon}</span>
                          <span>{event.title}</span>
                        </h3>
                        <p>&ldquo;{event.tagline}&rdquo;</p>
                        <Link href={`/gallery/events/${event.id}`} className="pw-contact-link">
                          <Film size={13} /> Open contact sheet →
                        </Link>
                      </div>

                      <div className="pw-event-header-stats">
                        <span className="pw-stat-pill">📅 {event.date}</span>
                        {event.stats.participants && (
                          <span className="pw-stat-pill">👥 {event.stats.participants}+ hackers</span>
                        )}
                        {event.stats.prize && (
                          <span className="pw-stat-pill">🏆 {event.stats.prize} pool</span>
                        )}
                        {event.stats.duration && (
                          <span className="pw-stat-pill">⏱️ {event.stats.duration}</span>
                        )}
                      </div>
                    </div>

                    {/* Generic Phase / Sub-Album Chips (Rendered automatically if event has 2+ phases) */}
                    {availablePhases.length > 1 && (
                      <div className="pw-phase-chips-row">
                        <span className="pw-phase-chip-label">
                          <span>📂 Albums / Phases:</span>
                        </span>
                        <button
                          type="button"
                          className={`pw-phase-chip ${activePhase === "all" ? "active" : ""}`}
                          onClick={() => handlePhaseSelect(event.id, "all")}
                        >
                          ✦ All Moments ({event.photos.length})
                        </button>
                        {availablePhases.map((phase) => {
                          const count = event.photos.filter((p) => p.phase === phase).length;
                          return (
                            <button
                              key={phase}
                              type="button"
                              className={`pw-phase-chip ${activePhase === phase ? "active" : ""}`}
                              onClick={() => handlePhaseSelect(event.id, phase)}
                            >
                              {phase} ({count})
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Event Photo Grid */}
                  <div className="pw-board-grid">
                    {visiblePhotos.map((photo, photoIdx) => {
                      const uniqueKey = `${event.id}-${photo.caption}-${photoIdx}`;
                      const globalIdx = displayedPhotos.findIndex(
                        (p) => p.src === photo.src && p.caption === photo.caption
                      );
                      const angle = getPseudoAngle(uniqueKey, shuffleSeed);

                      return (
                        <div
                          key={uniqueKey}
                          className="pw-polaroid-wrapper"
                          onClick={() => {
                            if (globalIdx !== -1) handleOpenPhoto(globalIdx);
                          }}
                        >
                          <div
                            className="pw-polaroid"
                            style={{ transform: `rotate(${angle}deg)` }}
                          >
                            <div className={photoIdx % 2 === 0 ? "pw-pin" : "pw-tape"} />

                            <div className="pw-photo-frame">
                              <img
                                src={photo.src}
                                alt={photo.caption}
                                loading="lazy"
                                className="pw-photo-img"
                              />
                              <div className="pw-photo-vignette" />
                            </div>

                            <div className="pw-chin">
                              <p className="pw-caption">{photo.caption}</p>
                              <div className="pw-event-tag">
                                <span className="truncate max-w-[160px]">
                                  {photo.phase ? photo.phase : `#${photoIdx + 1} of ${event.photos.length}`}
                                </span>
                                <span className="pw-date-stamp">{event.date.split(",")[0]}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>

      {/* ─── EXPANDED LIGHTBOX ("HOLD TO THE LIGHT") ─── */}
      <AnimatePresence>
        {currentModalPhoto && (
          <motion.div
            className="pw-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
          >
            {/* Close Button */}
            <button
              className="pw-lightbox-close"
              onClick={handleCloseModal}
              aria-label="Close photo preview"
            >
              <X size={20} />
            </button>

            {/* Left Nav Arrow */}
            <button
              className="pw-lightbox-arrow pw-lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                handleLightboxNav("prev");
              }}
              aria-label="Previous polaroid"
            >
              <ArrowLeft size={22} />
            </button>

            {/* Right Nav Arrow */}
            <button
              className="pw-lightbox-arrow pw-lightbox-next"
              onClick={(e) => {
                e.stopPropagation();
                handleLightboxNav("next");
              }}
              aria-label="Next polaroid"
            >
              <ArrowRight size={22} />
            </button>

            {/* The Polaroid Card */}
            <motion.div
              className="pw-lightbox-card"
              initial={{ scale: 0.88, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.88, y: 15 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              {!isFlipped ? (
                /* ── FRONT SIDE ── */
                <>
                  <div className="pw-lightbox-frame">
                    <img
                      src={currentModalPhoto.src.replace("w=800", "w=1600")}
                      alt={currentModalPhoto.caption}
                      className="pw-lightbox-img"
                    />
                  </div>

                  <div className="pw-lightbox-info">
                    <p className="pw-lightbox-caption">&ldquo;{currentModalPhoto.caption}&rdquo;</p>
                    <div className="pw-lightbox-meta">
                      <span>
                        {currentModalPhoto.eventTitle}
                        {currentModalPhoto.phase && ` · ${currentModalPhoto.phase}`}
                      </span>
                      <span>
                        FRAME {selectedPhotoIndex !== null ? selectedPhotoIndex + 1 : 1} / {displayedPhotos.length}
                      </span>
                      <span className="pw-date-stamp">{currentModalPhoto.date}</span>
                    </div>
                  </div>

                  {/* Flip button */}
                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) playPaperRustle();
                        setIsFlipped(true);
                      }}
                      className="text-xs font-sans text-gray-500 hover:text-black flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <RotateCw size={12} />
                      Flip to read back notes
                    </button>
                  </div>
                </>
              ) : (
                /* ── BACK SIDE (VINTAGE NOTEPAD & PRINT SPECS) ── */
                <div className="py-6 px-4 min-h-[380px] flex flex-col justify-between text-gray-800">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-gray-300 pb-2">
                      <span className="font-sans text-xs uppercase tracking-widest text-red-600 font-bold">
                        ✦ ISTE STUDENT CHAPTER ARCHIVES
                      </span>
                      <span className="font-sans text-xs text-gray-500">
                        EXP NO. #{selectedPhotoIndex !== null ? selectedPhotoIndex + 1 : 1}
                      </span>
                    </div>

                    <div className="pt-2">
                      <h4 className="text-xl font-bold font-sans text-gray-900">
                        {currentModalPhoto.eventTitle}
                      </h4>
                      <p className="font-sans italic text-sm text-gray-600 mt-1">
                        &ldquo;{currentModalPhoto.tagline}&rdquo;
                      </p>
                    </div>

                    <div className="bg-amber-50/70 p-4 rounded border border-amber-200/60 font-sans text-xs text-gray-700 leading-relaxed space-y-2">
                      <p>
                        <strong>Memory Note:</strong> {currentModalPhoto.note || `${currentModalPhoto.caption}. Captured during ${currentModalPhoto.eventTitle} organized by ISTE SVEC / MBU Chapter.`}
                      </p>
                      <p className="text-gray-500 pt-1">
                        Recorded on: {currentModalPhoto.date} · 35mm Emulsion Process
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-200 flex items-center justify-between text-xs font-sans text-gray-400">
                    <span>GENUINE KODAK PROFESSIONAL PAPER</span>
                    <button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) playPaperRustle();
                        setIsFlipped(false);
                      }}
                      className="text-cyan-700 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCw size={12} />
                      Back to photo
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
