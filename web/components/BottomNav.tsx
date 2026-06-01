import type { Screen } from "@/app/page";

interface NavItem {
  id: Screen;
  icon: string;
  label: string;
  notif?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: "pack",  icon: "🎁", label: "PACK" },
  { id: "pred",  icon: "🔮", label: "PREDICT", notif: true },
  { id: "squad", icon: "⚽", label: "SQUAD" },
  { id: "lb",    icon: "🏆", label: "RANKS" },
];

interface Props {
  active: Screen;
  onChange: (s: Screen) => void;
}

export default function BottomNav({ active, onChange }: Props) {
  return (
    <nav className="flex-shrink-0 h-[var(--nav-h)] z-[80] flex items-stretch
                    bg-[rgba(7,9,14,0.97)] border-t border-[var(--border)]">
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={[
              "flex-1 flex flex-col items-center justify-center gap-[3px] relative",
              "border-none bg-transparent cursor-pointer",
              "font-['Barlow_Condensed'] text-[10px] font-bold tracking-[1px]",
              "transition-colors duration-200",
              isActive ? "text-[var(--gold)]" : "text-[var(--muted)] hover:text-[var(--text)]",
            ].join(" ")}
          >
            {/* Top gold bar when active */}
            {isActive && (
              <span className="absolute top-0 left-1/4 right-1/4 h-[2px] bg-[var(--gold)] rounded-b-sm" />
            )}

            <span className="text-[20px] leading-none">{item.icon}</span>
            <span>{item.label}</span>

            {item.notif && (
              <span className="absolute top-[8px] right-[calc(50%-16px)] w-[8px] h-[8px]
                               rounded-full bg-[var(--red)] border-2 border-[var(--bg)]" />
            )}
          </button>
        );
      })}
    </nav>
  );
}
