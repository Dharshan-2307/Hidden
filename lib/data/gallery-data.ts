/* ═══════════════════════════════════════════════════════════════════════
   gallery-data.ts — ISTE Photo Booth Data Catalogue

   ▸ Replace stock Unsplash URLs with real club photos when ready.
   ▸ Each event holds an array of { src, caption } photos.
   ▸ The booth displays them in batches of 4 (the "photo strip").
   ▸ Admin upload integration: photos pushed here at runtime merge
     with the static seed below.
   ═══════════════════════════════════════════════════════════════════════ */

export type GalleryCategory = "tech" | "culture" | "bts";

export interface GalleryPhoto {
  src: string;
  caption: string;
  phase?: string;
}

export interface GalleryEvent {
  id: string;
  title: string;
  subtitle: string;
  category: GalleryCategory;
  date: string;
  description: string;
  tagline: string;
  stats: {
    participants?: number;
    teams?: number;
    prize?: string;
    duration?: string;
  };
  photos: GalleryPhoto[];
}

export const CATEGORY_META = {
  tech:    { label: "Technical",          icon: "⚡", accent: "#00f0ff" },
  culture: { label: "Non-Tech & Culture", icon: "🎭", accent: "#f59e0b" },
  bts:     { label: "BTS & Club Life",    icon: "🍕", accent: "#c084fc" },
} as const;

/* Unsplash shorthand — swap entire URL when replacing with real photos */
const U = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

