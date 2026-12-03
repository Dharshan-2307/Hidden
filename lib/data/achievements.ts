export type AchievementCategory =
  | "Award"
  | "Hackathon"
  | "Competition"
  | "Research"
  | "Project"
  | "Certification"
  | "Workshop"
  | "Leadership";

export type AchievementTier = "International" | "National" | "State" | "University";

export type AchievementScope = "Club" | "Member";

export interface Achievement {
  id: string;
  slug: string;
  title: string;
  scope: AchievementScope;
  category: AchievementCategory;
  tier: AchievementTier;
  outcome: string;
  date: string;
  year: string;
  description: string;
  featured: boolean;
  images: string[];
  teamMembers: string[];
  teamName: string;
  wing?: string;
  proofUrl?: string;
  proofLabel?: string;
  fullStory?: string;
}

export interface ChapterMilestone {
  id: string;
  title: string;
  year: string;
  issuer: string;
  summary: string;
}

export const statisticsData = {
  nationalAndStateWins: 30,
  hackathonsAndIdeathons: 45,
  researchAndPatents: 18,
  membersRecognized: 350,
};

export const chapterMilestones: ChapterMilestone[] = [
  {
    id: "m1",
    title: "Best ISTE Student Chapter",
    year: "2025",
    issuer: "ISTE Andhra Pradesh Section",
    summary: "Recognized for consistent technical workshops, national-level hackathons, and student innovation output.",
  },
  {
    id: "m2",
    title: "₹2.75L+ Cumulative Prize Pool",
    year: "2024–25",
    issuer: "National & Inter-Collegiate",
    summary: "Total competitive grants, hackathon bounties, and innovation awards won by ISTE MBU student squads.",
  },
  {
    id: "m3",
    title: "3 Industry Technical MoUs",
    year: "2025",
    issuer: "Cloud & Embedded Partners",
    summary: "Active mentorship, cloud credits, and hardware lab sponsorship supporting student-led builds.",
  },
];

