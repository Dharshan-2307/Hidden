"use client";

/* Event contact sheet: an event's photos laid out as strips of 35mm film on
   a sheet of photo paper. Hover a frame for the loupe, click to circle it in
   grease pencil and open it full size. Seed photos come from
   lib/data/gallery-data.ts; admin uploads (Alt+A) are stored in the browser
   and added after them. */

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { getCategoryBySlug } from "@/lib/category-metadata";
import { GALLERY_EVENTS, CATEGORY_META } from "@/lib/data/gallery-data";
import {
  getGalleryPhotos,
  saveGalleryPhoto,
  deleteGalleryPhoto,
  updateGalleryPhoto,
  GalleryPhoto
} from "@/lib/gallery-storage";
import {
  ArrowLeft, Search, Upload, Trash2, Edit, X,
  ChevronLeft, ChevronRight, Download, Share2, Camera, Lock
} from "lucide-react";

type SheetPhoto = GalleryPhoto & { seed?: boolean; phase?: string };

const LOUPE = 180; // loupe diameter in px
const ZOOM = 2.6;

type LoupeState = { src: string; x: number; y: number; relX: number; relY: number; w: number; h: number } | null;

/* Hand-drawn grease-pencil ring, drawn on when a frame is marked */
function GreaseRing({ seedKey }: { seedKey: string }) {
  const tilt = (seedKey.length * 37) % 9 - 4;
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 70"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -inset-[7%] z-10 h-[114%] w-[114%]"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <motion.path
        d="M50 4 C80 3 97 16 96 35 C95 56 74 67 48 66 C22 65 4 54 4 35 C4 15 24 5 54 6 C70 7 82 11 88 17"
        fill="none"
        stroke="#e11d48"
        strokeWidth="2.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0, opacity: 0.9 }}
        animate={{ pathLength: 1, opacity: 0.95 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        style={{ filter: "drop-shadow(0 0 1px rgba(225,29,72,0.6))" }}
      />
    </svg>
  );
}

export default function CategoryGalleryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const event = GALLERY_EVENTS.find((e) => e.id === slug);
  const fallback = getCategoryBySlug(slug) || {
    slug,
    title: slug.charAt(0).toUpperCase() + slug.slice(1).replace("-", " "),
    description: "Event highlights and moments.",
    icon: "Image",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200"
  };
  const title = event?.title ?? fallback.title;
  const description = event?.description ?? fallback.description;
  const cover = event?.photos[0]?.src ?? fallback.image;
  const accent = event ? CATEGORY_META[event.category].accent : "#6BE6FF";

  // Seed photos from the event catalogue (read-only)
  const seedPhotos: SheetPhoto[] = (event?.photos ?? []).map((p, i) => ({
    id: `seed-${slug}-${i}`,
    category: slug,
    title: p.caption,
    imageUrl: p.src,
    featured: i % 4 === 0,
    timestamp: 0,
    seed: true,
    phase: p.phase,
  }));

  // State
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState("");
  const [filterMode, setFilterMode] = useState<"all" | "featured" | "recent">("all");

  // Lightbox
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Contact sheet: frames marked with the grease pencil, and the loupe
  const [marked, setMarked] = useState<Set<string>>(new Set());
  const [loupe, setLoupe] = useState<LoupeState>(null);
  const [finePointer, setFinePointer] = useState(false);
  useEffect(() => {
    setFinePointer(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  // Modals
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState<GalleryPhoto | null>(null);
  const [uploadData, setUploadData] = useState({ title: "", base64: "", featured: false });
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch photos
  const loadPhotos = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getGalleryPhotos(slug);
      setPhotos(data);
    } catch (e) {
      console.error("Failed to load photos", e);
    }
    setIsLoading(false);
  }, [slug]);

  useEffect(() => {
    loadPhotos();
  }, [loadPhotos]);

  // Admin Shortcut Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        if (!isAdmin) setShowAdminLogin(true);
        else setIsAdmin(false); // Toggle off if already admin
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAdmin]);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === "IST-admin-2k26") {
      setIsAdmin(true);
      setShowAdminLogin(false);
      setAdminPassword("");
    } else {
      alert("Incorrect password");
    }
  };

  // File Upload Handling
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadData(prev => ({ ...prev, base64: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadData.base64) return alert("Please select an image");

    const newPhoto: GalleryPhoto = {
      id: Date.now().toString(),
      category: slug,
      title: uploadData.title || "Untitled",
      imageUrl: uploadData.base64,
      featured: uploadData.featured,
      timestamp: Date.now()
    };

    await saveGalleryPhoto(newPhoto);
    setShowUploadModal(false);
    setUploadData({ title: "", base64: "", featured: false });
    loadPhotos();
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (showEditModal) {
      await updateGalleryPhoto(showEditModal.id, {
        title: showEditModal.title,
        featured: showEditModal.featured
      });
      setShowEditModal(null);
      loadPhotos();
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this photo?")) {
      await deleteGalleryPhoto(id);
      loadPhotos();
    }
  };

  // Filtering
  const sheet: SheetPhoto[] = [...seedPhotos, ...photos];
  const filteredPhotos = sheet.filter(p => {
    const matchesSearch = `${p.title} ${p.phase ?? ""}`.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (filterMode === "featured") return p.featured;
    return true;
  });

  const displayedPhotos = filterMode === "recent"
    ? [...filteredPhotos].sort((a, b) => b.timestamp - a.timestamp).slice(0, 10)
    : filteredPhotos;

  const openFrame = (index: number, id: string) => {
    setMarked((m) => new Set(m).add(id));
    setLoupe(null);
    setLightboxIndex(index);
  };

  const moveLoupe = (e: React.MouseEvent<HTMLElement>, src: string) => {
    if (!finePointer) return;
    const r = e.currentTarget.getBoundingClientRect();
    setLoupe({ src, x: e.clientX, y: e.clientY, relX: e.clientX - r.left, relY: e.clientY - r.top, w: r.width, h: r.height });
  };

  const frameNo = (i: number) => `${i + 1}${i % 2 ? "A" : ""}`;
  const selectsCount = sheet.filter((p) => p.featured).length;

  return (
    <div className="min-h-screen bg-[#0a0907] text-white">
      {/* Hero Header */}
      <div className="relative w-full overflow-hidden pb-12 pt-[calc(95px+3rem)]">
        <div className="absolute inset-0 z-0">
          <img src={cover} alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0907] via-[#0a0907]/85 to-[#0a0907]/40" />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <Link
            href="/gallery#polaroid-wall"
            className="mb-6 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
          >
            <ArrowLeft size={18} /> Back to the gallery
          </Link>

          <span className="block text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: accent }}>
            Contact sheet{event ? ` · ${event.date}` : ""}
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white md:text-6xl">
            {title}
          </h1>
          {event && <p className="mt-2 text-lg text-white/80">{event.subtitle}</p>}
          <p className="mt-3 max-w-2xl text-white/60">{description}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-md">
              <span className="block font-display text-2xl font-bold text-[#f5b14a]">{sheet.length}</span>
              <span className="text-[11px] uppercase tracking-widest text-gray-400">Frames</span>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-md">
              <span className="block font-display text-2xl font-bold text-rose-400">{selectsCount}</span>
              <span className="text-[11px] uppercase tracking-widest text-gray-400">Selects</span>
            </div>
            {event?.stats.participants && (
              <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-md">
                <span className="block font-display text-2xl font-bold text-white">{event.stats.participants}+</span>
                <span className="text-[11px] uppercase tracking-widest text-gray-400">Participants</span>
              </div>
            )}
            {event?.stats.duration && (
              <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-md">
                <span className="block font-display text-2xl font-bold text-white">{event.stats.duration}</span>
                <span className="text-[11px] uppercase tracking-widest text-gray-400">Duration</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="sticky top-[95px] z-40 border-b border-white/5 bg-[#0a0907]/90 backdrop-blur-md">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-4 md:flex-row">
          <div className="flex w-full items-center gap-3 md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="text"
                placeholder="Search frames..."
                aria-label="Search frames"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-white/10 bg-white/[0.04] py-2 pl-10 pr-4 text-sm text-white transition-colors focus:border-[#f5b14a] focus:outline-none"
              />
            </div>
            <div className="flex rounded-full border border-white/10 bg-white/[0.04] p-1">
              {([["all", "All"], ["featured", "Selects"], ["recent", "Recent"]] as const).map(([mode, label]) => (
                <button
                  key={mode}
                  onClick={() => setFilterMode(mode)}
                  aria-pressed={filterMode === mode}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${filterMode === mode ? "bg-[#f5b14a] text-black" : "text-gray-400 hover:text-white"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <p className="hidden text-xs text-white/45 lg:block">
            Hover a frame for the loupe · click to mark it and view full size
          </p>

          {isAdmin && (
            <button
              onClick={() => setShowUploadModal(true)}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-2 text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all hover:from-purple-400 hover:to-blue-400 md:w-auto"
            >
              <Upload size={16} /> Add Photo
            </button>
          )}
        </div>
      </div>

      {/* Contact Sheet */}
      <div className="container mx-auto px-4 py-12">
        {isLoading && sheet.length === 0 ? (
          <div className="flex h-64 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-t-2 border-solid border-[#f5b14a]"></div>
          </div>
        ) : displayedPhotos.length > 0 ? (
          <div className="relative">
            {/* light-table glow behind the paper */}
            <div aria-hidden className="absolute -inset-6 rounded-[28px] bg-[radial-gradient(ellipse_at_center,rgba(255,236,200,0.16),transparent_70%)] blur-2xl" />
            <div className="relative rounded-md bg-[#ebe6da] p-4 text-[#1c1a17] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:p-7 md:rotate-[-0.25deg]">
              {/* paper header, like a lab's printed roll label */}
              <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b border-black/15 pb-3">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-black/50">ISTE MBU · Photo lab</div>
                  <div className="font-display text-lg font-bold uppercase tracking-wide">
                    Roll {String(Math.max(1, GALLERY_EVENTS.findIndex((e) => e.id === slug) + 1)).padStart(2, "0")} · {title}
                  </div>
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/55">
                  {displayedPhotos.length} exp. · ISTE 400TX
                </div>
              </div>

              <div className="grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-4">
                {displayedPhotos.map((photo, index) => {
                  const isMarked = photo.featured || marked.has(photo.id);
                  return (
                    <motion.div
                      key={photo.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(index, 12) * 0.04 }}
                      className="group relative bg-[#141210] px-[6px]"
                    >
                      {/* top sprocket holes */}
                      <div aria-hidden className="h-[14px] bg-[length:22px_8px] bg-[position:4px_3px] bg-repeat-x" style={{ backgroundImage: "linear-gradient(90deg, #ebe6da 0 10px, transparent 10px)" }} />

                      <button
                        type="button"
                        onClick={() => openFrame(index, photo.id)}
                        onMouseMove={(e) => moveLoupe(e, photo.imageUrl)}
                        onMouseLeave={() => setLoupe(null)}
                        aria-label={`Open frame ${frameNo(index)}: ${photo.title}`}
                        className={`relative block aspect-[3/2] w-full overflow-visible ${finePointer ? "cursor-none" : "cursor-pointer"}`}
                      >
                        <span className="absolute inset-0 overflow-hidden">
                          <img
                            src={photo.imageUrl}
                            alt={photo.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-300 group-hover:brightness-110"
                          />
                        </span>
                        {isMarked && <GreaseRing seedKey={photo.id} />}
                        {photo.featured && (
                          <span className="absolute right-1 top-1 z-20 rotate-6 rounded-sm bg-[#e11d48] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow">
                            Select
                          </span>
                        )}
                      </button>

                      {/* film edge print: frame number + caption */}
                      <div className="flex h-[16px] items-center justify-between gap-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#f5a524]/85">
                        <span className="truncate">{photo.phase ?? photo.title}</span>
                        <span className="shrink-0">▸ {frameNo(index)}</span>
                      </div>

                      {/* bottom sprocket holes */}
                      <div aria-hidden className="h-[12px] bg-[length:22px_8px] bg-[position:4px_1px] bg-repeat-x" style={{ backgroundImage: "linear-gradient(90deg, #ebe6da 0 10px, transparent 10px)" }} />

                      {/* Admin Actions (uploaded photos only) */}
                      {isAdmin && !photo.seed && (
                        <div className="absolute right-2 top-5 z-30 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                          <button
                            onClick={(e) => { e.stopPropagation(); setShowEditModal(photo); }}
                            className="rounded-lg bg-blue-500/80 p-2 text-white hover:bg-blue-500"
                            aria-label="Edit photo"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={(e) => handleDelete(photo.id, e)}
                            className="rounded-lg bg-red-500/80 p-2 text-white hover:bg-red-500"
                            aria-label="Delete photo"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-black/15 pt-3 text-[11px] text-black/55">
                <span>
                  <span className="mr-1 inline-block h-2.5 w-4 rounded-full border-2 border-[#e11d48] align-middle" /> Circled frames are the lab&apos;s selects and the ones you opened.
                </span>
                <span className="uppercase tracking-[0.2em]">{event ? CATEGORY_META[event.category].label : "Archive"}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex h-64 flex-col items-center justify-center text-center">
            <Camera size={64} className="mb-4 text-gray-700" />
            <h3 className="mb-2 text-2xl font-bold text-gray-400">No frames found</h3>
            <p className="mb-6 max-w-md text-gray-600">
              {searchQuery ? "Try adjusting your search or filters." : "This roll hasn't been developed yet. Check back after the event."}
            </p>
            {isAdmin && (
              <button
                onClick={() => setShowUploadModal(true)}
                className="rounded-full border border-[#6BE6FF]/30 px-6 py-2 text-[#6BE6FF] transition-colors hover:bg-[#6BE6FF]/10"
              >
                Upload First Photo
              </button>
            )}
          </div>
        )}
      </div>

      {/* Loupe: magnifies the frame under the cursor */}
      {loupe && (
        <div
          aria-hidden
          className="pointer-events-none fixed z-[150] overflow-hidden rounded-full border-[7px] border-[#1d1b19] bg-black shadow-[0_18px_50px_rgba(0,0,0,0.7),inset_0_0_0_1px_rgba(255,255,255,0.25)]"
          style={{ width: LOUPE, height: LOUPE, left: loupe.x - LOUPE / 2, top: loupe.y - LOUPE / 2 }}
        >
          <img
            src={loupe.src}
            alt=""
            className="absolute max-w-none object-cover"
            style={{
              width: loupe.w * ZOOM,
              height: loupe.h * ZOOM,
              left: -(loupe.relX * ZOOM - LOUPE / 2 + 7),
              top: -(loupe.relY * ZOOM - LOUPE / 2 + 7),
            }}
          />
          <span className="absolute inset-0 rounded-full shadow-[inset_0_0_24px_rgba(0,0,0,0.55)]" />
          <span className="absolute left-[18%] top-[12%] h-6 w-10 -rotate-[30deg] rounded-full bg-white/15 blur-[3px]" />
        </div>
      )}

      {/* --- MODALS --- */}

      {/* Admin Login Modal */}
      <AnimatePresence>
        {showAdminLogin && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <div className="w-full max-w-sm bg-[#0F1F35] border border-white/10 rounded-2xl p-6 relative">
              <button onClick={() => setShowAdminLogin(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white cursor-pointer"><X size={20}/></button>
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-2"><Lock className="text-purple-400"/> Admin Unlock</h2>
              
              {/* Security Warning Comment */}
              <div className="text-xs text-yellow-500/80 bg-yellow-500/10 p-2 rounded mb-6 font-sans">
                // Frontend-only mock admin system.<br/>
                // Replace with backend authentication before production deployment.
              </div>

              <form onSubmit={handleAdminLogin} className="flex flex-col gap-4">
                <input 
                  type="password" 
                  autoFocus
                  placeholder="Enter Password" 
                  value={adminPassword}
                  onChange={e => setAdminPassword(e.target.value)}
                  className="bg-[#071120] border border-white/10 rounded-lg px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
                />
                <button type="submit" className="bg-purple-500 hover:bg-purple-400 text-white font-bold py-3 rounded-lg cursor-pointer">
                  Unlock Access
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUploadModal && isAdmin && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <div className="w-full max-w-md bg-[#0F1F35] border border-white/10 rounded-2xl p-6 relative">
              <button onClick={() => {setShowUploadModal(false); setUploadData({title:"", base64:"", featured:false})}} className="absolute top-4 right-4 text-gray-400 hover:text-white cursor-pointer"><X size={20}/></button>
              <h2 className="text-2xl font-bold mb-6 text-[#6BE6FF]">Upload Photo</h2>
              <form onSubmit={handleUploadSubmit} className="flex flex-col gap-4">
                
                <div 
                  className={`border-2 border-dashed rounded-xl h-48 flex flex-col items-center justify-center cursor-pointer overflow-hidden relative ${uploadData.base64 ? 'border-transparent' : 'border-gray-600 hover:border-[#6BE6FF]'}`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {uploadData.base64 ? (
                    <img src={uploadData.base64} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <>
                      <Upload size={32} className="text-gray-500 mb-2" />
                      <span className="text-gray-400">Click to browse (Max 5MB)</span>
                    </>
                  )}
                  <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                </div>

                <input 
                  type="text" 
                  placeholder="Photo Title / Description" 
                  value={uploadData.title}
                  onChange={e => setUploadData({...uploadData, title: e.target.value})}
                  className="bg-[#071120] border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#6BE6FF] focus:outline-none"
                  required
                />
                
                <label className="flex items-center gap-2 text-gray-300 cursor-pointer">
                  <input type="checkbox" checked={uploadData.featured} onChange={e => setUploadData({...uploadData, featured: e.target.checked})} className="w-4 h-4 accent-[#6BE6FF]" />
                  Mark as Featured Highlight
                </label>

                <button type="submit" className="bg-[#6BE6FF] text-[#071120] hover:bg-white font-bold py-3 rounded-lg cursor-pointer mt-2">
                  Save to Gallery
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Modal */}
      <AnimatePresence>
        {showEditModal && isAdmin && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <div className="w-full max-w-sm bg-[#0F1F35] border border-white/10 rounded-2xl p-6 relative">
              <button onClick={() => setShowEditModal(null)} className="absolute top-4 right-4 text-gray-400 hover:text-white cursor-pointer"><X size={20}/></button>
              <h2 className="text-2xl font-bold mb-6 text-white">Edit Photo Info</h2>
              <form onSubmit={handleEditSubmit} className="flex flex-col gap-4">
                <input 
                  type="text" 
                  value={showEditModal.title}
                  onChange={e => setShowEditModal({...showEditModal, title: e.target.value})}
                  className="bg-[#071120] border border-white/10 rounded-lg px-4 py-3 text-white focus:border-blue-400 focus:outline-none"
                  required
                />
                <label className="flex items-center gap-2 text-gray-300 cursor-pointer">
                  <input type="checkbox" checked={showEditModal.featured} onChange={e => setShowEditModal({...showEditModal, featured: e.target.checked})} className="w-4 h-4 accent-blue-400" />
                  Featured
                </label>
                <button type="submit" className="bg-blue-500 hover:bg-blue-400 text-white font-bold py-3 rounded-lg cursor-pointer mt-2">
                  Update Settings
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Preview */}
      <AnimatePresence>
        {lightboxIndex !== null && displayedPhotos[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 flex flex-col backdrop-blur-lg"
          >
            <div className="flex justify-between items-center p-4 md:p-6 text-white absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/50 to-transparent">
              <div className="text-sm font-sans text-gray-400">
                {lightboxIndex + 1} / {displayedPhotos.length}
              </div>
              <div className="flex items-center gap-4">
                <button className="hover:text-[#6BE6FF] transition-colors"><Download size={20}/></button>
                <button className="hover:text-[#6BE6FF] transition-colors"><Share2 size={20}/></button>
                <button onClick={() => setLightboxIndex(null)} className="hover:text-red-400 transition-colors ml-4"><X size={28}/></button>
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center relative px-12 md:px-24">
              <button 
                onClick={() => setLightboxIndex(prev => prev! > 0 ? prev! - 1 : displayedPhotos.length - 1)}
                className="absolute left-4 md:left-8 text-white/50 hover:text-white hover:scale-110 transition-all p-2"
              >
                <ChevronLeft size={40} />
              </button>

              <motion.img 
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                src={displayedPhotos[lightboxIndex].imageUrl} 
                alt={displayedPhotos[lightboxIndex].title} 
                className="max-w-full max-h-[80vh] object-contain shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-md"
              />

              <button 
                onClick={() => setLightboxIndex(prev => prev! < displayedPhotos.length - 1 ? prev! + 1 : 0)}
                className="absolute right-4 md:right-8 text-white/50 hover:text-white hover:scale-110 transition-all p-2"
              >
                <ChevronRight size={40} />
              </button>
            </div>

            <div className="p-6 md:p-8 text-center absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent">
              <h3 className="text-2xl font-bold text-white mb-2">{displayedPhotos[lightboxIndex].title}</h3>
              <p className="text-gray-400 text-sm">
                Frame {frameNo(lightboxIndex)} ·{" "}
                {displayedPhotos[lightboxIndex].seed
                  ? [displayedPhotos[lightboxIndex].phase, event?.date].filter(Boolean).join(" · ")
                  : new Date(displayedPhotos[lightboxIndex].timestamp).toLocaleDateString()}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