export const GALLERY_EVENTS: GalleryEvent[] = [
  /* ── TECHNICAL ──────────────────────────────────────────────── */
  {
    id: "hacknova-2024",
    title: "HackNova 2024",
    subtitle: "24-Hour National Hackathon",
    category: "tech",
    date: "Oct 14–15, 2024",
    tagline: "24 hours. One shot. Build something that matters.",
    description:
      "A 24-hour code marathon where 80+ teams built real-world solutions under pressure, fueled by caffeine and pure determination.",
    stats: { participants: 450, teams: 80, prize: "₹75,000", duration: "24h" },
    photos: [
      { src: U("photo-1504384308090-c894fdcc538d"), caption: "The arena comes alive at midnight", phase: "Midnight Sprint" },
      { src: U("photo-1519389950473-47ba0277781c"), caption: "Teams deep in brainstorming", phase: "Kickoff & Ideation" },
      { src: U("photo-1517048676732-d65bc937f952"), caption: "Mentor review rounds", phase: "Mentorship" },
      { src: U("photo-1522071820081-009f0129c71c"), caption: "Final pitch preparations", phase: "Mentorship" },
      { src: U("photo-1461749280684-dccba630e2f6"), caption: "Code on the big screen", phase: "Midnight Sprint" },
      { src: U("photo-1498050108023-c5249f4df085"), caption: "Debugging at 3 AM", phase: "Midnight Sprint" },
      { src: U("photo-1555949963-aa79dcee981c"), caption: "The winning deploy", phase: "Podium & Awards" },
      { src: U("photo-1531482615713-2afd69097998"), caption: "Awards ceremony", phase: "Podium & Awards" },
    ],
  },
  {
    id: "neuralcraft",
    title: "NeuralCraft",
    subtitle: "AI & Machine Learning Bootcamp",
    category: "tech",
    date: "Aug 22–23, 2024",
    tagline: "Train your mind before you train the model.",
    description:
      "An intensive 2-day workshop covering neural networks, transformers, and hands-on model building with industry mentors.",
    stats: { participants: 180, duration: "2 days" },
    photos: [
      { src: U("photo-1485827404703-89b55fcc595e"), caption: "Welcome to the future of AI" },
      { src: U("photo-1620712943543-bcc4688e7485"), caption: "Neural network visualizations" },
      { src: U("photo-1535378917042-10a22c95931a"), caption: "Understanding deep learning" },
      { src: U("photo-1550751827-4bd374c3f58b"), caption: "Hands-on coding session" },
      { src: U("photo-1504384764586-bb538ceb1692"), caption: "Live model training demo" },
      { src: U("photo-1527474305487-b87b222841cc"), caption: "Data visualization workshop" },
      { src: U("photo-1552664730-d307ca884978"), caption: "Group problem-solving" },
      { src: U("photo-1515169067868-5387ec356754"), caption: "Guest speaker session" },
    ],
  },
  {
    id: "webforge-expo",
    title: "WebForge Expo",
    subtitle: "Web Development Sprint & Showcase",
    category: "tech",
    date: "Sep 8, 2024",
    tagline: "Design. Develop. Deploy. In 12 hours.",
    description:
      "A rapid-fire web development sprint where teams built and deployed complete web applications with live judging.",
    stats: { participants: 120, teams: 30, prize: "₹40,000", duration: "12h" },
    photos: [
      { src: U("photo-1547658719-da2b51169166"), caption: "Full-stack in action" },
      { src: U("photo-1460925895917-afdab827c52f"), caption: "Dashboard prototyping" },
      { src: U("photo-1559028012-481c04fa702d"), caption: "UX wireframe session" },
      { src: U("photo-1487058792275-0ad4aaf24ca7"), caption: "Colorful code review" },
      { src: U("photo-1555066931-4365d14bab8c"), caption: "JavaScript wizardry" },
      { src: U("photo-1558008258-3256797b43f3"), caption: "Whiteboard architecture" },
      { src: U("photo-1505373877841-8d25f7d46678"), caption: "Team design sprint" },
      { src: U("photo-1581287053822-fd7bf4f4bfec"), caption: "Final showcase" },
    ],
  },
  {
    id: "roboclash",
    title: "RoboClash",
    subtitle: "IoT & Robotics Arena",
    category: "tech",
    date: "Nov 5, 2024",
    tagline: "Where hardware meets hustle.",
    description:
      "Students brought their robots and IoT prototypes to the arena for live demonstrations, line-following races, and innovation showcases.",
    stats: { participants: 200, teams: 40, prize: "₹50,000" },
    photos: [
      { src: U("photo-1518770660439-4636190af475"), caption: "Circuit board close-ups" },
      { src: U("photo-1558618666-fcd25c85f82e"), caption: "Soldering under pressure" },
      { src: U("photo-1581091226825-a6a2a5aee158"), caption: "The robotics pit" },
      { src: U("photo-1563770660941-20978e870e26"), caption: "Bot inspection rounds" },
      { src: U("photo-1573164713988-8665fc963095"), caption: "IoT demo zone" },
      { src: U("photo-1531482615713-2afd69097998"), caption: "Hardware mentoring" },
      { src: U("photo-1519389950473-47ba0277781c"), caption: "Assembly workshop" },
      { src: U("photo-1504384308090-c894fdcc538d"), caption: "Finals and awards" },
    ],
  },

  /* ── NON-TECH & CULTURE ─────────────────────────────────────── */
  {
    id: "aura-2024",
    title: "Aura 2024",
    subtitle: "Annual Cultural & Tech Gala",
    category: "culture",
    date: "Mar 22–24, 2024",
    tagline: "Three days. Infinite energy.",
    description:
      "ISTE's flagship annual festival — a 3-day extravaganza of tech competitions, cultural performances, music nights, and unforgettable memories.",
    stats: { participants: 1200, duration: "3 days", prize: "₹1,50,000" },
    photos: [
      { src: U("photo-1514525253161-7a46d19cd819"), caption: "Opening night lights", phase: "Opening Gala" },
      { src: U("photo-1506157786151-b8491531f063"), caption: "The crowd goes wild", phase: "Live Concert" },
      { src: U("photo-1492684223f8-e1d5b1f0e022"), caption: "Main stage performance", phase: "Stage Performances" },
      { src: U("photo-1533174072545-7a4b6ad7a6c3"), caption: "Festival vibes at sunset", phase: "Opening Gala" },
      { src: U("photo-1470229722913-7c0e2dbbafd3"), caption: "DJ night goes off", phase: "Live Concert" },
      { src: U("photo-1501281668745-f7f57925c3b4"), caption: "Dance floor energy", phase: "Live Concert" },
      { src: U("photo-1429962714451-bb934ecdc4ec"), caption: "Acoustic session", phase: "Stage Performances" },
      { src: U("photo-1540575467063-178a50c2df87"), caption: "Grand closing ceremony", phase: "Awards & Closing" },
    ],
  },
  {
    id: "minddrift",
    title: "MindDrift",
    subtitle: "Mega Quiz & Debate Arena",
    category: "culture",
    date: "Jul 15, 2024",
    tagline: "Think fast. Speak faster.",
    description:
      "An electrifying day of rapid-fire quizzes, parliamentary debates, and brain-teaser rounds that tested knowledge across every domain.",
    stats: { participants: 300, teams: 60, duration: "8h" },
    photos: [
      { src: U("photo-1475721027785-f74eccf877e2"), caption: "Opening address" },
      { src: U("photo-1524178232363-1fb2b075b655"), caption: "The quiz arena fills up" },
      { src: U("photo-1540575467063-178a50c2df87"), caption: "Debate finals heat up" },
      { src: U("photo-1552664730-d307ca884978"), caption: "Strategy huddle" },
      { src: U("photo-1505373877841-8d25f7d46678"), caption: "Team deliberation" },
      { src: U("photo-1558008258-3256797b43f3"), caption: "Rapid brainstorm rounds" },
      { src: U("photo-1515169067868-5387ec356754"), caption: "The final showdown" },
      { src: U("photo-1517048676732-d65bc937f952"), caption: "Winners announced" },
    ],
  },
  {
    id: "nexus-gaming",
    title: "Nexus Gaming Night",
    subtitle: "Esports Tournament & LAN Party",
    category: "culture",
    date: "Dec 2, 2024",
    tagline: "GG. No re.",
    description:
      "BGMI squads, Valorant 5-stacks, and FIFA showdowns — a full night of competitive gaming with live commentary and epic prize pools.",
    stats: { participants: 250, teams: 50, prize: "₹30,000" },
    photos: [
      { src: U("photo-1542751371-adc38448a05e"), caption: "Esports arena setup" },
      { src: U("photo-1511512578047-dfb367046420"), caption: "Controller showdown" },
      { src: U("photo-1552820728-8b83bb6b2b28"), caption: "LAN party vibes" },
      { src: U("photo-1538481199705-c710c4e965fc"), caption: "Intense gameplay" },
      { src: U("photo-1593305841991-05c297ba4575"), caption: "Console tournament" },
      { src: U("photo-1506157786151-b8491531f063"), caption: "Crowd watching finals" },
      { src: U("photo-1528605248644-14dd04022da1"), caption: "Victory celebration" },
      { src: U("photo-1517457373958-b7bdd4587205"), caption: "Prize distribution" },
    ],
  },

  /* ── BTS & CLUB LIFE ────────────────────────────────────────── */
  {
    id: "midnight-build",
    title: "The Midnight Build",
    subtitle: "Late-Night Prep Sessions",
    category: "bts",
    date: "Throughout 2024",
    tagline: "The best work happens after midnight.",
    description:
      "Unscripted, unfiltered — the real moments behind ISTE's biggest events. Midnight coding sessions, chai runs, and bonds that deadlines build.",
    stats: { duration: "∞" },
    photos: [
      { src: U("photo-1529156069898-49953e39b3ac"), caption: "3 AM and still going", phase: "Midnight Grind" },
      { src: U("photo-1504674900247-0877df9cc836"), caption: "Fuel for the night: pizza arrives", phase: "Food & Chai Run" },
      { src: U("photo-1519389950473-47ba0277781c"), caption: "Silent focus mode", phase: "Midnight Grind" },
      { src: U("photo-1498050108023-c5249f4df085"), caption: "Last-minute debugging", phase: "Midnight Grind" },
      { src: U("photo-1517457373958-b7bdd4587205"), caption: "Celebrating a deploy at 4 AM", phase: "Deploy Celebrations" },
      { src: U("photo-1506869640319-fe1a24fd76cb"), caption: "The quiet after the storm", phase: "Dawn Reflections" },
      { src: U("photo-1528605248644-14dd04022da1"), caption: "Team huddle at dawn", phase: "Dawn Reflections" },
      { src: U("photo-1543269865-cbf427effbad"), caption: "Walk back to the hostel", phase: "Dawn Reflections" },
    ],
  },
  {
    id: "welcome-aboard",
    title: "Welcome Aboard",
    subtitle: "Freshers Induction & Icebreakers",
    category: "bts",
    date: "Jun 28, 2024",
    tagline: "First impressions. Lasting friendships.",
    description:
      "The moment new members officially became part of the ISTE family — interactive icebreakers, team games, and the first taste of club culture.",
    stats: { participants: 200 },
    photos: [
      { src: U("photo-1523580494863-6f3031224c94"), caption: "Welcome to ISTE!" },
      { src: U("photo-1523240795612-9a054b0db644"), caption: "Campus tour begins" },
      { src: U("photo-1491438590914-bc09fcaaf77a"), caption: "Icebreaker games" },
      { src: U("photo-1517486808906-6ca8b3f04846"), caption: "Mixing and mingling" },
      { src: U("photo-1529156069898-49953e39b3ac"), caption: "Finding your team" },
      { src: U("photo-1543269865-cbf427effbad"), caption: "Group photo time" },
      { src: U("photo-1528605248644-14dd04022da1"), caption: "The welcome toast" },
      { src: U("photo-1517457373958-b7bdd4587205"), caption: "First memories made" },
    ],
  },
  {
    id: "inner-circle",
    title: "The Inner Circle",
    subtitle: "Core Team Bonding & Offsites",
    category: "bts",
    date: "Throughout 2024",
    tagline: "Behind every great event is an even greater team.",
    description:
      "Movie nights, team lunches, spontaneous adventures, and the countless unplanned moments that turned a team into a family.",
    stats: { duration: "365 days" },
    photos: [
      { src: U("photo-1528605248644-14dd04022da1"), caption: "Team dinner night" },
      { src: U("photo-1522071820081-009f0129c71c"), caption: "Planning the next big thing" },
      { src: U("photo-1517457373958-b7bdd4587205"), caption: "Birthday surprise!" },
      { src: U("photo-1543269865-cbf427effbad"), caption: "Squad goals" },
      { src: U("photo-1529156069898-49953e39b3ac"), caption: "Sunday outing" },
      { src: U("photo-1531206715517-5c0ba140b2b8"), caption: "Casual strategy session" },
      { src: U("photo-1556761175-5973dc0f32e7"), caption: "Building together" },
      { src: U("photo-1517486808906-6ca8b3f04846"), caption: "The ISTE family" },
    ],
  },
];

/* ── Quick accessors ──────────────────────────────────────────── */
export function getEventById(id: string): GalleryEvent | undefined {
  return GALLERY_EVENTS.find((e) => e.id === id);
}

export function getEventsByCategory(category: GalleryCategory): GalleryEvent[] {
  return GALLERY_EVENTS.filter((e) => e.category === category);
}

export const TOTAL_EVENTS = GALLERY_EVENTS.length;
export const TOTAL_PHOTOS = GALLERY_EVENTS.reduce(
  (sum, e) => sum + e.photos.length,
  0
);