export const achievementsData: Achievement[] = [
  {
    id: "1",
    slug: "national-hackathon-winner-2025",
    title: "National Hackathon Winner 2025",
    scope: "Member",
    category: "Hackathon",
    tier: "National",
    outcome: "1st Place · 500+ Teams",
    date: "March 2025",
    year: "2025",
    description:
      "Team Innovators secured 1st Place among 500+ teams from across India for developing an AI-powered Agricultural Intelligence Platform.",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1740&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1740&auto=format&fit=crop",
    ],
    teamMembers: ["Ramesh Manikala", "Priya Sharma", "Rahul Verma"],
    teamName: "Team Innovators",
    wing: "AI & Data Science",
    proofUrl: "https://github.com",
    proofLabel: "View Repository",
    fullStory:
      "During the 48-hour National Hackathon, our team built an end-to-end agricultural intelligence platform using machine learning models to forecast crop yields, detect early blight from leaf imagery, and recommend optimal irrigation schedules. The solution stood out for its field-ready latency, offline-first mobile interface, and practical deployment plan, winning the grand prize and a pilot opportunity with regional agri-tech partners.",
  },
  {
    id: "c1",
    slug: "best-iste-student-chapter-2025",
    title: "Best ISTE Student Chapter Award",
    scope: "Club",
    category: "Award",
    tier: "State",
    outcome: "Chapter Honor · #1 in Section",
    date: "February 2025",
    year: "2025",
    description:
      "ISTE MBU Chapter was honored as the Best Student Chapter for organizing high-impact technical programs, national hackathons, and peer mentorship.",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1740&auto=format&fit=crop",
    ],
    teamMembers: ["ISTE MBU Executive Board", "Faculty Advisors"],
    teamName: "ISTE MBU Chapter",
    wing: "Chapter Leadership",
    proofUrl: "https://isteonline.in",
    proofLabel: "Section Citation",
    fullStory:
      "Evaluated across 60+ student chapters on technical event quality, member participation, industry collaboration, and community outreach, ISTE MBU earned the top chapter distinction for the 2024–25 academic cycle.",
  },
  {
    id: "c2",
    slug: "industry-cloud-iot-lab-grant",
    title: "Industry Cloud & IoT Lab Grant",
    scope: "Club",
    category: "Leadership",
    tier: "National",
    outcome: "₹1.5L+ Credits & Hardware",
    date: "January 2025",
    year: "2025",
    description:
      "Secured 3 industry technical MoUs providing cloud infrastructure credits and embedded hardware kits for all ISTE members.",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1740&auto=format&fit=crop",
    ],
    teamMembers: ["Industry Relations Team", "Hardware SIG"],
    teamName: "ISTE MBU Chapter",
    wing: "Partnerships & Labs",
    fullStory:
      "Through sustained collaboration with cloud and embedded systems partners, the chapter established an open-access hardware and cloud sandbox enabling student teams to prototype without infrastructure barriers.",
  },
  {
    id: "c3",
    slug: "national-symposium-500-builders",
    title: "Flagship National Tech Symposium",
    scope: "Club",
    category: "Workshop",
    tier: "National",
    outcome: "500+ External Participants",
    date: "November 2024",
    year: "2024",
    description:
      "Successfully hosted a multi-track national symposium featuring 24h hackathons, robotics trials, and 12 industry speakers.",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1740&auto=format&fit=crop",
    ],
    teamMembers: ["Core Organizing Committee", "40+ Student Volunteers"],
    teamName: "ISTE MBU Chapter",
    wing: "Events & Operations",
    fullStory:
      "Coordinated end-to-end by ISTE MBU student leads, the symposium united builders from 28 institutions across technical and non-technical tracks with zero downtime and live judging.",
  },
  {
    id: "2",
    slug: "ai-innovation-challenge-winner",
    title: "AI Innovation Challenge Winner",
    scope: "Member",
    category: "Project",
    tier: "State",
    outcome: "1st Place · Best Architecture",
    date: "January 2025",
    year: "2025",
    description:
      "Secured 1st place for developing a smart agricultural prediction platform using real-time telemetry and Machine Learning.",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1740&auto=format&fit=crop",
    ],
    teamMembers: ["Anita Desai", "Vikram Singh"],
    teamName: "Web & AI Squad",
    wing: "Fullstack & ML",
    proofUrl: "https://github.com",
    proofLabel: "Live Case Study",
    fullStory:
      "The AI Innovation Challenge brought together top engineering squads across the state. Our team focused on real-time soil telemetry ingestion and predictive analytics, deploying a resilient, scalable architecture that impressed the industry jury.",
  },
  {
    id: "3",
    slug: "best-technical-project-award",
    title: "Best Technical Project Award",
    scope: "Member",
    category: "Award",
    tier: "University",
    outcome: "Gold Medal · Best Project",
    date: "December 2024",
    year: "2024",
    description:
      "Awarded for AgriPredict, a cloud-native decision-support system built with automated sensor pipelines.",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1740&auto=format&fit=crop",
    ],
    teamMembers: ["Ramesh Manikala"],
    teamName: "Solo Build",
    wing: "Cloud & Web",
    proofUrl: "https://github.com",
    proofLabel: "Project Docs",
    fullStory:
      "AgriPredict was recognized as the Best Technical Project of the year during the annual tech symposium. The project demonstrated clean cloud architecture, automated CI/CD, and responsive telemetry dashboards.",
  },
  {
    id: "4",
    slug: "international-research-symposium",
    title: "International Research Symposium Paper",
    scope: "Member",
    category: "Research",
    tier: "International",
    outcome: "Published · Oral Presentation",
    date: "November 2024",
    year: "2024",
    description:
      "Published and presented a peer-reviewed paper on sustainable edge computing models at IRS 2024.",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1558021211-6d1403321394?q=80&w=1740&auto=format&fit=crop",
    ],
    teamMembers: ["Dr. K. Rao", "Ramesh Manikala"],
    teamName: "ISTE Research Wing",
    wing: "Research & Systems",
    proofUrl: "https://scholar.google.com",
    proofLabel: "Read Paper",
    fullStory:
      "Our research on energy-aware scheduling for sustainable edge computing models and their impact on reducing data-center carbon footprints was accepted after peer review. The presentation sparked technical discussions with international delegates.",
  },
  {
    id: "5",
    slug: "cloud-architect-certification",
    title: "AWS Certified Solutions Architect Cohort",
    scope: "Member",
    category: "Certification",
    tier: "National",
    outcome: "15 Certified Builders",
    date: "October 2024",
    year: "2024",
    description:
      "15 ISTE members cleared the AWS Solutions Architect certification through a semester-long peer study cohort.",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1740&auto=format&fit=crop",
    ],
    teamMembers: ["ISTE Cloud Cohort"],
    teamName: "Cloud Computing SIG",
    wing: "Cloud & DevOps",
    fullStory:
      "Following a 12-week hands-on study group organized by ISTE Cloud SIG—covering VPC design, serverless pipelines, and IAM security—15 students passed the AWS Solutions Architect Associate exam in a single cohort.",
  },
  {
    id: "6",
    slug: "national-robotics-robowars-finalist",
    title: "National RoboWars & Autonomous Bot",
    scope: "Member",
    category: "Competition",
    tier: "National",
    outcome: "Top 4 Finalist · 120 Bots",
    date: "February 2025",
    year: "2025",
    description:
      "Engineered a custom PID-controlled autonomous rover that reached the national top-4 finals.",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1740&auto=format&fit=crop",
    ],
    teamMembers: ["Karthikeya N.", "Sneha Reddy", "Arjun Mehta"],
    teamName: "MechaCore ISTE",
    wing: "Robotics & IoT",
    proofUrl: "https://github.com",
    proofLabel: "Firmware & CAD",
    fullStory:
      "Designed from scratch in the ISTE hardware lab, MechaCore's autonomous rover combined custom PCB motor drivers, LiDAR obstacle avoidance, and high-torque chassis fabrication to outperform 116 competing college teams.",
  },
];
