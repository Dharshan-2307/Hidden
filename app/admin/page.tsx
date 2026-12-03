"use client";

import { useState } from "react";
import { useAdmin } from "@/context/AdminContext";
import { X, Plus, Upload, Save, Lock, Trash2, Calendar, MapPin, ExternalLink, CheckCircle2, Image as ImageIcon, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import ConfirmModal, { type ConfirmState } from "@/components/admin/ConfirmModal";
import {
  AnnouncementsModule,
  AchievementsModule,
  GalleryModule,
  TeamsModule,
  ResourcesModule,
  TicketsModule,
} from "@/components/admin/AdminModules";

export default function AdminPage() {
  const {
    isAuthenticated,
    authLoading,
    login,
    logout,
    uploadImage,
    announcements,
    events,
    addEvent,
    deleteEvent,
    achievements,
    eventGallery,
    resources,
    supportTickets,
  } = useAdmin();

  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("events");
  const [successMsg, setSuccessMsg] = useState("");
  const [confirmState, setConfirmState] = useState<ConfirmState>(null);
  const [publishedToast, setPublishedToast] = useState<{
    title: string;
    message: string;
    href?: string;
  } | null>(null);

  // Event Form State
  const [eventName, setEventName] = useState("");
  const [eventCategory, setEventCategory] = useState("Hackathon");
  const [eventDesc, setEventDesc] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [eventPoster, setEventPoster] = useState("");
  const [eventFormLink, setEventFormLink] = useState("");
  const [eventStatBadge, setEventStatBadge] = useState("");
  const [eventType, setEventType] = useState<"upcoming" | "completed">("upcoming");
  const [eventHighlights, setEventHighlights] = useState<string[]>([]);
  const [newHighlight, setNewHighlight] = useState("");

  const [posterUploading, setPosterUploading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await login(pin);
    if (ok) {
      setError("");
    } else {
      setError("Invalid PIN");
    }
  };

  const handleAddHighlight = () => {
    if (newHighlight.trim() && !eventHighlights.includes(newHighlight.trim())) {
      setEventHighlights([...eventHighlights, newHighlight.trim()]);
      setNewHighlight("");
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Image file is larger than 5MB. Please choose a smaller image.");
        return;
      }
      setPosterUploading(true);
      try {
        const url = await uploadImage(file, "events");
        setEventPoster(url);
      } catch (err: any) {
        alert(err?.message || "Failed to upload event poster.");
      } finally {
        setPosterUploading(false);
      }
    }
  };

  const fillEventSample = () => {
    setEventName("Cloud & AI Bootcamp 2026");
    setEventCategory("Workshop");
    setEventDesc("Hands-on 6-hour workshop covering Next.js App Router, Gemini APIs, and production cloud deployment.");
    setEventDate("2026-05-12T10:00");
    setEventLocation("Innovation Lab · Block B");
    setEventPoster("https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80");
    setEventFormLink("https://forms.google.com");
    setEventType("upcoming");
    setEventStatBadge("150+ Seats");
    setEventHighlights(["Certificate Provided", "Hands-on Labs", "Cloud Credits"]);
  };

  const handleEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newEvent = {
      name: eventName.trim(),
      category: eventCategory,
      description: eventDesc.trim(),
      date: eventDate,
      location: eventLocation.trim(),
      poster: eventPoster || "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
      formLink: eventFormLink.trim() || "#",
      type: eventType,
      statBadge: eventStatBadge.trim() || undefined,
      highlights: eventHighlights.length > 0 ? eventHighlights : ["Certificate Provided", "Hands-on Experience"]
    };

    const notifyPublished = (title: string, message: string, href?: string) => {
      setPublishedToast({ title, message, href });
      setSuccessMsg(`✓ "${title}" published successfully!`);
      setTimeout(() => setSuccessMsg(""), 7000);
      setTimeout(() => setPublishedToast(null), 8000);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    setConfirmState({
      mode: "add",
      title: "Confirm Event Upload",
      question: "Are you sure you want to publish this event?",
      itemName: newEvent.name,
      payload: newEvent,
      onConfirm: () => {
        addEvent(newEvent);
        notifyPublished(
          newEvent.name,
          "Now active on the public schedule. Visitors can see the brief, countdown, and registration links.",
          "/events"
        );
        setEventName("");
        setEventDesc("");
        setEventDate("");
        setEventLocation("");
        setEventPoster("");
        setEventFormLink("");
        setEventStatBadge("");
        setEventHighlights([]);
      },
    });
  };

  const handleDeleteEvent = (id: number | string, name: string) => {
    setConfirmState({
      mode: "delete",
      title: "Delete Event",
      question: "Are you sure you want to delete this one?",
      itemName: name,
      onConfirm: () => {
        deleteEvent(id);
        setSuccessMsg(`Event "${name}" has been deleted.`);
        setTimeout(() => setSuccessMsg(""), 4000);
      },
    });
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-white flex items-center justify-center pt-24 px-4">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--primary)] animate-pulse">
          Verifying Session...
        </p>
      </div>
    );
  }

  // Locked Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-white flex items-center justify-center pt-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,200,0.06)_0%,transparent_60%)] pointer-events-none" />
        
        <div className="w-full max-w-md bg-[var(--bg2)] border border-[var(--border)] rounded-3xl p-8 relative z-10 shadow-[var(--glow)] backdrop-blur-xl">
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl bg-[var(--primary)]/10 border border-[var(--primary)]/30 flex items-center justify-center mx-auto mb-5 text-[var(--primary)]">
              <Lock size={26} />
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-display font-black text-white mb-2 uppercase">
              Admin Portal
            </h1>
            <p className="text-xs text-[var(--muted)] mb-6">
              Enter your chapter access PIN to deploy and manage club events.
            </p>

            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <input
                type="password"
                placeholder="Enter Chapter PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="bg-black/60 border border-white/10 rounded-xl p-3.5 text-white focus:outline-none focus:border-[var(--primary)] text-center text-lg tracking-widest transition-colors font-mono"
                required
              />
              {error && <p className="text-red-400 text-xs font-mono">{error}</p>}
              
              <button
                type="submit"
                className="bg-[var(--primary)] text-black font-bold font-mono text-xs uppercase tracking-wider py-3.5 rounded-xl hover:shadow-[var(--glow)] transition-all cursor-pointer"
              >
                Authenticate System
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-white pt-28 px-4 sm:px-8 pb-24 relative selection:bg-[var(--primary)] selection:text-black">
      
      {/* Floating Success Toast Alert */}
      <AnimatePresence>
        {publishedToast && (
          <motion.div
            initial={{ opacity: 0, y: -25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -25, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed top-6 right-6 md:top-8 md:right-8 z-[200] max-w-md w-[calc(100vw-3rem)] bg-[#080c1a] border-2 border-[var(--primary)] rounded-2xl p-5 shadow-[0_0_50px_rgba(0,255,200,0.4)] backdrop-blur-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--primary)]/20 border border-[var(--primary)]/50 flex items-center justify-center text-[var(--primary)] flex-shrink-0">
                <CheckCircle2 size={22} className="animate-pulse" />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                    Published Successfully!
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[var(--primary)] animate-ping" />
                </div>
                <h4 className="text-base font-bold text-white font-display line-clamp-1 mb-1">
                  {publishedToast.title}
                </h4>
                <p className="text-xs text-gray-300 mb-3 leading-relaxed">
                  {publishedToast.message}
                </p>

                <div className="flex items-center gap-2.5">
                  {publishedToast.href && (
                    <Link
                      href={publishedToast.href}
                      className="px-3.5 py-2 rounded-lg bg-[var(--primary)] text-black font-bold font-mono text-xs uppercase tracking-wider hover:opacity-90 transition-all flex items-center gap-1.5 shadow-[var(--glow)]"
                    >
                      <span>View Live</span>
                      <ExternalLink size={13} />
                    </Link>
                  )}

                  <button
                    onClick={() => setPublishedToast(null)}
                    className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-mono text-xs transition-colors cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              </div>

              <button
                onClick={() => setPublishedToast(null)}
                className="text-gray-400 hover:text-white p-1 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Header */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-white/10">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--primary)] flex items-center gap-1.5 font-bold mb-1">
            <span className="w-2 h-2 rounded-full bg-[var(--primary)] animate-pulse" />
            Chapter Control Room
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-black uppercase text-white">
            Admin Management
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/events"
            className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-white hover:text-[var(--primary)] hover:border-[var(--primary)]/50 transition-all flex items-center gap-1.5"
          >
            <span>Live Events Page</span>
            <ExternalLink size={13} />
          </Link>

          <button
            onClick={logout}
            className="px-4 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs font-mono transition-colors cursor-pointer"
          >
            Lock Portal
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Navigation Sidebar */}
        <div className="w-full lg:w-60 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 flex-shrink-0">
          {[
            { id: "announcements", label: "Announcements", count: announcements.length },
            { id: "events", label: "Events", count: events.length },
            { id: "achievements", label: "Achievements", count: achievements.length },
            { id: "gallery", label: "Photo Booth", count: eventGallery.length },
            { id: "teams", label: "Team Leads" },
            { id: "resources", label: "Study Resources", count: resources.length },
            { id: "tickets", label: "Support Tickets", count: supportTickets.length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-left px-4 py-3 rounded-xl font-mono text-xs uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center justify-between border ${
                activeTab === tab.id
                  ? "bg-[var(--primary)] text-black font-bold border-[var(--primary)] shadow-[var(--glow)]"
                  : "bg-[var(--bg2)] text-gray-400 border-white/10 hover:text-white hover:border-white/20"
              }`}
            >
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className={`px-2 py-0.5 rounded text-[10px] ${activeTab === tab.id ? "bg-black/20 text-black font-bold" : "bg-white/10 text-gray-300"}`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Content Canvas */}
        <div className="flex-1 bg-[var(--bg2)] border border-[var(--border)] rounded-3xl p-6 sm:p-8 relative shadow-2xl">
          
          {successMsg && (
            <div className="mb-6 p-4 rounded-xl bg-[var(--primary)]/15 border-2 border-[var(--primary)] text-[var(--primary)] text-xs font-mono flex items-center justify-between gap-3 shadow-[var(--glow)] animate-fadeIn">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 size={18} />
                <span className="font-bold">{successMsg}</span>
              </div>
              <Link
                href="/events"
                className="px-3 py-1.5 rounded-lg bg-[var(--primary)] text-black font-bold uppercase text-[11px] tracking-wider hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                View Live ↗
              </Link>
            </div>
          )}

          {activeTab === "events" ? (
            <div className="space-y-10">
              
              {/* Form Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-display font-black text-white uppercase tracking-tight mb-1">
                    Deploy New Event
                  </h2>
                  <p className="text-xs text-gray-400">
                    Publish a new hackathon, workshop, or mission record. It will immediately appear on the live <Link href="/events" className="text-[var(--primary)] underline">/events</Link> page.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={fillEventSample}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--primary)]/10 hover:bg-[var(--primary)]/20 border border-[var(--primary)]/30 text-[var(--primary)] font-mono text-[11px] transition-colors cursor-pointer shrink-0 self-start sm:self-center"
                >
                  <Sparkles size={12} /> Fill Sample Payload
                </button>
              </div>

              {/* Event Deployment Form */}
              <form onSubmit={handleEventSubmit} className="space-y-6">
                
                {/* Title */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-[var(--primary)] mb-2 font-bold">
                    Event Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-lg font-bold placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] transition-colors"
                    placeholder="e.g. HackNova 2026: 24h National Hackathon"
                  />
                </div>

                {/* Category & Status */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                      Event Category *
                    </label>
                    <select
                      value={eventCategory}
                      onChange={(e) => setEventCategory(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[var(--primary)] transition-colors cursor-pointer"
                    >
                      <option value="Hackathon">Hackathon</option>
                      <option value="Workshop">Workshop</option>
                      <option value="Contest">Contest / Competitive</option>
                      <option value="Symposium">Symposium / Talk</option>
                      <option value="Robotics">Robotics</option>
                      <option value="Sprint">Development Sprint</option>
                      <option value="Bootcamp">Bootcamp</option>
                      <option value="General">General Technical</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                      Event Stage / Status *
                    </label>
                    <div className="flex gap-4 p-2 bg-black/40 border border-white/10 rounded-xl">
                      <label className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-mono cursor-pointer transition-all has-[:checked]:bg-[var(--primary)] has-[:checked]:text-black has-[:checked]:font-bold text-gray-400">
                        <input
                          type="radio"
                          name="status"
                          value="upcoming"
                          checked={eventType === "upcoming"}
                          onChange={() => setEventType("upcoming")}
                          className="hidden"
                        />
                        Upcoming Mission
                      </label>
                      <label className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-mono cursor-pointer transition-all has-[:checked]:bg-[var(--secondary)] has-[:checked]:text-white has-[:checked]:font-bold text-gray-400">
                        <input
                          type="radio"
                          name="status"
                          value="completed"
                          checked={eventType === "completed"}
                          onChange={() => setEventType("completed")}
                          className="hidden"
                        />
                        Completed Archive
                      </label>
                    </div>
                  </div>
                </div>

                {/* Date & Location */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                      Event Date &amp; Time *
                    </label>
                    <input
                      type="datetime-local"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[var(--primary)] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                      Campus Venue / Room *
                    </label>
                    <input
                      type="text"
                      required
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] transition-colors"
                      placeholder="e.g. Main Auditorium & CS Lab 304"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                    Event Description *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={eventDesc}
                    onChange={(e) => setEventDesc(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] transition-colors resize-none leading-relaxed"
                    placeholder="Provide full brief of challenges, curriculum, mentor reviews, and prerequisites..."
                  />
                </div>

                {/* Poster: File Upload OR URL */}
                <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono uppercase tracking-widest text-[var(--primary)] font-bold flex items-center gap-1.5">
                      <ImageIcon size={14} />
                      Event Poster Artwork
                    </label>
                    <span className="text-[11px] text-gray-400">File upload or URL</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Device File Picker */}
                    <div>
                      <span className="text-[11px] font-mono text-gray-400 block mb-1.5">Option A: Choose File from Device</span>
                      <label className="flex flex-col items-center justify-center border-2 border-dashed border-white/15 hover:border-[var(--primary)]/60 rounded-xl p-4 cursor-pointer transition-colors text-center group bg-white/[0.01]">
                        <Upload size={20} className="text-gray-400 group-hover:text-[var(--primary)] mb-1 transition-colors" />
                        <span className="text-xs text-gray-300 font-mono">Upload JPG / PNG / WEBP</span>
                        <span className="text-[10px] text-gray-500">Max 3MB</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {/* Image URL Input */}
                    <div>
                      <span className="text-[11px] font-mono text-gray-400 block mb-1.5">Option B: Image URL</span>
                      <input
                        type="url"
                        value={eventPoster}
                        onChange={(e) => setEventPoster(e.target.value)}
                        className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] transition-colors font-mono"
                        placeholder="https://images.unsplash.com/..."
                      />
                      <p className="text-[10px] text-gray-500 mt-1">Leave empty to use high-res default poster.</p>
                    </div>
                  </div>

                  {/* Thumbnail Preview */}
                  {eventPoster && (
                    <div className="relative w-36 h-24 rounded-lg overflow-hidden border border-[var(--primary)]/40 mt-3 group">
                      <img src={eventPoster} alt="Poster preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setEventPoster("")}
                        className="absolute top-1 right-1 bg-black/80 text-red-400 p-1 rounded-full hover:bg-black transition-colors"
                        title="Remove poster"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Form Link & Stat Badge */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                      Registration Form URL (Google Form / Unstop)
                    </label>
                    <input
                      type="url"
                      value={eventFormLink}
                      onChange={(e) => setEventFormLink(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] transition-colors font-mono"
                      placeholder="https://forms.google.com/..."
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                      Key Stat / Prize Badge
                    </label>
                    <input
                      type="text"
                      value={eventStatBadge}
                      onChange={(e) => setEventStatBadge(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] transition-colors"
                      placeholder="e.g. ₹75,000 Cash Pool or 200+ Seats"
                    />
                  </div>
                </div>

                {/* Highlights Tags */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                    Event Feature Tags (Type &amp; Press Enter)
                  </label>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={newHighlight}
                      onChange={(e) => setNewHighlight(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddHighlight())}
                      className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] transition-colors font-mono"
                      placeholder="e.g. 24h Non-Stop Sprint, Hardware Kits Provided, Food Included..."
                    />
                    <button
                      type="button"
                      onClick={handleAddHighlight}
                      className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Add Tag
                    </button>
                  </div>

                  {eventHighlights.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {eventHighlights.map((hl, i) => (
                        <span
                          key={i}
                          className="bg-white/5 text-[var(--primary)] px-3 py-1 rounded-full text-xs font-mono border border-white/10 flex items-center gap-1.5"
                        >
                          <span>✓ {hl}</span>
                          <button
                            type="button"
                            onClick={() => setEventHighlights(eventHighlights.filter((_, idx) => idx !== i))}
                            className="text-gray-400 hover:text-red-400 ml-1 cursor-pointer"
                          >
                            &times;
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit Action */}
                <div className="pt-4 border-t border-white/10">
                  <button
                    type="submit"
                    className="w-full bg-[var(--primary)] text-black font-bold font-mono text-sm uppercase tracking-wider py-4 rounded-xl hover:shadow-[var(--glow)] transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01]"
                  >
                    <Save size={18} />
                    <span>Deploy &amp; Publish Event to /events</span>
                  </button>
                </div>
              </form>

              {/* ── CUSTOM DEPLOYED EVENTS MANAGEMENT LIST ───────────────── */}
              <div className="pt-10 border-t border-white/10 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-display font-black text-white uppercase">
                      Currently Deployed Custom Events ({events.length})
                    </h3>
                    <p className="text-xs text-gray-400">
                      These are the live events added through this admin portal stored in local records.
                    </p>
                  </div>
                </div>

                {events.length > 0 ? (
                  <div className="space-y-3">
                    {events.map((ev: any) => (
                      <div
                        key={ev.id}
                        className="p-4 rounded-2xl bg-black/40 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-white/20 transition-all"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-black flex-shrink-0 border border-white/10">
                            <img src={ev.poster} alt={ev.name} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[var(--primary)] text-black font-bold">
                                {ev.category || "Event"}
                              </span>
                              <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${ev.type === "completed" ? "bg-purple-900/60 text-purple-300" : "bg-emerald-900/60 text-emerald-300"}`}>
                                {ev.type || "upcoming"}
                              </span>
                            </div>
                            <h4 className="text-sm font-bold text-white font-display line-clamp-1">{ev.name}</h4>
                            <span className="text-xs text-gray-400 font-mono flex items-center gap-1 mt-0.5">
                              <Calendar size={12} className="text-[var(--primary)]" />
                              {ev.date} · {ev.location}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 self-end sm:self-center">
                          <Link
                            href="/events"
                            className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-mono text-gray-300 hover:text-white transition-colors"
                          >
                            View Live
                          </Link>
                          
                          <button
                            type="button"
                            onClick={() => handleDeleteEvent(ev.id, ev.name)}
                            className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors cursor-pointer"
                            title="Delete Event"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 rounded-2xl border border-dashed border-white/10 text-center text-gray-500 text-xs font-mono">
                    No custom events created yet. Use the form above to release an event.
                  </div>
                )}
              </div>

            </div>
          ) : activeTab === "announcements" ? (
            <AnnouncementsModule
              onConfirm={setConfirmState}
              onNotify={(title, message, href) => {
                setPublishedToast({ title, message, href });
                setSuccessMsg(`✓ "${title}" published!`);
                setTimeout(() => setSuccessMsg(""), 6000);
                setTimeout(() => setPublishedToast(null), 7000);
              }}
            />
          ) : activeTab === "achievements" ? (
            <AchievementsModule
              onConfirm={setConfirmState}
              onNotify={(title, message, href) => {
                setPublishedToast({ title, message, href });
                setSuccessMsg(`✓ "${title}" published!`);
                setTimeout(() => setSuccessMsg(""), 6000);
                setTimeout(() => setPublishedToast(null), 7000);
              }}
            />
          ) : activeTab === "gallery" ? (
            <GalleryModule
              onConfirm={setConfirmState}
              onNotify={(title, message, href) => {
                setPublishedToast({ title, message, href });
                setSuccessMsg(`✓ "${title}" pinned to gallery!`);
                setTimeout(() => setSuccessMsg(""), 6000);
                setTimeout(() => setPublishedToast(null), 7000);
              }}
            />
          ) : activeTab === "teams" ? (
            <TeamsModule
              onConfirm={setConfirmState}
              onNotify={(title, message, href) => {
                setPublishedToast({ title, message, href });
                setSuccessMsg(`✓ "${title}" added to team!`);
                setTimeout(() => setSuccessMsg(""), 6000);
                setTimeout(() => setPublishedToast(null), 7000);
              }}
            />
          ) : activeTab === "resources" ? (
            <ResourcesModule
              onConfirm={setConfirmState}
              onNotify={(title, message, href) => {
                setPublishedToast({ title, message, href });
                setSuccessMsg(`✓ "${title}" published to resources!`);
                setTimeout(() => setSuccessMsg(""), 6000);
                setTimeout(() => setPublishedToast(null), 7000);
              }}
            />
          ) : (
            <TicketsModule onConfirm={setConfirmState} />
          )}
        </div>
      </div>

      <ConfirmModal state={confirmState} onClose={() => setConfirmState(null)} />
    </div>
  );
}
