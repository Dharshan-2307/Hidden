/**
 * Projects built by ISTE MBU members, shown in the "Member projects" section of /achievements.
 *
 * MOCK DATA: titles, descriptions and links are placeholders until real
 * projects arrive. Members are pulled from the /teams roster so names and
 * photos stay consistent across the site.
 */
import { divisionMembers, studentLeaders, type Person } from "@/lib/data/team-people";

export type ProjectDomain = "Web" | "AI / ML" | "IoT" | "Mobile" | "Robotics";
export type ProjectStatus = "Live" | "In development" | "Award winner";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  domain: ProjectDomain;
  status: ProjectStatus;
  year: number;
  image: string;
  stack: string[];
  members: Person[];
  repo?: string;
  demo?: string;
  highlight?: string; // one-line result, e.g. an award or a usage number
  featured?: boolean;
};

export const PROJECT_DOMAINS: ProjectDomain[] = ["Web", "AI / ML", "IoT", "Mobile", "Robotics"];

export const DOMAIN_COLOR: Record<ProjectDomain, string> = {
  Web: "#22d3ee",
  "AI / ML": "#a78bfa",
  IoT: "#34d399",
  Mobile: "#f472b6",
  Robotics: "#fb923c",
};

const u = (id: string) => `https://images.unsplash.com/${id}?w=1200&q=70&auto=format&fit=crop`;
const m = (team: string, ...idx: number[]) => idx.map((i) => divisionMembers[team][i]);

export const projects: Project[] = [
  {
    slug: "campus-pulse",
    title: "Campus Pulse",
    tagline: "Live energy dashboard for every block on campus",
    description:
      "Smart meters on six academic blocks stream readings to a dashboard that flags waste in real time. Facilities staff use the weekly report to schedule lights and AC, and the pilot cut evening usage in two blocks.",
    domain: "IoT",
    status: "Award winner",
    year: 2025,
    image: u("photo-1551288049-bebda4e38f71"),
    stack: ["ESP32", "MQTT", "Next.js", "Supabase", "Chart.js"],
    members: [studentLeaders[2], ...m("t7", 0, 3), ...m("t4", 2)],
    repo: "https://github.com/",
    demo: "https://example.com",
    highlight: "1st place, State-level Smart Campus Hackathon",
    featured: true,
  },
  {
    slug: "notesnest",
    title: "NotesNest",
    tagline: "Shared semester notes, sorted by subject and unit",
    description:
      "A notes library where seniors upload handwritten and typed notes, and juniors find them by regulation, subject and unit. Uploads are checked by subject volunteers before they go live.",
    domain: "Web",
    status: "Live",
    year: 2025,
    image: u("photo-1517077304055-6e89abbf09b0"),
    stack: ["React", "Node.js", "PostgreSQL", "Tailwind"],
    members: m("t7", 1, 4, 6),
    repo: "https://github.com/",
    demo: "https://example.com",
    highlight: "Used by 1,200+ students across 4 branches",
  },
  {
    slug: "leafscan",
    title: "LeafScan",
    tagline: "Spot crop disease from a single phone photo",
    description:
      "A lightweight image model trained on regional crop data identifies 14 common leaf diseases and suggests treatment in Telugu and English. It runs offline on low-end phones.",
    domain: "AI / ML",
    status: "Award winner",
    year: 2024,
    image: u("photo-1485827404703-89b55fcc595e"),
    stack: ["PyTorch", "TensorFlow Lite", "Flutter"],
    members: [...m("t3", 0, 2), ...m("t7", 2)],
    repo: "https://github.com/",
    highlight: "Best Paper, National Conference on Applied AI",
  },
  {
    slug: "eventdesk",
    title: "EventDesk",
    tagline: "Registrations, QR check-in and certificates in one place",
    description:
      "The chapter's own event tool. Organisers create an event, share a form, scan QR passes at the door and send certificates to everyone who attended, all from one dashboard.",
    domain: "Web",
    status: "Live",
    year: 2025,
    image: u("photo-1555066931-4365d14bab8c"),
    stack: ["Next.js", "Supabase", "Resend", "TypeScript"],
    members: [studentLeaders[0], ...m("t7", 5), ...m("t5", 0, 1)],
    repo: "https://github.com/",
    demo: "https://example.com",
    highlight: "Ran check-in for 9 chapter events this year",
  },
  {
    slug: "pathfinder-bot",
    title: "Pathfinder Bot",
    tagline: "Line-following delivery robot for the library",
    description:
      "A small robot that carries returned books from the front desk to the stacks along taped routes. It uses IR sensors for the line and an ultrasonic sensor to stop for people.",
    domain: "Robotics",
    status: "In development",
    year: 2025,
    image: u("photo-1581092160562-40aa08e78837"),
    stack: ["Arduino", "C++", "IR sensors", "3D printing"],
    members: [...m("t2", 0, 3), ...m("t4", 5)],
    repo: "https://github.com/",
  },
  {
    slug: "busbuddy",
    title: "BusBuddy",
    tagline: "Know exactly where your college bus is",
    description:
      "GPS units on college buses push location every ten seconds. Students see live positions and arrival estimates for their stop, and get a ping when the bus is two stops away.",
    domain: "Mobile",
    status: "In development",
    year: 2025,
    image: u("photo-1512941937669-90a1b58e7e9c"),
    stack: ["React Native", "Firebase", "Google Maps API"],
    members: [...m("t6", 0, 4), ...m("t7", 7)],
    repo: "https://github.com/",
  },
  {
    slug: "secure-lab",
    title: "SecureLab",
    tagline: "Capture-the-flag practice range for beginners",
    description:
      "A set of guided web security challenges, from SQL injection to broken auth, each running in its own container. Used as the practice round before the chapter's CTF night.",
    domain: "Web",
    status: "Live",
    year: 2024,
    image: u("photo-1550751827-4bd374c3f58b"),
    stack: ["Docker", "Flask", "Nginx"],
    members: [...m("t7", 8), ...m("t3", 4)],
    repo: "https://github.com/",
    demo: "https://example.com",
  },
  {
    slug: "greenhouse-iq",
    title: "Greenhouse IQ",
    tagline: "Automatic watering tuned by soil moisture",
    description:
      "Moisture, light and temperature sensors decide when the pumps run in the college greenhouse. A forecast model skips watering before rain.",
    domain: "IoT",
    status: "Live",
    year: 2024,
    image: u("photo-1558494949-ef010cbdcc31"),
    stack: ["Raspberry Pi", "Python", "InfluxDB", "Grafana"],
    members: [...m("t2", 1, 5), ...m("t1", 2)],
    repo: "https://github.com/",
  },
  {
    slug: "lecture-lens",
    title: "Lecture Lens",
    tagline: "Searchable transcripts and summaries of recorded lectures",
    description:
      "Upload a lecture recording and get a timestamped transcript, a one-page summary and practice questions. Students jump straight to the minute a topic was explained.",
    domain: "AI / ML",
    status: "In development",
    year: 2025,
    image: u("photo-1531297484001-80022131f5a1"),
    stack: ["Whisper", "Python", "FastAPI", "React"],
    members: [studentLeaders[3], ...m("t3", 1, 6)],
    repo: "https://github.com/",
  },
];
