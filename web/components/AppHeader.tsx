interface Props {
  totalPoints: number;
  username: string;
  matchday?: number;
  totalMatchdays?: number;
}

export default function AppHeader({
  totalPoints,
  username,
  matchday = 1,
  totalMatchdays = 3,
}: Props) {
  const initials = username.slice(0, 2).toUpperCase();

  return (
    <header
      className="flex-shrink-0 h-[52px] z-[80] flex items-center justify-between px-4 relative"
      style={{
        background: "rgba(7,9,14,0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-[2px]">
        <span
          className="font-['Bebas_Neue'] leading-none select-none"
          style={{ fontSize: 22, letterSpacing: 3 }}
        >
          <span className="text-white">DRAFT</span>
          <span style={{ color: "var(--gold)" }}> FC</span>
        </span>
        {/* Tiny WC badge */}
        <span
          className="ml-[6px] font-['Barlow_Condensed'] text-[8px] font-bold tracking-[1.5px] px-[5px] py-[2px] rounded-[2px] text-black"
          style={{ background: "var(--gold)", opacity: 0.85 }}
        >
          WC26
        </span>
      </div>

      <div className="flex items-center gap-[10px]">
        {/* Matchday progress */}
        <div className="flex flex-col items-end gap-[3px]">
          <span
            className="font-['Barlow_Condensed'] text-[9px] font-bold tracking-[2px] leading-none"
            style={{ color: "var(--gold)" }}
          >
            GROUP STAGE · MD{matchday}/{totalMatchdays}
          </span>
          <div className="flex gap-[3px]">
            {Array.from({ length: totalMatchdays }).map((_, i) => (
              <span
                key={i}
                className="w-[14px] h-[2px] rounded-full transition-colors duration-300"
                style={{ background: i < matchday ? "var(--gold)" : "var(--border)" }}
              />
            ))}
          </div>
        </div>

        {/* Divider */}
        <span className="w-px h-6 bg-[var(--border)]" />

        {/* Points badge */}
        <div
          className="flex items-center gap-[5px] px-[10px] py-[4px] rounded-full font-['Barlow_Condensed'] text-[12px]"
          style={{
            background: "rgba(240,180,41,0.12)",
            border: "1px solid rgba(240,180,41,0.28)",
          }}
        >
          <span className="text-[11px] leading-none">⚡</span>
          <b style={{ color: "var(--gold)", fontSize: 14 }}>{totalPoints}</b>
        </div>

        {/* Avatar */}
        <div
          className="w-[30px] h-[30px] rounded-full flex items-center justify-center font-['Bebas_Neue'] text-[13px] text-black leading-none flex-shrink-0"
          style={{
            background: "linear-gradient(135deg,var(--gold),var(--gold-d))",
            border: "1.5px solid rgba(240,180,41,0.5)",
            boxShadow: "0 0 10px rgba(240,180,41,0.25)",
          }}
          title={username}
        >
          {initials}
        </div>
      </div>
    </header>
  );
}
