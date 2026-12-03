"use client";

import { useState } from "react";
import Link from "next/link";
import { useAdmin, type AnnouncementItem } from "@/context/AdminContext";
import type { ConfirmState } from "@/components/admin/ConfirmModal";
import { GALLERY_EVENTS } from "@/lib/data/gallery-data";
import {
  Trash2,
  Upload,
  ExternalLink,
  Megaphone,
  Trophy,
  Image as ImageIcon,
  Users,
  BookOpen,
  LifeBuoy,
  Eye,
  EyeOff,
  Save,
  Sparkles,
  RotateCcw,
} from "lucide-react";

type NotifyFn = (title: string, message: string, liveHref?: string) => void;
type ConfirmFn = (state: ConfirmState) => void;

function ImageField({
  label,
  value,
  onChange,
  folder = "uploads",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  folder?: string;
  placeholder?: string;
}) {
  const { uploadImage } = useAdmin();
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      alert("Image file is larger than 5MB. Please choose a smaller image.");
      return;
    }
    setUploading(true);
    try {
      const url = await uploadImage(file, folder);
      onChange(url);
    } catch (err: any) {
      alert(err?.message || "Failed to upload image to Supabase Storage.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-xs font-mono text-gray-300 uppercase tracking-wider block">
        {label}
      </label>
      <div className="flex flex-col sm:flex-row gap-3">
        <label className="flex-1 flex items-center justify-center gap-2.5 bg-black/50 border-2 border-dashed border-white/15 hover:border-[var(--primary)]/60 rounded-xl p-3.5 cursor-pointer transition-all group">
          <Upload size={16} className="text-[var(--primary)] group-hover:scale-110 transition-transform" />
          <span className="text-xs font-mono text-gray-300 group-hover:text-white">
            {uploading
              ? "Uploading to Supabase..."
              : value
              ? "Image Ready ✓ (Click to Replace)"
              : "Upload from Device"}
          </span>
          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void handleFile(file);
            }}
            className="hidden"
          />
        </label>
        <input
          type="url"
          placeholder={placeholder || "Or paste image URL (https://...)"}
          value={value.startsWith("data:") ? "" : value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[var(--primary)] font-mono"
        />
      </div>
      {value && (
        <div className="relative h-28 w-48 rounded-xl overflow-hidden border border-white/15 bg-black">
          <img src={value} alt="Preview" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute top-1.5 right-1.5 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-red-400 hover:bg-red-500 hover:text-white cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}

function SampleButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--primary)]/10 hover:bg-[var(--primary)]/20 border border-[var(--primary)]/30 text-[var(--primary)] font-mono text-[11px] transition-colors cursor-pointer shrink-0"
    >
      <Sparkles size={12} /> Fill Sample Payload
    </button>
  );
}

