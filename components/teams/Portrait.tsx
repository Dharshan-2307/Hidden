import type { Person } from "@/lib/data/team-people";

type PortraitProps = {
  person: Person;
  /** Two hex colours, "#aaaaaa, #bbbbbb" — same format as TeamData.gradient */
  gradient: string;
  /** "card" = 4:5 portrait tile, "avatar" = small circle for stacks */
  variant?: "card" | "avatar";
  className?: string;
};

function colors(gradient: string) {
  const [a, b] = gradient.split(",").map((c) => c.trim());
  return [a, b ?? a] as const;
}

function initials(name: string) {
  const parts = name
    .replace(/^(dr|prof|mr|mrs|ms)\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

function Silhouette({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full">
      <defs>
        <linearGradient id={`sil-${color.slice(1)}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="38" r="17" fill={`url(#sil-${color.slice(1)})`} />
      <path d="M14 100c0-21 16-36 36-36s36 15 36 36z" fill={`url(#sil-${color.slice(1)})`} />
    </svg>
  );
}

/**
 * Photo frame with a gradient ring. Shows the photo when `person.photo` is set,
 * otherwise a placeholder: initials for named people, a silhouette for open slots.
 */
export default function Portrait({ person, gradient, variant = "card", className = "" }: PortraitProps) {
  const [c1, c2] = colors(gradient);
  const isAvatar = variant === "avatar";
  const label = person.name ? `${person.name}, ${person.role}` : `${person.role} (to be announced)`;

  return (
    <div
      className={`relative shrink-0 ${isAvatar ? "rounded-full p-[1.5px]" : "rounded-[18px] p-[1.5px]"} ${className}`}
      style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
    >
      <div
        className={`relative h-full w-full overflow-hidden bg-[#0B172A] ${isAvatar ? "rounded-full" : "rounded-[16.5px]"}`}
      >
        {person.photo ? (
          // eslint-disable-next-line @next/next/no-img-element -- photos may be local paths or uploaded data URLs
          <img src={person.photo} alt={label} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div role="img" aria-label={label} className="relative flex h-full w-full items-end justify-center">
            {/* colour wash + fine diagonal texture */}
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(120% 80% at 50% 0%, ${c1}55 0%, transparent 60%), radial-gradient(90% 70% at 100% 100%, ${c2}40 0%, transparent 65%)`,
              }}
            />
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(135deg, #ffffff 0 1px, transparent 1px 9px)",
              }}
            />
            {person.name ? (
              <span
                className={`relative self-center font-display font-bold tracking-tight text-white/90 ${
                  isAvatar ? "text-[0.7rem]" : "text-[clamp(1.6rem,4vw,2.6rem)]"
                }`}
              >
                {initials(person.name)}
              </span>
            ) : (
              <div className={`relative ${isAvatar ? "h-[85%] w-[85%]" : "h-[78%] w-[78%]"}`}>
                <Silhouette color={c1} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
