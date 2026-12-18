"use client";

import React, { createContext, useContext, useState, useEffect, useMemo } from "react";

export type AnnouncementItem = {
  id: number | string;
  title: string;
  message: string;
  tag: "Notice" | "Urgent" | "Registration" | "Result";
  ctaLabel?: string;
  ctaLink?: string;
  active: boolean;
  createdAt: string;
};

export type MemberTeamType = "core" | "coordinator";

export type IsteMember = {
  id: number;
  name: string;
  rollNo: string;
  department: string;
  year: string;
  mobile: string;
  email: string;
  photo: string;
  linkedin: string;
  github: string;
  batch: string;
  role?: string;
  teamType?: MemberTeamType;
  branch?: string;
};

export type TestimonialItem = {
  id: number;
  name: string;
  description: string;
  year: string;
  branch: string;
  initials: string;
  gradient: string;
};

export type ContactMessage = {
  id: number;
  name: string;
  email: string;
  message: string;
  createdAt: number;
  read: boolean;
};

export type IsteProfile = {
  chapterName: string;
  tagline: string;
  email: string;
  whatsappCommunityLink: string;
  instagram: string;
  linkedin: string;
};

const DEFAULT_PROFILE: IsteProfile = {
  chapterName: "ISTE Student Chapter — MBU",
  tagline: "Learn · Connect · Grow",
  email: "iste@mbu.asia",
  whatsappCommunityLink: "https://chat.whatsapp.com/KZNAUM1o7Qw0skVB5LA88T",
  instagram: "https://www.instagram.com/istechamps_mbu/?hl=en",
  linkedin: "https://www.linkedin.com/company/iste-svec-mbu/",
};

const BRANCHES = ["CSE", "ECE", "IT", "AI & ML", "EEE", "MECH", "CIVIL"];
const DEFAULT_BATCHES = ["2025", "2024"];
const BASELINE_BATCHES = ["2025", "2024", "2023"];

export function orderBatchYears(batches: string[]) {
  const unique = [...new Set(batches.map((b) => b.trim()).filter(Boolean))];
  const baselineSet = new Set(BASELINE_BATCHES);
  const newer = unique
    .filter((b) => !baselineSet.has(b) && b.localeCompare("2025") > 0)
    .sort((a, b) => b.localeCompare(a));
  const older = unique
    .filter((b) => !baselineSet.has(b) && b.localeCompare("2023") < 0)
    .sort((a, b) => b.localeCompare(a));
  const mid = unique
    .filter((b) => !baselineSet.has(b) && !newer.includes(b) && !older.includes(b))
    .sort((a, b) => b.localeCompare(a));
  return [...newer, ...mid, ...BASELINE_BATCHES, ...older];
}

export function isCoreTeamRole(role?: string) {
  if (!role) return false;
  if (/faculty\s*coordinat/i.test(role)) return true;
  if (/coordinat/i.test(role)) return false;
  return /faculty|chair|secretary|treasurer|president|webmaster|core|executive|joint|head|hospitality|logistics|public\s*relations|alumni|innovation|research|workshop|hackathon|membership|operations|sponsorship|media|content|outreach|documentation|technical|design|events/i.test(
    role
  );
}

export function isCoordinatorRole(role?: string) {
  if (!role) return false;
  if (/faculty\s*coordinat/i.test(role)) return false;
  return /coordinat/i.test(role);
}

export function isCoreMember(m: Pick<IsteMember, "teamType" | "role">) {
  if (m.teamType === "core") return true;
  if (m.teamType === "coordinator") return false;
  return isCoreTeamRole(m.role);
}

export function isCoordinatorMember(m: Pick<IsteMember, "teamType" | "role">) {
  if (m.teamType === "coordinator") return true;
  if (m.teamType === "core") return false;
  return isCoordinatorRole(m.role);
}

const CORE_ROLE_POOL = [
  "Chairperson",
  "Vice Chairperson",
  "Secretary",
  "Webmaster",
  "Treasurer",
  "Joint Secretary",
  "Technical Head",
  "Design Head",
  "Events Head",
  "Media Head",
] as const;

const COORDINATOR_ROLE_POOL = [
  "Technical Coordinator",
  "Events Coordinator",
  "Design Coordinator",
  "Social Media Coordinator",
  "Outreach Coordinator",
  "Web Coordinator",
] as const;

