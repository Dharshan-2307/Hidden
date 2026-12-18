import TeamsHero from "@/components/teams/TeamsHero";
import LeadershipSection from "@/components/teams/LeadershipSection";
import TeamGrid from "@/components/teams/TeamGrid";
import TeamGallery from "@/components/teams/TeamGallery";
import FooterCTA from "@/components/teams/FooterCTA";
import JoinTeamModal from "@/components/teams/JoinTeamModal";

export default function TeamsPage() {
  return (
    <main className="min-h-screen bg-[#071120] text-white overflow-x-hidden relative selection:bg-[#6BE6FF] selection:text-[#071120]">
      {/* ── FULL-PAGE TOPOGRAPHIC CONTOURS & AMBIENT LIGHTING ─────────────── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: [
              "radial-gradient(ellipse 70% 45% at 50% -4%, rgba(107, 230, 255, 0.22), transparent 66%)",
              "radial-gradient(ellipse 55% 45% at 12% 24%, rgba(0, 255, 200, 0.16), transparent 64%)",
              "radial-gradient(ellipse 55% 45% at 88% 30%, rgba(123, 47, 255, 0.22), transparent 66%)",
              "radial-gradient(ellipse 65% 45% at 22% 65%, rgba(107, 230, 255, 0.16), transparent 68%)",
              "radial-gradient(ellipse 60% 48% at 82% 84%, rgba(123, 47, 255, 0.18), transparent 68%)",
            ].join(", "),
          }}
        />

        <svg
          className="absolute inset-0 w-full h-full opacity-45"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="teams-topo-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6BE6FF" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#00ffc8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#7b2fff" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="teams-topo-2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00ffc8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#6BE6FF" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          <path d="M-120 150 Q 340 20, 760 185 T 1560 120" stroke="url(#teams-topo-1)" strokeWidth="1.4" />
          <path d="M-100 225 Q 380 95, 790 250 T 1560 195" stroke="url(#teams-topo-1)" strokeWidth="1" strokeDasharray="6 8" />
          <path d="M-140 480 Q 320 350, 740 500 T 1580 420" stroke="url(#teams-topo-2)" strokeWidth="1.4" />
          <path d="M-100 560 Q 360 430, 780 580 T 1560 510" stroke="url(#teams-topo-2)" strokeWidth="1" strokeDasharray="4 7" />
          <path d="M-120 790 Q 420 680, 860 810 T 1560 750" stroke="url(#teams-topo-1)" strokeWidth="1.25" />

          <circle cx="720" cy="340" r="280" stroke="url(#teams-topo-1)" strokeWidth="1.1" strokeDasharray="4 6" />
          <circle cx="720" cy="340" r="200" stroke="url(#teams-topo-2)" strokeWidth="0.95" />
          <circle cx="1160" cy="690" r="210" stroke="url(#teams-topo-1)" strokeWidth="0.95" strokeDasharray="3 6" />
        </svg>

        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" aria-hidden="true">
          <filter id="teams-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#teams-grain)" />
        </svg>
      </div>

      <div className="relative z-10">
        <TeamsHero />
        <LeadershipSection />
        <TeamGrid />
        <TeamGallery />
        <FooterCTA />
        <JoinTeamModal />
      </div>
    </main>
  );
}
