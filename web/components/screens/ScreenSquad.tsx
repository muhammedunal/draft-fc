interface Props { visible: boolean }

export default function ScreenSquad({ visible }: Props) {
  return (
    <div
      className={["absolute inset-0 overflow-y-auto", visible ? "block screen-in" : "hidden"].join(" ")}
      style={{ paddingBottom: "var(--nav-h)" }}
    >
      <div className="max-w-[720px] mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-full">

        {/* Overhead pitch with overlay */}
        <div className="relative w-full max-w-[320px] aspect-[68/105] rounded-[10px] overflow-hidden
                        border border-[var(--border)]"
             style={{ background: "linear-gradient(160deg,#0c2418,#08160f)" }}>

          {/* Field lines */}
          <svg viewBox="0 0 68 105" className="absolute inset-0 w-full h-full opacity-25"
               fill="none" stroke="#dce8f5" strokeWidth="0.6">
            <rect x="2" y="2" width="64" height="101" />
            <line x1="2" y1="52.5" x2="66" y2="52.5" />
            <circle cx="34" cy="52.5" r="9" />
            <circle cx="34" cy="52.5" r="0.6" fill="#dce8f5" />
            <rect x="16" y="2" width="36" height="14" />
            <rect x="16" y="89" width="36" height="14" />
            <rect x="27" y="2" width="14" height="5" />
            <rect x="27" y="98" width="14" height="5" />
          </svg>

          {/* Ghost slots */}
          <div className="absolute inset-0 grid grid-rows-4 place-items-center py-6 opacity-40">
            {[1, 4, 3, 3].map((n, r) => (
              <div key={r} className="flex gap-3 justify-center">
                {Array.from({ length: n }).map((_, i) => (
                  <span key={i} className="w-[26px] h-[26px] rounded-full border border-dashed border-white/40" />
                ))}
              </div>
            ))}
          </div>

          {/* COMING SOON overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2
                          bg-[rgba(7,9,14,0.55)] backdrop-blur-[2px]">
            <span className="text-[30px]">🔒</span>
            <span className="font-['Bebas_Neue'] text-[22px] tracking-[4px] text-[var(--gold)]">COMING SOON</span>
            <span className="font-['Barlow_Condensed'] text-[11px] tracking-[2px] text-[var(--muted)]">SQUAD BUILDER</span>
          </div>
        </div>

        {/* Anticipation copy */}
        <div className="text-center mt-7 max-w-[300px]">
          <p className="font-['Bebas_Neue'] text-[20px] tracking-[2px] text-[var(--text)] mb-2">
            BUILD YOUR DREAM XI
          </p>
          <p className="font-['Barlow_Condensed'] text-[13px] text-[var(--muted)] leading-relaxed mb-4">
            Drag your cards onto the pitch, pick a formation, and watch them score
            from real World Cup performances.
          </p>
          <span className="inline-flex items-center gap-[6px] px-[14px] py-[6px] rounded-full
                           font-['Barlow_Condensed'] text-[11px] font-bold tracking-[1px] text-[var(--gold)]"
                style={{ background: "rgba(240,180,41,0.12)", border: "1px solid rgba(240,180,41,0.3)" }}>
            ⚡ Be ready for MD2
          </span>
        </div>
      </div>
    </div>
  );
}
