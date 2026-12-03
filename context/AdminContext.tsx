"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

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

type AdminContextType = {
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
  // Teams
  teams: Record<string, any[]>;
  updateTeam: (teamName: string, data: any) => void;
  addTeamMember: (teamSlug: string, member: any) => void;
  deleteTeamMember: (teamSlug: string, memberId: number | string) => void;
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
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [achievements, setAchievements] = useState<any[]>([]);
  const [teams, setTeams] = useState<Record<string, any[]>>({});
  const [eventGallery, setEventGallery] = useState<any[]>([]);
  const [hiddenGalleryIds, setHiddenGalleryIds] = useState<string[]>([]);
  const [galleryHeroOverrides, setGalleryHeroOverrides] = useState<
    Record<string, { src: string; title?: string; caption?: string }>
  >({});
  const [celebrationGallery, setCelebrationGallery] = useState<any[]>([]);
  const [supportTickets, setSupportTickets] = useState<any[]>([]);
  const [resources, setResources] = useState<any[]>([]);

  useEffect(() => {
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
    }).catch(() => {
      // Network error handled gracefully
    });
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
    await fetch("/api/admin/auth", { method: "DELETE" }).catch(() => {});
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

  // Support Tickets (public submission)
  const addSupportTicket = (ticket: any) => {
    const updated = [{ ...ticket, id: Date.now() }, ...supportTickets];
    setSupportTickets(updated);
    fetch("/api/admin/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticket }),
    }).catch(() => {});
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