const SAMPLE_NAMES = [
  "Sai Karthik",
  "Nandini Reddy",
  "Adithya Varma",
  "Sahithi Reddy",
  "Varun Teja",
  "Ananya Iyer",
  "Rohit Sharma",
  "Priya Nair",
  "Karan Mehta",
  "Sneha Patel",
];

const SAMPLE_PHOTOS = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400",
];

function buildMockMembers(): IsteMember[] {
  const list: IsteMember[] = [];
  let id = 1;
  for (const batch of DEFAULT_BATCHES) {
    for (let i = 0; i < 10; i++) {
      const name = SAMPLE_NAMES[i % SAMPLE_NAMES.length];
      const role = CORE_ROLE_POOL[i % CORE_ROLE_POOL.length];
      const dept = BRANCHES[i % BRANCHES.length];
      const displayName = batch === "2024" ? name : `${name} ${batch.slice(2)}`;
      list.push({
        id: id++,
        name: displayName,
        rollNo: `${batch}C${String(i + 1).padStart(2, "0")}`,
        department: dept,
        branch: dept,
        year: batch === "2025" ? "2nd Year" : "3rd Year",
        mobile: `98765${String(20000 + i).slice(-5)}`,
        email: `${displayName.toLowerCase().replace(/[^a-z0-9]+/g, ".")}@iste.mbu`,
        photo: SAMPLE_PHOTOS[i % SAMPLE_PHOTOS.length],
        linkedin: "https://linkedin.com",
        github: "https://github.com",
        batch,
        role,
        teamType: "core",
      });
    }
    for (let i = 0; i < 12; i++) {
      const name = SAMPLE_NAMES[(i + 3) % SAMPLE_NAMES.length];
      const role = COORDINATOR_ROLE_POOL[i % COORDINATOR_ROLE_POOL.length];
      const dept = BRANCHES[i % BRANCHES.length];
      const displayName = `${name.split(" ")[0]} Coord ${i + 1}`;
      list.push({
        id: id++,
        name: displayName,
        rollNo: `${batch}X${String(i + 1).padStart(2, "0")}`,
        department: dept,
        branch: dept,
        year: batch === "2025" ? "2nd Year" : "3rd Year",
        mobile: `98765${String(30000 + i).slice(-5)}`,
        email: `${displayName.toLowerCase().replace(/[^a-z0-9]+/g, ".")}@iste.mbu`,
        photo: SAMPLE_PHOTOS[(i + 1) % SAMPLE_PHOTOS.length],
        linkedin: "https://linkedin.com",
        github: "https://github.com",
        batch,
        role,
        teamType: "coordinator",
      });
    }
  }
  return list;
}

export const MOCK_MEMBERS = buildMockMembers();

const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: "Sai Karthik",
    description:
      "ISTE MBU gave me the hands-on confidence to lead hackathon squads and ship real production projects with peers.",
    year: "3rd Year",
    branch: "CSE",
    initials: "SK",
    gradient: "from-primary to-[#3b6ef0]",
  },
  {
    id: 2,
    name: "Nandini Reddy",
    description:
      "The workshops and mentorship culture helped me transition from basics to winning national-level competitions.",
    year: "4th Year",
    branch: "AI & ML",
    initials: "NR",
    gradient: "from-secondary to-[#6030e0]",
  },
  {
    id: 3,
    name: "Adithya Varma",
    description:
      "Collaborating across design, hardware, and web wings taught me how real engineering teams operate.",
    year: "2nd Year",
    branch: "ECE",
    initials: "AV",
    gradient: "from-[#20c060] to-[#10a040]",
  },
];

export function eventDateTime(ev: { date?: string; time?: string }) {
  if (!ev.date) return NaN;
  if (ev.date.includes("T")) return new Date(ev.date).getTime();
  const t = ev.time?.trim() || "00:00";
  return new Date(`${ev.date}T${t}`).getTime();
}

export function isEventPast(ev: { date?: string; time?: string; type?: string }) {
  const ts = eventDateTime(ev);
  if (Number.isNaN(ts)) return ev.type === "completed";
  return ts < Date.now();
}

export function resolveEventType(ev: {
  date?: string;
  time?: string;
  type?: string;
}): "upcoming" | "completed" {
  if (ev.type === "completed") return "completed";
  return isEventPast(ev) ? "completed" : "upcoming";
}

