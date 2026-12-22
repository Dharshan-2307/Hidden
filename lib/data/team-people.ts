/**
 * People shown on /teams.
 *
 * MOCK DATA: names, bios and photos below are placeholders until real details arrive.
 * Photos come from randomuser.me (stock adult headshots, matched to the name).
 *
 * To add a real photo, put the image in /public (e.g. /public/faculty/name.jpg)
 * and set `photo: "/faculty/name.jpg"`. Remove `photo` to show the styled
 * placeholder instead (initials when the name is known, a silhouette otherwise).
 */

export type Person = {
  id: string;
  name: string;
  role: string;
  photo?: string;
  department?: string;
  bio?: string;
  linkedin?: string;
  email?: string;
};

type G = "men" | "women";
const avatar = (g: G, n: number) => `https://randomuser.me/api/portraits/${g}/${n}.jpg`;

/* ── Faculty ─────────────────────────────────────────────────────────── */
export const facultyMembers: Person[] = [
  {
    id: "f1",
    name: "Dr. Smitha Rao",
    role: "Faculty Coordinator",
    department: "Dept. of Computer Science & Engineering",
    bio: "Guiding the chapter with academic excellence and providing strategic direction for all student-led initiatives.",
    photo: avatar("women", 44),
  },
  {
    id: "f2",
    name: "Dr. Ramesh Babu",
    role: "Faculty Advisor",
    department: "Dept. of Electronics & Communication",
    bio: "Mentors the technical wings and reviews project proposals, hackathon entries and research papers.",
    photo: avatar("men", 52),
  },
  {
    id: "f3",
    name: "Prof. Lakshmi Devi",
    role: "Faculty Advisor",
    department: "Dept. of Information Technology",
    bio: "Supports workshops, industry talks and student outreach, connecting the chapter with alumni and partners.",
    photo: avatar("women", 65),
  },
  {
    id: "f4",
    name: "Dr. Venkat Reddy",
    role: "Faculty Advisor",
    department: "Dept. of Mechanical Engineering",
    bio: "Oversees inter-department events and helps students turn ideas into funded, real-world projects.",
    photo: avatar("men", 71),
  },
];

/* ── Student executive board ─────────────────────────────────────────── */
export const studentLeaders: Person[] = [
  {
    id: "l1",
    name: "Rahul Verma",
    role: "Chairperson",
    department: "CSE · IV Year",
    bio: "Leading the executive board and ensuring the smooth functioning of all ISTE MBU activities.",
    photo: avatar("men", 32),
  },
  {
    id: "l2",
    name: "Sneha Reddy",
    role: "Vice Chairperson",
    department: "ECE · IV Year",
    bio: "Assisting in chapter governance and coordinating cross-team collaborations for major fests.",
    photo: avatar("women", 68),
  },
  {
    id: "l3",
    name: "Karan Singh",
    role: "Secretary",
    department: "IT · III Year",
    bio: "Managing communications, meeting records, and official documentation for the chapter.",
    photo: avatar("men", 75),
  },
  {
    id: "l4",
    name: "Pooja Sharma",
    role: "Treasurer",
    department: "CSE · III Year",
    bio: "Overseeing financial planning, budgets, and resource allocation for technical events.",
    photo: avatar("women", 79),
  },
];

/* ── Division members (keys match the team ids in TeamGrid) ──────────── */

// Mock names: first name + surname pairs, generated so no two members share a name.
const FIRST: Record<G, string[]> = {
  men: ["Aarav", "Vikram", "Arjun", "Rohit", "Siddharth", "Nikhil", "Harsha", "Sai", "Aditya", "Manoj",
    "Tarun", "Varun", "Akhil", "Pranav", "Gautham", "Kiran", "Rahul", "Surya", "Vamsi", "Abhinav"],
  women: ["Ananya", "Divya", "Meera", "Kavya", "Ishita", "Priya", "Bhavana", "Lavanya", "Sravya", "Keerthi",
    "Nandini", "Ritika", "Swathi", "Deepika", "Harini", "Sneha", "Pallavi", "Tejaswini", "Mounika", "Aishwarya"],
};
const SURNAMES = ["Kumar", "Iyer", "Naidu", "Menon", "Patel", "Krishnan", "Chowdary", "Nair", "Rao", "Gupta",
  "Varma", "Shetty", "Reddy", "Joshi", "Prasad"];

// randomuser.me has portraits 0–99 per gender; skip the ones used by faculty and the board.
const TAKEN: Record<G, Set<number>> = { men: new Set([32, 52, 71, 75]), women: new Set([44, 65, 68, 79]) };
const next = { men: 0, women: 0 };
const photoCursor = { men: 0, women: 0 };

function mockPerson(g: G): { name: string; photo: string } {
  const i = next[g]++;
  const name = `${FIRST[g][i % FIRST[g].length]} ${SURNAMES[(i + Math.floor(i / FIRST[g].length) * 5) % SURNAMES.length]}`;
  let n = photoCursor[g]++;
  while (TAKEN[g].has(n)) n = photoCursor[g]++;
  return { name, photo: avatar(g, n) };
}

let slot = 0;
function mockMembers(teamId: string, count: number): Person[] {
  return Array.from({ length: count }, (_, i) => {
    const g: G = slot++ % 2 === 0 ? "men" : "women";
    return {
      id: `${teamId}-m${i + 1}`,
      ...mockPerson(g),
      role: i === 0 ? "Team Lead" : i === 1 ? "Co-Lead" : "Member",
    };
  });
}
export const divisionMembers: Record<string, Person[]> = {
  t1: mockMembers("t1", 12), // Poster Team
  t2: mockMembers("t2", 8), // Drafting Team
  t3: mockMembers("t3", 10), // Documentation Team
  t4: mockMembers("t4", 15), // Management Team
  t5: mockMembers("t5", 6), // Scheduling Team
  t6: mockMembers("t6", 14), // Social Media Team
  t7: mockMembers("t7", 10), // Web Development Team
};
