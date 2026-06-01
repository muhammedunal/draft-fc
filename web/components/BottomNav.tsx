import type { Screen } from "@/app/page";

interface NavItem {
  id: Screen;
  icon: string;
  label: string;
  notif?: boolean;
  locked?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: "pack",  icon: "🎁", label: "PACK" },
  { id: "pred",  icon: "🔮", label: "PREDICT", notif: true },
  { id: "squad", icon: "⚽", label: "SQUAD", locked: true },
  { id: "lb",    icon: "🏆", label: "RANKS" },
];

interface Props {
  active: Screen;
  onChange: (s: Screen) => void;
}

export default function BottomNav({ active, onChange }: Props) {
  return (
    <nav className="flex-shrink-0 h-[var(--nav-h)] z-[80] flex items-stretch
                    glass border-t border-[var(--border)]">
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={[
              "flex-1 min-h-[48px] flex flex-col items-center justify-center gap-[4px] relative",
              "border-none bg-transparent cursor-pointer",
              "font-['Barlow_Condensed'] text-[10px] font-bold tracking-[1px]",
              "transition-colors duration-200",
              isActive ? "text-[var(--gold)]" : "text-[var(--muted)] hover:text-[var(--text)]",
            ].join(" ")}
          >
            {/* Top gold indicator when active */}
            {isActive && (
              <span className="absolute top-0 left-1/4 right-1/4 h-[2px] bg-[var(--gold)] rounded-b-sm
                               shadow-[0_0_8px_rgba(240,180,41,0.6)]" />
            )}

            <span
              className="text-[21px] leading-none transition-transform duration-200"
              style={{ transform: isActive ? "scale(1.12)" : "scale(1)" }}
            >
              {item.icon}
            </span>
            <span>{item.label}</span>

            {/* Prediction alert dot */}
            {item.notif && (
              <span className="absolute top-[8px] right-[calc(50%-18px)] w-[8px] h-[8px]
                               rounded-full bg-[var(--red)] border-2 border-[var(--bg)]" />
            )}

            {/* Locked / coming-soon badge */}
            {item.locked && (
              <span className="absolute top-[7px] right-[calc(50%-20px)] text-[9px] leading-none
                               opacity-70">
                🔒
              </span>
            )}
          </button>
        );
      })}

      {/* Profile avatar */}
      <button
        className="w-[58px] min-h-[48px] flex flex-col items-center justify-center gap-[4px]
                   border-none bg-transparent cursor-pointer border-l border-[var(--border)]"
        aria-label="Profile"
      >
        <span
          className="w-[28px] h-[28px] rounded-full flex items-center justify-center
                     font-['Bebas_Neue'] text-[14px] text-black leading-none
                     border border-[rgba(240,180,41,0.4)]
                     transition-transform duration-200 hover:scale-110"
          style={{ background: "linear-gradient(135deg,var(--gold),var(--gold-d))" }}
        >
          N
        </span>
      </button>
    </nav>
  );
}
