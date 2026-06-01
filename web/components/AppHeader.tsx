interface Props {
  totalPoints: number;
  /** Current matchday (1-based) and total matchdays in the group stage */
  matchday?: number;
  totalMatchdays?: number;
}

export default function AppHeader({
  totalPoints,
  matchday = 1,
  totalMatchdays = 3,
}: Props) {
  return (
    <header className="flex-shrink-0 h-[50px] z-[80] flex items-center justify-between px-4
                       glass border-b border-[var(--border)]">
      {/* Logo — DRAFT white, FC gold */}
      <span className="font-['Bebas_Neue'] text-[20px] tracking-[3px] leading-none select-none">
        <span className="text-white">DRAFT</span>
        <span className="text-[var(--gold)]"> FC</span>
      </span>

      <div className="flex items-center gap-[10px]">
        {/* Matchday progress */}
        <div className="flex flex-col items-end gap-[3px]">
          <span className="font-['Barlow_Condensed'] text-[10px] font-bold tracking-[2px] text-[var(--gold)] leading-none">
            GROUP STAGE · MD{matchday}/{totalMatchdays}
          </span>
          <div className="flex gap-[3px]">
            {Array.from({ length: totalMatchdays }).map((_, i) => (
              <span
                key={i}
                className="w-[14px] h-[3px] rounded-full transition-colors duration-300"
                style={{ background: i < matchday ? "var(--gold)" : "var(--border)" }}
              />
            ))}
          </div>
        </div>

        {/* Points badge */}
        <div
          className="flex items-center gap-[5px] px-[11px] py-[4px] rounded-full
                     font-['Barlow_Condensed'] text-[12px]"
          style={{
            background: "rgba(240,180,41,0.15)",
            border: "1px solid rgba(240,180,41,0.3)",
          }}
        >
          <span className="text-[13px] leading-none">⚡</span>
          <b className="text-[var(--gold)] text-[14px] font-bold leading-none">{totalPoints}</b>
        </div>
      </div>
    </header>
  );
}
