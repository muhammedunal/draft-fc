import type { ReactElement } from "react";
import type { Screen } from "@/app/page";

interface NavItem {
  id: Screen;
  label: string;
  notif?: boolean;
  locked?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: "pack",  label: "PACK" },
  { id: "pred",  label: "PREDICT", notif: true },
  { id: "squad", label: "SQUAD", locked: true },
  { id: "lb",    label: "RANKS" },
];

// SVG icons — sharper and more intentional than emoji
const ICONS: Record<Screen, (active: boolean) => ReactElement> = {
  pack: (a) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={a ? "var(--gold)" : "var(--muted)"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
      <line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>
  ),
  pred: (a) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={a ? "var(--gold)" : "var(--muted)"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  squad: (a) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={a ? "var(--gold)" : "var(--muted)"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  lb: (a) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={a ? "var(--gold)" : "var(--muted)"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="18 20 18 10"/>
      <polyline points="12 20 12 4"/>
      <polyline points="6 20 6 14"/>
    </svg>
  ),
};

interface Props {
  active: Screen;
  onChange: (s: Screen) => void;
  username: string;
}

export default function BottomNav({ active, onChange, username }: Props) {
  const initials = username.slice(0, 2).toUpperCase();

  return (
    <nav
      className="flex-shrink-0 h-[var(--nav-h)] z-[80] flex items-stretch"
      style={{
        background: "rgba(7,9,14,0.95)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderTop: "1px solid var(--border)",
      }}
    >
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className="flex-1 min-h-[48px] flex flex-col items-center justify-center gap-[4px] relative border-none bg-transparent cursor-pointer transition-all duration-200"
            style={{ color: isActive ? "var(--gold)" : "var(--muted)" }}
          >
            {/* Top gold indicator */}
            {isActive && (
              <span
                className="absolute top-0 left-1/4 right-1/4 h-[2px] rounded-b-sm"
                style={{
                  background: "var(--gold)",
                  boxShadow: "0 0 10px rgba(240,180,41,0.7)",
                }}
              />
            )}

            {/* Icon */}
            <span
              className="transition-transform duration-200 block"
              style={{ transform: isActive ? "scale(1.1) translateY(-1px)" : "scale(1)" }}
            >
              {ICONS[item.id](isActive)}
            </span>

            {/* Label */}
            <span
              className="font-['Barlow_Condensed'] text-[9px] font-bold tracking-[1px] leading-none"
            >
              {item.label}
            </span>

            {/* Notification dot */}
            {item.notif && (
              <span
                className="absolute top-[9px] right-[calc(50%-14px)] w-[6px] h-[6px] rounded-full border-2 border-[var(--bg)]"
                style={{ background: "var(--red)" }}
              />
            )}

            {/* Locked badge */}
            {item.locked && (
              <span className="absolute top-[8px] right-[calc(50%-18px)] text-[8px] opacity-60">
                🔒
              </span>
            )}
          </button>
        );
      })}

      {/* Profile */}
      <button
        className="w-[58px] min-h-[48px] flex flex-col items-center justify-center gap-[4px] border-none bg-transparent cursor-pointer transition-all duration-200 hover:opacity-80"
        style={{ borderLeft: "1px solid var(--border)" }}
        aria-label="Profile"
      >
        <div
          className="w-[26px] h-[26px] rounded-full flex items-center justify-center font-['Bebas_Neue'] text-[12px] text-black leading-none"
          style={{
            background: "linear-gradient(135deg,var(--gold),var(--gold-d))",
            border: "1.5px solid rgba(240,180,41,0.4)",
            boxShadow: "0 0 8px rgba(240,180,41,0.2)",
          }}
        >
          {initials}
        </div>
        <span className="font-['Barlow_Condensed'] text-[9px] font-bold tracking-[1px] text-[var(--muted)] leading-none">
          ME
        </span>
      </button>
    </nav>
  );
}