/* ── 1. ANNOUNCEMENTS MODULE ──────────────────────────────────────────────── */
export function AnnouncementsModule({
  onNotify,
  onConfirm,
}: {
  onNotify: NotifyFn;
  onConfirm: ConfirmFn;
}) {
  const { announcements, addAnnouncement, toggleAnnouncement, deleteAnnouncement } = useAdmin();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [tag, setTag] = useState<AnnouncementItem["tag"]>("Notice");
  const [ctaLabel, setCtaLabel] = useState("");
  const [ctaLink, setCtaLink] = useState("");

  const fillSample = () => {
    setTitle("HackNova 2026 Registrations Open");
    setTag("Registration");
    setMessage("Form your 2–4 member squad before April 10 to compete for ₹1,50,000 in prizes.");
    setCtaLabel("Explore Events");
    setCtaLink("/events");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: title.trim(),
      message: message.trim(),
      tag,
      ctaLabel: ctaLabel.trim() || undefined,
      ctaLink: ctaLink.trim() || undefined,
      active: true,
    };

    onConfirm({
      mode: "add",
      title: "Confirm Announcement",
      question: "Are you sure you want to add this announcement?",
      itemName: payload.title,
      payload,
      onConfirm: () => {
        addAnnouncement(payload);
        onNotify(payload.title, "Announcement is now live on the homepage banner.", "/");
        setTitle("");
        setMessage("");
        setCtaLabel("");
        setCtaLink("");
      },
    });
  };

  const askDelete = (id: number | string, itemTitle: string) => {
    onConfirm({
      mode: "delete",
      title: "Delete Announcement",
      question: "Are you sure you want to delete this one?",
      itemName: itemTitle,
      onConfirm: () => deleteAnnouncement(id),
    });
  };

  return (
    <div className="space-y-8">
      <div className="pb-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-display font-black uppercase text-white flex items-center gap-2">
            <Megaphone size={22} className="text-[var(--primary)]" /> Site Announcements
          </h2>
          <p className="text-xs text-[var(--muted)] mt-1">
            Publish live notices, registration alerts, or results directly to the homepage banner.
          </p>
        </div>
        <SampleButton onClick={fillSample} />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            required
            type="text"
            placeholder="Announcement Headline (e.g. HackNova Registration Open)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="md:col-span-2 bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          />
          <select
            value={tag}
            onChange={(e) => setTag(e.target.value as AnnouncementItem["tag"])}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          >
            <option value="Notice">Notice</option>
            <option value="Urgent">Urgent</option>
            <option value="Registration">Registration</option>
            <option value="Result">Result</option>
          </select>
        </div>

        <textarea
          required
          rows={2}
          placeholder="Short announcement details..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)] resize-none"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Optional Button Label (e.g. Register Now)"
            value={ctaLabel}
            onChange={(e) => setCtaLabel(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          />
          <input
            type="text"
            placeholder="Optional Link (e.g. /events or https://...)"
            value={ctaLink}
            onChange={(e) => setCtaLink(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white font-mono focus:outline-none focus:border-[var(--primary)]"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[var(--primary)] text-black font-bold font-mono text-xs uppercase tracking-wider py-3.5 rounded-xl hover:shadow-[var(--glow)] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Save size={16} /> Publish Announcement to Homepage
        </button>
      </form>

      <div className="pt-6 border-t border-white/10 space-y-3">
        <h3 className="text-sm font-mono uppercase tracking-wider text-gray-300">
          Published Announcements ({announcements.length})
        </h3>
        {announcements.length === 0 ? (
          <div className="p-6 rounded-2xl border border-dashed border-white/10 text-center text-xs font-mono text-gray-500">
            No announcements published yet.
          </div>
        ) : (
          announcements.map((a) => (
            <div
              key={a.id}
              className="p-4 rounded-2xl bg-black/40 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[var(--primary)]/20 text-[var(--primary)]">
                    {a.tag}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                      a.active ? "bg-emerald-900/60 text-emerald-300" : "bg-gray-800 text-gray-400"
                    }`}
                  >
                    {a.active ? "Live" : "Paused"}
                  </span>
                  <span className="text-[10px] font-mono text-gray-500">{a.createdAt}</span>
                </div>
                <h4 className="text-sm font-bold text-white">{a.title}</h4>
                <p className="text-xs text-gray-400">{a.message}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleAnnouncement(a.id)}
                  className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-mono text-gray-300 flex items-center gap-1.5 cursor-pointer"
                >
                  {a.active ? <EyeOff size={13} /> : <Eye size={13} />}
                  {a.active ? "Pause" : "Show"}
                </button>
                <button
                  type="button"
                  onClick={() => askDelete(a.id, a.title)}
                  className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ── 2. ACHIEVEMENTS MODULE ───────────────────────────────────────────────── */
export function AchievementsModule({
  onNotify,
  onConfirm,
}: {
  onNotify: NotifyFn;
  onConfirm: ConfirmFn;
}) {
  const { achievements, addAchievement, deleteAchievement } = useAdmin();
  const [title, setTitle] = useState("");
  const [scope, setScope] = useState<"Member" | "Club">("Member");
  const [category, setCategory] = useState("Hackathon");
  const [tier, setTier] = useState("National");
  const [outcome, setOutcome] = useState("");
  const [teamName, setTeamName] = useState("");
  const [wing, setWing] = useState("");
  const [members, setMembers] = useState("");
  const [date, setDate] = useState("March 2025");
  const [year, setYear] = useState("2025");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [proofUrl, setProofUrl] = useState("");
  const [proofLabel, setProofLabel] = useState("");

  const fillSample = () => {
    setScope("Member");
    setTitle("Smart India Hackathon Grand Finalist");
    setOutcome("Top 5 Finalist · Hardware Track");
    setCategory("Hackathon");
    setTier("National");
    setDate("April 2025");
    setYear("2025");
    setTeamName("Squad Pulse");
    setWing("Robotics & IoT");
    setMembers("Aarav K., Meera S., Rohan V.");
    setDescription("Engineered an edge-AI flood early-warning sensor node with LoRaWAN telemetry.");
    setImage("https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80");
    setProofUrl("https://github.com");
    setProofLabel("View Repository");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: title.trim(),
      scope,
      category,
      tier,
      outcome: outcome.trim() || "Awarded",
      date: date.trim(),
      year: year.trim(),
      description: description.trim(),
      featured: false,
      images: [
        image ||
          "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1740&auto=format&fit=crop",
      ],
      teamName: teamName.trim() || "ISTE MBU",
      wing: wing.trim() || undefined,
      teamMembers: members
        .split(",")
        .map((m) => m.trim())
        .filter(Boolean),
      proofUrl: proofUrl.trim() || undefined,
      proofLabel: proofLabel.trim() || undefined,
    };

    onConfirm({
      mode: "add",
      title: "Confirm Achievement",
      question: `Are you sure you want to add this ${scope.toLowerCase()} achievement?`,
      itemName: payload.title,
      payload,
      onConfirm: () => {
        addAchievement(payload);
        onNotify(payload.title, `${scope} achievement published to /achievements.`, "/achievements");
        setTitle("");
        setOutcome("");
        setTeamName("");
        setWing("");
        setMembers("");
        setDescription("");
        setImage("");
        setProofUrl("");
        setProofLabel("");
      },
    });
  };

  const askDelete = (id: number | string, itemTitle: string) => {
    onConfirm({
      mode: "delete",
      title: "Delete Achievement",
      question: "Are you sure you want to delete this one?",
      itemName: itemTitle,
      onConfirm: () => deleteAchievement(id),
    });
  };

  return (
    <div className="space-y-8">
      <div className="pb-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-display font-black uppercase text-white flex items-center gap-2">
            <Trophy size={22} className="text-[var(--primary)]" /> Club &amp; Member Achievements
          </h2>
          <p className="text-xs text-[var(--muted)] mt-1">
            Publish verified chapter honors or student competition wins to /achievements.
          </p>
        </div>
        <SampleButton onClick={fillSample} />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          {(["Member", "Club"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScope(s)}
              className={`py-2.5 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                scope === s
                  ? "bg-[var(--primary)] text-black border-[var(--primary)]"
                  : "bg-black/40 text-gray-400 border-white/10 hover:text-white"
              }`}
            >
              {s} Achievement
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            required
            type="text"
            placeholder="Achievement Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          />
          <input
            required
            type="text"
            placeholder="Outcome / Rank (e.g. 1st Place · 300 Teams) *"
            value={outcome}
            onChange={(e) => setOutcome(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[var(--primary)]"
          >
            {["Hackathon", "Research", "Project", "Competition", "Award", "Certification", "Leadership", "Workshop"].map(
              (c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              )
            )}
          </select>
          <select
            value={tier}
            onChange={(e) => setTier(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[var(--primary)]"
          >
            {["International", "National", "State", "University"].map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Month Year (e.g. March 2025)"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[var(--primary)]"
          />
          <input
            type="text"
            placeholder="Year (e.g. 2025)"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[var(--primary)]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            required
            type="text"
            placeholder="Team / Chapter Name *"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          />
          <input
            type="text"
            placeholder="Wing (e.g. AI & Data, Robotics)"
            value={wing}
            onChange={(e) => setWing(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          />
          <input
            type="text"
            placeholder="Members (comma separated)"
            value={members}
            onChange={(e) => setMembers(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          />
        </div>

        <textarea
          required
          rows={3}
          placeholder="Summary & impact..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)] resize-none"
        />

        <ImageField label="Achievement Cover Image" value={image} onChange={setImage} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="url"
            placeholder="Proof URL (GitHub, Paper, Certificate)"
            value={proofUrl}
            onChange={(e) => setProofUrl(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-xs font-mono text-white focus:outline-none focus:border-[var(--primary)]"
          />
          <input
            type="text"
            placeholder="Proof Button Label (e.g. View Repo)"
            value={proofLabel}
            onChange={(e) => setProofLabel(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-xs text-white focus:outline-none focus:border-[var(--primary)]"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[var(--primary)] text-black font-bold font-mono text-xs uppercase tracking-wider py-3.5 rounded-xl hover:shadow-[var(--glow)] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Save size={16} /> Publish Achievement to /achievements
        </button>
      </form>

      <div className="pt-6 border-t border-white/10 space-y-3">
        <h3 className="text-sm font-mono uppercase tracking-wider text-gray-300">
          Custom Achievements ({achievements.length})
        </h3>
        {achievements.length === 0 ? (
          <div className="p-6 rounded-2xl border border-dashed border-white/10 text-center text-xs font-mono text-gray-500">
            No custom achievements added yet.
          </div>
        ) : (
          achievements.map((ach) => (
            <div
              key={ach.id}
              className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={ach.images?.[0]}
                  alt={ach.title}
                  className="w-14 h-14 rounded-xl object-cover border border-white/10 shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[var(--primary)]/20 text-[var(--primary)]">
                      {ach.scope}
                    </span>
                    <span className="text-[10px] font-mono text-gray-400">{ach.tier}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white truncate">{ach.title}</h4>
                  <p className="text-xs text-gray-400 truncate">
                    {ach.teamName} &bull; {ach.outcome}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => askDelete(ach.id, ach.title)}
                className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer shrink-0"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ── 3. GALLERY / PHOTO BOOTH MODULE ──────────────────────────────────────── */
const HERO_SLOTS = [
  { id: "top-left", label: "Top Left Hero Card", defaultSrc: "/gallery-hero/cluster-top-left-v2.png" },
  { id: "bottom-left", label: "Bottom Left Hero Card", defaultSrc: "/gallery-hero/cluster-bottom-left-v2.png" },
  { id: "top-right", label: "Top Right Hero Card", defaultSrc: "/gallery-hero/cluster-top-right-v2.png" },
  { id: "bottom-right", label: "Bottom Right Hero Card", defaultSrc: "/gallery-hero/cluster-bottom-right-v2.png" },
];

export function GalleryModule({
  onNotify,
  onConfirm,
}: {
  onNotify: NotifyFn;
  onConfirm: ConfirmFn;
}) {
  const {
    eventGallery,
    addEventPhoto,
    deleteEventPhoto,
    hiddenGalleryIds,
    hideGalleryPhoto,
    restoreGalleryPhoto,
    galleryHeroOverrides,
    updateGalleryHeroSlot,
    resetGalleryHeroSlot,
    uploadImage,
  } = useAdmin();
  const [src, setSrc] = useState("");
  const [caption, setCaption] = useState("");
  const [eventTitle, setEventTitle] = useState("");
  const [category, setCategory] = useState<"tech" | "culture" | "bts">("tech");
  const [date, setDate] = useState("2025");

  const seedPhotos = GALLERY_EVENTS.flatMap((event) =>
    event.photos.map((photo, idx) => ({
      uniqueKey: `${event.id}-${idx}`,
      src: photo.src,
      caption: photo.caption,
      eventTitle: event.title,
      category: event.category,
    }))
  );

  const fillSample = () => {
    setSrc("https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80");
    setCaption("Final demo pitch on the main auditorium stage");
    setEventTitle("HackNova 2025");
    setCategory("tech");
    setDate("Mar 2025");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!src) {
      alert("Please upload an image or paste an image URL.");
      return;
    }
    const payload = {
      src,
      caption: caption.trim(),
      eventTitle: eventTitle.trim() || "ISTE Campus Moments",
      category,
      date: date.trim() || "2025",
    };

    onConfirm({
      mode: "add",
      title: "Confirm Photo Upload",
      question: "Are you sure you want to pin this photo to the gallery?",
      itemName: payload.caption,
      payload,
      onConfirm: () => {
        addEventPhoto(payload);
        onNotify(payload.caption, "Photo pinned to the live /gallery Polaroid Wall.", "/gallery");
        setSrc("");
        setCaption("");
        setEventTitle("");
      },
    });
  };

  const askDelete = (id: number | string, itemCaption: string) => {
    onConfirm({
      mode: "delete",
      title: "Delete Photo",
      question: "Are you sure you want to delete this one?",
      itemName: itemCaption,
      onConfirm: () => deleteEventPhoto(id),
    });
  };

  return (
    <div className="space-y-8">
      <div className="pb-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-display font-black uppercase text-white flex items-center gap-2">
            <ImageIcon size={22} className="text-[var(--primary)]" /> Photo Booth &amp; Gallery
          </h2>
          <p className="text-xs text-[var(--muted)] mt-1">
            Pin new event photos directly to the /gallery Polaroid Wall.
          </p>
        </div>
        <SampleButton onClick={fillSample} />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <ImageField label="Upload Photo *" value={src} onChange={setSrc} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            required
            type="text"
            placeholder="Photo Caption *"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          />
          <input
            type="text"
            placeholder="Event / Album Title (e.g. HackNova 2025)"
            value={eventTitle}
            onChange={(e) => setEventTitle(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as "tech" | "culture" | "bts")}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          >
            <option value="tech">Tech &amp; Hackathons</option>
            <option value="culture">Culture &amp; Fests</option>
            <option value="bts">Behind the Scenes</option>
          </select>
          <input
            type="text"
            placeholder="Date (e.g. Mar 2025)"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[var(--primary)] text-black font-bold font-mono text-xs uppercase tracking-wider py-3.5 rounded-xl hover:shadow-[var(--glow)] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Save size={16} /> Pin Photo to /gallery
        </button>
      </form>

      <div className="pt-6 border-t border-white/10 space-y-3">
        <h3 className="text-sm font-mono uppercase tracking-wider text-gray-300">
          Uploaded Gallery Photos ({eventGallery.length})
        </h3>
        {eventGallery.length === 0 ? (
          <div className="p-6 rounded-2xl border border-dashed border-white/10 text-center text-xs font-mono text-gray-500">
            No custom photos pinned yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {eventGallery.map((p) => (
              <div
                key={p.id}
                className="p-3 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={p.src}
                    alt={p.caption}
                    className="w-14 h-14 rounded-xl object-cover border border-white/10 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">{p.caption}</p>
                    <p className="text-[11px] font-mono text-gray-400 truncate">
                      {p.eventTitle} &bull; {p.category}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => askDelete(p.id, p.caption)}
                  className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer shrink-0"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Hero Corner Showcase Slots (4 Individual Slots) */}
      <div className="pt-6 border-t border-white/10 space-y-3">
        <div>
          <h3 className="text-sm font-mono uppercase tracking-wider text-gray-300">
            Gallery Hero Corner Photos (4 Slots)
          </h3>
          <p className="text-[11px] text-gray-500 mt-0.5">
            Replace any of the 4 hero corner showcase pictures individually.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {HERO_SLOTS.map((slot) => {
            const override = galleryHeroOverrides[slot.id];
            const activeSrc = override?.src || slot.defaultSrc;
            return (
              <div
                key={slot.id}
                className="p-3.5 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={activeSrc}
                    alt={slot.label}
                    className="w-14 h-14 rounded-xl object-cover border border-white/10 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">{slot.label}</p>
                    <p className="text-[11px] font-mono text-gray-400">
                      {override ? "Custom photo active" : "Default photo"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <label className="px-2.5 py-1.5 rounded-lg bg-[var(--primary)]/15 hover:bg-[var(--primary)]/25 text-[var(--primary)] text-[11px] font-mono cursor-pointer">
                    Replace
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        void (async () => {
                          try {
                            const url = await uploadImage(file, "gallery-hero");
                            onConfirm({
                              mode: "add",
                              title: "Replace Hero Photo",
                              question: `Are you sure you want to replace "${slot.label}"?`,
                              itemName: slot.label,
                              payload: { slot: slot.label, image: url },
                              onConfirm: () => {
                                updateGalleryHeroSlot(slot.id, { src: url });
                                onNotify(slot.label, "Hero gallery photo updated.", "/gallery");
                              },
                            });
                          } catch (err: any) {
                            alert(err?.message || "Hero photo upload failed.");
                          }
                        })();
                      }}
                    />
                  </label>
                  {override && (
                    <button
                      type="button"
                      onClick={() =>
                        onConfirm({
                          mode: "delete",
                          title: "Reset Hero Photo",
                          question: "Are you sure you want to delete this one?",
                          itemName: `${slot.label} (custom override)`,
                          onConfirm: () => resetGalleryHeroSlot(slot.id),
                        })
                      }
                      title="Reset to default"
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 cursor-pointer"
                    >
                      <RotateCcw size={13} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Existing Seed Gallery Photos (Individual Remove / Restore) */}
      <div className="pt-6 border-t border-white/10 space-y-3">
        <div>
          <h3 className="text-sm font-mono uppercase tracking-wider text-gray-300">
            Existing Polaroid Wall Photos ({seedPhotos.length - hiddenGalleryIds.length} active / {seedPhotos.length} total)
          </h3>
          <p className="text-[11px] text-gray-500 mt-0.5">
            Remove any existing stock/seed picture individually so only your chosen photos appear on /gallery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
          {seedPhotos.map((item) => {
            const isHidden = hiddenGalleryIds.includes(item.uniqueKey);
            return (
              <div
                key={item.uniqueKey}
                className={`p-3 rounded-2xl border flex items-center justify-between gap-3 transition-opacity ${
                  isHidden
                    ? "bg-black/20 border-white/5 opacity-55"
                    : "bg-black/40 border-white/10"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.src}
                    alt={item.caption}
                    className={`w-12 h-12 rounded-xl object-cover border border-white/10 shrink-0 ${
                      isHidden ? "grayscale" : ""
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">{item.caption}</p>
                    <p className="text-[11px] font-mono text-gray-400 truncate">
                      {item.eventTitle} &bull; {isHidden ? "Removed" : "Visible"}
                    </p>
                  </div>
                </div>

                {isHidden ? (
                  <button
                    type="button"
                    onClick={() => restoreGalleryPhoto(item.uniqueKey)}
                    className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-mono text-white cursor-pointer shrink-0"
                  >
                    Restore
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onConfirm({
                        mode: "delete",
                        title: "Remove Gallery Photo",
                        question: "Are you sure you want to delete this one?",
                        itemName: `${item.caption} (${item.eventTitle})`,
                        onConfirm: () => hideGalleryPhoto(item.uniqueKey),
                      })
                    }
                    className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer shrink-0"
                    title="Remove this photo from /gallery"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── 4. TEAM LEADS & MEMBERS MODULE ───────────────────────────────────────── */
export function TeamsModule({
  onNotify,
  onConfirm,
}: {
  onNotify: NotifyFn;
  onConfirm: ConfirmFn;
}) {
  const { teams, addTeamMember, deleteTeamMember } = useAdmin();
  const [teamSlug, setTeamSlug] = useState("core");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [image, setImage] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [github, setGithub] = useState("");

  const fillSample = () => {
    setTeamSlug("tech");
    setName("Siddharth Nair");
    setRole("AI & Systems Lead");
    setImage("https://picsum.photos/seed/siddharth/400/400?grayscale");
    setLinkedin("https://linkedin.com");
    setGithub("https://github.com");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      team: teamSlug,
      name: name.trim(),
      role: role.trim(),
      image: image || "https://picsum.photos/seed/iste/400/400?grayscale",
      social: {
        ...(linkedin.trim() ? { ln: linkedin.trim() } : {}),
        ...(github.trim() ? { gh: github.trim() } : {}),
      },
    };

    onConfirm({
      mode: "add",
      title: "Confirm Team Member",
      question: `Are you sure you want to add this member to ${teamSlug.toUpperCase()}?`,
      itemName: `${payload.name} (${payload.role})`,
      payload,
      onConfirm: () => {
        addTeamMember(teamSlug, payload);
        onNotify(payload.name, `Added to ${teamSlug} team on /teams/${teamSlug}.`, `/teams/${teamSlug}`);
        setName("");
        setRole("");
        setImage("");
        setLinkedin("");
        setGithub("");
      },
    });
  };

  const askDelete = (memberId: number | string, memberName: string) => {
    onConfirm({
      mode: "delete",
      title: "Remove Team Member",
      question: "Are you sure you want to delete this one?",
      itemName: memberName,
      onConfirm: () => deleteTeamMember(teamSlug, memberId),
    });
  };

  const currentMembers = Array.isArray(teams[teamSlug]) ? teams[teamSlug] : [];

  return (
    <div className="space-y-8">
      <div className="pb-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-display font-black uppercase text-white flex items-center gap-2">
            <Users size={22} className="text-[var(--primary)]" /> Team Leads &amp; Members
          </h2>
          <p className="text-xs text-[var(--muted)] mt-1">
            Add new team leads or members to any wing without editing code.
          </p>
        </div>
        <SampleButton onClick={fillSample} />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select
            value={teamSlug}
            onChange={(e) => setTeamSlug(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          >
            <option value="core">Core Committee</option>
            <option value="tech">Technical Team</option>
            <option value="design">Design &amp; Media</option>
            <option value="pr">Public Relations</option>
          </select>
          <input
            required
            type="text"
            placeholder="Full Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          />
          <input
            required
            type="text"
            placeholder="Role (e.g. Technical Lead) *"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          />
        </div>

        <ImageField label="Profile Photo" value={image} onChange={setImage} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="url"
            placeholder="LinkedIn URL (optional)"
            value={linkedin}
            onChange={(e) => setLinkedin(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-xs font-mono text-white focus:outline-none focus:border-[var(--primary)]"
          />
          <input
            type="url"
            placeholder="GitHub URL (optional)"
            value={github}
            onChange={(e) => setGithub(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-xs font-mono text-white focus:outline-none focus:border-[var(--primary)]"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[var(--primary)] text-black font-bold font-mono text-xs uppercase tracking-wider py-3.5 rounded-xl hover:shadow-[var(--glow)] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Save size={16} /> Add Member to /teams/{teamSlug}
        </button>
      </form>

      <div className="pt-6 border-t border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-mono uppercase tracking-wider text-gray-300">
            Custom Members in {teamSlug.toUpperCase()} ({currentMembers.length})
          </h3>
          <Link
            href={`/teams/${teamSlug}`}
            className="text-xs font-mono text-[var(--primary)] flex items-center gap-1 hover:underline"
          >
            View /teams/{teamSlug} <ExternalLink size={12} />
          </Link>
        </div>

        {currentMembers.length === 0 ? (
          <div className="p-6 rounded-2xl border border-dashed border-white/10 text-center text-xs font-mono text-gray-500">
            No custom members added to this team yet.
          </div>
        ) : (
          currentMembers.map((m: any) => (
            <div
              key={m.id}
              className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <img
                  src={m.image}
                  alt={m.name}
                  className="w-12 h-12 rounded-full object-cover border border-white/10"
                />
                <div>
                  <h4 className="text-sm font-bold text-white">{m.name}</h4>
                  <p className="text-xs font-mono text-[var(--primary)]">{m.role}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => askDelete(m.id, m.name)}
                className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ── 5. STUDY RESOURCES MODULE ────────────────────────────────────────────── */
export function ResourcesModule({
  onNotify,
  onConfirm,
}: {
  onNotify: NotifyFn;
  onConfirm: ConfirmFn;
}) {
  const { resources, addResource, deleteResource } = useAdmin();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"code" | "document" | "book">("document");
  const [tag, setTag] = useState("");
  const [link, setLink] = useState("");

  const fillSample = () => {
    setTitle("Next.js & TypeScript Workshop Starter");
    setType("code");
    setDescription("Complete starter template, slides, and deployment checklist from our web bootcamp.");
    setTag("Workshop");
    setLink("https://github.com");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: title.trim(),
      description: description.trim(),
      type,
      tag: tag.trim() || "Resource",
      link: link.trim() || "#",
    };

    onConfirm({
      mode: "add",
      title: "Confirm Resource",
      question: "Are you sure you want to add this study resource?",
      itemName: payload.title,
      payload,
      onConfirm: () => {
        addResource(payload);
        onNotify(payload.title, "Resource published to /resources.", "/resources");
        setTitle("");
        setDescription("");
        setTag("");
        setLink("");
      },
    });
  };

  const askDelete = (id: number | string, itemTitle: string) => {
    onConfirm({
      mode: "delete",
      title: "Delete Resource",
      question: "Are you sure you want to delete this one?",
      itemName: itemTitle,
      onConfirm: () => deleteResource(id),
    });
  };

  return (
    <div className="space-y-8">
      <div className="pb-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-display font-black uppercase text-white flex items-center gap-2">
            <BookOpen size={22} className="text-[var(--primary)]" /> Study Resources
          </h2>
          <p className="text-xs text-[var(--muted)] mt-1">
            Publish slides, code repos, cheatsheets, and question papers to /resources.
          </p>
        </div>
        <SampleButton onClick={fillSample} />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            required
            type="text"
            placeholder="Resource Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="md:col-span-2 bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value as "code" | "document" | "book")}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          >
            <option value="document">Document / Slides</option>
            <option value="code">Code / GitHub Repo</option>
            <option value="book">Roadmap / Guide</option>
          </select>
        </div>

        <textarea
          required
          rows={2}
          placeholder="Brief description of the resource..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)] resize-none"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Tag (e.g. Workshop, ML, Cheatsheet)"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
          />
          <input
            required
            type="url"
            placeholder="Resource URL (Drive, GitHub, PDF) *"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-xl p-3.5 text-xs font-mono text-white focus:outline-none focus:border-[var(--primary)]"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[var(--primary)] text-black font-bold font-mono text-xs uppercase tracking-wider py-3.5 rounded-xl hover:shadow-[var(--glow)] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Save size={16} /> Publish Resource to /resources
        </button>
      </form>

      <div className="pt-6 border-t border-white/10 space-y-3">
        <h3 className="text-sm font-mono uppercase tracking-wider text-gray-300">
          Custom Resources ({resources.length})
        </h3>
        {resources.length === 0 ? (
          <div className="p-6 rounded-2xl border border-dashed border-white/10 text-center text-xs font-mono text-gray-500">
            No custom resources added yet.
          </div>
        ) : (
          resources.map((r: any) => (
            <div
              key={r.id}
              className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[var(--primary)]/20 text-[var(--primary)]">
                    {r.tag}
                  </span>
                  <span className="text-[10px] font-mono text-gray-400 uppercase">{r.type}</span>
                </div>
                <h4 className="text-sm font-bold text-white">{r.title}</h4>
                <p className="text-xs text-gray-400">{r.description}</p>
              </div>
              <button
                type="button"
                onClick={() => askDelete(r.id, r.title)}
                className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer shrink-0"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ── 6. SUPPORT TICKETS MODULE ────────────────────────────────────────────── */
export function TicketsModule({ onConfirm }: { onConfirm: ConfirmFn }) {
  const { supportTickets, deleteSupportTicket } = useAdmin();

  const askDelete = (id: number | string, label: string) => {
    onConfirm({
      mode: "delete",
      title: "Resolve & Delete Ticket",
      question: "Are you sure you want to delete this one?",
      itemName: label,
      onConfirm: () => deleteSupportTicket(id),
    });
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/10">
        <h2 className="text-2xl font-display font-black uppercase text-white flex items-center gap-2">
          <LifeBuoy size={22} className="text-[var(--primary)]" /> Support Tickets
        </h2>
        <p className="text-xs text-[var(--muted)] mt-1">
          Review technical support requests submitted from /technical-support.
        </p>
      </div>

      {supportTickets.length === 0 ? (
        <div className="p-10 rounded-2xl border border-dashed border-white/10 text-center text-xs font-mono text-gray-500">
          No open support tickets.
        </div>
      ) : (
        <div className="space-y-3">
          {supportTickets.map((t: any) => (
            <div
              key={t.id}
              className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-start justify-between gap-4"
            >
              <div>
                <h4 className="text-sm font-bold text-white">{t.subject || t.name || "Support Request"}</h4>
                <p className="text-xs text-gray-400 mt-1">{t.message || t.issue || JSON.stringify(t)}</p>
                {t.email && <p className="text-[11px] font-mono text-[var(--primary)] mt-1">{t.email}</p>}
              </div>
              <button
                type="button"
                onClick={() => askDelete(t.id, t.subject || t.name || "Support Ticket")}
                title="Resolve / Delete"
                className="px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 text-xs font-mono cursor-pointer shrink-0"
              >
                Resolve
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
