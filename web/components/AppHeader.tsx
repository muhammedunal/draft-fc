interface Props {
  totalPoints: number;
}

export default function AppHeader({ totalPoints }: Props) {
  return (
    <header className="flex-shrink-0 h-[50px] z-[80] flex items-center justify-between px-4
                       bg-[rgba(7,9,14,0.97)] border-b border-[var(--border)]">
      {/* Logo */}
      <span
        className="font-['Bebas_Neue'] text-[20px] tracking-[3px]"
        style={{
          background: "linear-gradient(90deg,#fff,#a0bcf8)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        DRAFT FC
      </span>

      <div className="flex items-center gap-[10px]">
        <span className="font-['Barlow_Condensed'] text-[10px] font-bold tracking-[2px] text-[var(--gold)]">
          GROUP STAGE · MD1
        </span>

        {/* Points chip */}
        <div className="flex items-center gap-[5px] bg-[var(--surface)] border border-[var(--border)]
                        px-[11px] py-[3px] rounded-full font-['Barlow_Condensed'] text-[12px] text-[var(--muted)]">
          ⚡
          <b className="text-[var(--gold)] text-[14px] font-bold">{totalPoints}</b>
        </div>
      </div>
    </header>
  );
}
