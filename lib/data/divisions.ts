import {
  Palette,
  FilePenLine,
  Camera,
  Briefcase,
  CalendarDays,
  Share2,
  Code2,
  type LucideIcon,
} from "lucide-react";

/**
 * The seven ISTE divisions shown as "chapters" on /teams.
 * `id` matches the keys in `divisionMembers` (lib/data/team-people.ts).
 * `color` is the single accent used everywhere for that division.
 */
export type Division = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  color: string;
  skills: string[];
};

export const divisions: Division[] = [
  {
    id: "t1",
    name: "Poster Team",
    tagline: "We make ISTE look good.",
    description:
      "Posters, banners, event branding and promotional graphics that give every ISTE event its identity.",
    icon: Palette,
    color: "#a78bfa",
    skills: ["Graphic Design", "Typography", "Branding", "Figma"],
  },
  {
    id: "t2",
    name: "Drafting Team",
    tagline: "Every proposal, report and letter starts here.",
    description:
      "Official documents, proposals, event plans and formal communication that keep the chapter running smoothly.",
    icon: FilePenLine,
    color: "#34d399",
    skills: ["Technical Writing", "Proposals", "Reports", "Notion"],
  },
  {
    id: "t3",
    name: "Documentation Team",
    tagline: "If it happened, we captured it.",
    description:
      "Photos, aftermovies and archives of every event, so the chapter's history is never lost.",
    icon: Camera,
    color: "#fb923c",
    skills: ["Photography", "Videography", "Editing", "Archiving"],
  },
  {
    id: "t4",
    name: "Management Team",
    tagline: "We make the events actually happen.",
    description:
      "Event execution, volunteers, logistics and on-the-day problem solving for every program we run.",
    icon: Briefcase,
    color: "#60a5fa",
    skills: ["Leadership", "Logistics", "Event Ops", "Crowd Management"],
  },
  {
    id: "t5",
    name: "Scheduling Team",
    tagline: "Right event, right time, zero clashes.",
    description:
      "Timelines, calendars and meeting plans that keep every team and every deadline in sync.",
    icon: CalendarDays,
    color: "#facc15",
    skills: ["Planning", "Coordination", "Time Management", "Calendars"],
  },
  {
    id: "t6",
    name: "Social Media Team",
    tagline: "Our voice on every feed.",
    description:
      "Instagram, LinkedIn and YouTube content, captions and community engagement for ISTE online.",
    icon: Share2,
    color: "#f472b6",
    skills: ["Content Strategy", "Copywriting", "Reels", "Analytics"],
  },
  {
    id: "t7",
    name: "Web Development Team",
    tagline: "We build the site you're on.",
    description:
      "The ISTE website and digital platforms, built for speed, accessibility and a great experience.",
    icon: Code2,
    color: "#22d3ee",
    skills: ["React", "Next.js", "Tailwind CSS", "UI/UX"],
  },
];