type AdminContextType = {
  isHydrated: boolean;
  isAuthenticated: boolean;
  authLoading: boolean;
  login: (pin: string) => Promise<boolean>;
  logout: () => Promise<void>;
  uploadImage: (file: File, folder?: string) => Promise<string>;
  // Announcements
  announcements: AnnouncementItem[];
  addAnnouncement: (item: Omit<AnnouncementItem, "id" | "createdAt">) => void;
  toggleAnnouncement: (id: number | string) => void;
  deleteAnnouncement: (id: number | string) => void;
  // Events
  events: any[];
  addEvent: (event: any) => void;
  deleteEvent: (id: number | string) => void;
  // Achievements (Club & Member)
  achievements: any[];
  addAchievement: (achievement: any) => void;
  deleteAchievement: (id: number | string) => void;
  // Teams & Directory Compatibility
  teams: Record<string, any[]>;
  updateTeam: (teamName: string, data: any) => void;
  addTeamMember: (teamSlug: string, member: any) => void;
  deleteTeamMember: (teamSlug: string, memberId: number | string) => void;
  members: IsteMember[];
  batches: string[];
  memberStats: { total: number; batch2025: number; batch2024: number; byBatch: Record<string, number> };
  // Gallery
  eventGallery: any[];
  addEventPhoto: (photo: any) => void;
  deleteEventPhoto: (id: number | string) => void;
  hiddenGalleryIds: string[];
  hideGalleryPhoto: (uniqueKey: string) => void;
  restoreGalleryPhoto: (uniqueKey: string) => void;
  galleryHeroOverrides: Record<string, { src: string; title?: string; caption?: string }>;
  updateGalleryHeroSlot: (slotId: string, data: { src: string; title?: string; caption?: string }) => void;
  resetGalleryHeroSlot: (slotId: string) => void;
  celebrationGallery: any[];
  addCelebrationPhoto: (photo: any) => void;
  // Profile, Testimonials & Contact Compatibility
  profile: IsteProfile;
  testimonials: TestimonialItem[];
  contactMessages: ContactMessage[];
  addContactMessage: (item: { name: string; email: string; message: string }) => void;
  // Support Tickets
  supportTickets: any[];
  addSupportTicket: (ticket: any) => void;
  deleteSupportTicket: (id: number | string) => void;
  // Resources
  resources: any[];
  addResource: (resource: any) => void;
  deleteResource: (id: number | string) => void;
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider = ({ children }: { children: React.ReactNode }) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [achievements, setAchievements] = useState<any[]>([]);
  const [teams, setTeams] = useState<Record<string, any[]>>({});
  const [members] = useState<IsteMember[]>(MOCK_MEMBERS);
  const [batches] = useState<string[]>(orderBatchYears(BASELINE_BATCHES));
  const [eventGallery, setEventGallery] = useState<any[]>([]);
  const [hiddenGalleryIds, setHiddenGalleryIds] = useState<string[]>([]);
  const [galleryHeroOverrides, setGalleryHeroOverrides] = useState<
    Record<string, { src: string; title?: string; caption?: string }>
  >({});
  const [celebrationGallery, setCelebrationGallery] = useState<any[]>([]);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [supportTickets, setSupportTickets] = useState<any[]>([]);
  const [resources, setResources] = useState<any[]>([]);

  const memberStats = useMemo(() => {
    const byBatch: Record<string, number> = {};
    for (const m of members) {
      byBatch[m.batch] = (byBatch[m.batch] || 0) + 1;
    }
    return {
      total: members.length,
      batch2025: byBatch["2025"] || 0,
      batch2024: byBatch["2024"] || 0,
      byBatch,
    };
  }, [members]);

  useEffect(() => {
    setIsHydrated(true);

    // 1. Check server session cookie
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((res) => setIsAuthenticated(Boolean(res?.authenticated)))
      .catch(() => setIsAuthenticated(false))
      .finally(() => setAuthLoading(false));

    // 2. Load data from Supabase API (with localStorage fallback)
    const loadLocal = (key: string, setter: any, defaultValue: any) => {
      try {
        const data = localStorage.getItem(key);
        if (data) setter(JSON.parse(data));
        else setter(defaultValue);
      } catch {
        setter(defaultValue);
      }
    };

    fetch("/api/admin/data", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        const map = res?.data;
        if (map && typeof map === "object") {
          setAnnouncements(Array.isArray(map.iste_announcements) ? map.iste_announcements : []);
          setEvents(Array.isArray(map.iste_events) ? map.iste_events : []);
          setAchievements(Array.isArray(map.iste_achievements) ? map.iste_achievements : []);
          setTeams(map.iste_teams && typeof map.iste_teams === "object" ? map.iste_teams : {});
          setEventGallery(Array.isArray(map.iste_event_gallery) ? map.iste_event_gallery : []);
          setHiddenGalleryIds(
            Array.isArray(map.iste_hidden_gallery_ids) ? map.iste_hidden_gallery_ids : []
          );
          setGalleryHeroOverrides(
            map.iste_gallery_hero_overrides && typeof map.iste_gallery_hero_overrides === "object"
              ? map.iste_gallery_hero_overrides
              : {}
          );
          setCelebrationGallery(
            Array.isArray(map.iste_celebration_gallery) ? map.iste_celebration_gallery : []
          );
          setSupportTickets(
            Array.isArray(map.iste_support_tickets) ? map.iste_support_tickets : []
          );
          setResources(Array.isArray(map.iste_resources) ? map.iste_resources : []);
          return;
        }
        throw new Error("Fallback to local");
      })
      .catch(() => {
        loadLocal("iste_announcements", setAnnouncements, []);
        loadLocal("iste_events", setEvents, []);
        loadLocal("iste_achievements", setAchievements, []);
        loadLocal("iste_teams", setTeams, {});
        loadLocal("iste_event_gallery", setEventGallery, []);
        loadLocal("iste_hidden_gallery_ids", setHiddenGalleryIds, []);
        loadLocal("iste_gallery_hero_overrides", setGalleryHeroOverrides, {});
        loadLocal("iste_celebration_gallery", setCelebrationGallery, []);
        loadLocal("iste_support_tickets", setSupportTickets, []);
        loadLocal("iste_resources", setResources, []);
      });
  }, []);

  const save = (key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch {
      // Ignore localStorage quota errors
    }

    fetch("/api/admin/data", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value: data }),
    }).catch(() => { });
  };

  const login = async (pin: string): Promise<boolean> => {
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      if (res.ok) {
        setIsAuthenticated(true);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const logout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" }).catch(() => { });
    setIsAuthenticated(false);
  };

  const uploadImage = async (file: File, folder = "uploads"): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (!res.ok || !data?.url) {
      throw new Error(data?.error || "Image upload failed");
    }
    return data.url as string;
  };

  // Announcements
  const addAnnouncement = (item: Omit<AnnouncementItem, "id" | "createdAt">) => {
    const next: AnnouncementItem = {
      ...item,
      id: Date.now(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const updated = [next, ...announcements];
    setAnnouncements(updated);
    save("iste_announcements", updated);
  };

  const toggleAnnouncement = (id: number | string) => {
    const updated = announcements.map((a) =>
      a.id === id ? { ...a, active: !a.active } : a
    );
    setAnnouncements(updated);
    save("iste_announcements", updated);
  };

  const deleteAnnouncement = (id: number | string) => {
    const updated = announcements.filter((a) => a.id !== id);
    setAnnouncements(updated);
    save("iste_announcements", updated);
  };

  // Events
  const addEvent = (event: any) => {
    const updated = [{ ...event, id: Date.now() }, ...events];
    setEvents(updated);
    save("iste_events", updated);
  };

  const deleteEvent = (id: number | string) => {
    const updated = events.filter((e) => e.id !== id);
    setEvents(updated);
    save("iste_events", updated);
  };

  // Achievements
  const addAchievement = (achievement: any) => {
    const slugBase = String(achievement.title || "achievement")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const id = `custom-${Date.now()}`;
    const updated = [
      { ...achievement, id, slug: `${slugBase}-${Date.now()}` },
      ...achievements,
    ];
    setAchievements(updated);
    save("iste_achievements", updated);
  };

  const deleteAchievement = (id: number | string) => {
    const updated = achievements.filter((a) => a.id !== id);
    setAchievements(updated);
    save("iste_achievements", updated);
  };

  // Teams
  const updateTeam = (teamName: string, data: any) => {
    const updated = {
      ...teams,
      [teamName]: Array.isArray(data) ? data : [...(teams[teamName] || []), data],
    };
    setTeams(updated);
    save("iste_teams", updated);
  };

  const addTeamMember = (teamSlug: string, member: any) => {
    const current = Array.isArray(teams[teamSlug]) ? teams[teamSlug] : [];
    const updated = {
      ...teams,
      [teamSlug]: [{ ...member, id: Date.now() }, ...current],
    };
    setTeams(updated);
    save("iste_teams", updated);
  };

  const deleteTeamMember = (teamSlug: string, memberId: number | string) => {
    const current = Array.isArray(teams[teamSlug]) ? teams[teamSlug] : [];
    const updated = {
      ...teams,
      [teamSlug]: current.filter((m) => m.id !== memberId),
    };
    setTeams(updated);
    save("iste_teams", updated);
  };

  // Gallery
  const addEventPhoto = (photo: any) => {
    const updated = [{ ...photo, id: Date.now() }, ...eventGallery];
    setEventGallery(updated);
    save("iste_event_gallery", updated);
  };

  const deleteEventPhoto = (id: number | string) => {
    const updated = eventGallery.filter((p) => p.id !== id);
    setEventGallery(updated);
    save("iste_event_gallery", updated);
  };

  const hideGalleryPhoto = (uniqueKey: string) => {
    if (hiddenGalleryIds.includes(uniqueKey)) return;
    const updated = [...hiddenGalleryIds, uniqueKey];
    setHiddenGalleryIds(updated);
    save("iste_hidden_gallery_ids", updated);
  };

  const restoreGalleryPhoto = (uniqueKey: string) => {
    const updated = hiddenGalleryIds.filter((k) => k !== uniqueKey);
    setHiddenGalleryIds(updated);
    save("iste_hidden_gallery_ids", updated);
  };

  const updateGalleryHeroSlot = (
    slotId: string,
    data: { src: string; title?: string; caption?: string }
  ) => {
    const updated = { ...galleryHeroOverrides, [slotId]: data };
    setGalleryHeroOverrides(updated);
    save("iste_gallery_hero_overrides", updated);
  };

  const resetGalleryHeroSlot = (slotId: string) => {
    const updated = { ...galleryHeroOverrides };
    delete updated[slotId];
    setGalleryHeroOverrides(updated);
    save("iste_gallery_hero_overrides", updated);
  };

  const addCelebrationPhoto = (photo: any) => {
    const updated = [{ ...photo, id: Date.now() }, ...celebrationGallery];
    setCelebrationGallery(updated);
    save("iste_celebration_gallery", updated);
  };

  // Contact Messages (routes to support tickets in Supabase too)
  const addContactMessage = (item: { name: string; email: string; message: string }) => {
    const msg: ContactMessage = {
      ...item,
      id: Date.now(),
      createdAt: Date.now(),
      read: false,
    };
    setContactMessages((prev) => [msg, ...prev]);
    addSupportTicket({
      name: item.name,
      email: item.email,
      subject: `[CONTACT] ${item.name}`,
      message: item.message,
    });
  };

  // Support Tickets (public submission)
  const addSupportTicket = (ticket: any) => {
    const updated = [{ ...ticket, id: Date.now() }, ...supportTickets];
    setSupportTickets(updated);
    fetch("/api/admin/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticket }),
    }).catch(() => { });
  };

  const deleteSupportTicket = (id: number | string) => {
    const updated = supportTickets.filter((t) => t.id !== id);
    setSupportTickets(updated);
    save("iste_support_tickets", updated);
  };

  // Resources
  const addResource = (resource: any) => {
    const updated = [{ ...resource, id: Date.now() }, ...resources];
    setResources(updated);
    save("iste_resources", updated);
  };

  const deleteResource = (id: number | string) => {
    const updated = resources.filter((r) => r.id !== id);
    setResources(updated);
    save("iste_resources", updated);
  };

  return (
    <AdminContext.Provider
      value={{
        isHydrated,
        isAuthenticated,
        authLoading,
        login,
        logout,
        uploadImage,
        announcements,
        addAnnouncement,
        toggleAnnouncement,
        deleteAnnouncement,
        events,
        addEvent,
        deleteEvent,
        achievements,
        addAchievement,
        deleteAchievement,
        teams,
        updateTeam,
        addTeamMember,
        deleteTeamMember,
        members,
        batches,
        memberStats,
        eventGallery,
        addEventPhoto,
        deleteEventPhoto,
        hiddenGalleryIds,
        hideGalleryPhoto,
        restoreGalleryPhoto,
        galleryHeroOverrides,
        updateGalleryHeroSlot,
        resetGalleryHeroSlot,
        celebrationGallery,
        addCelebrationPhoto,
        profile: DEFAULT_PROFILE,
        testimonials: DEFAULT_TESTIMONIALS,
        contactMessages,
        addContactMessage,
        supportTickets,
        addSupportTicket,
        deleteSupportTicket,
        resources,
        addResource,
        deleteResource,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
};
