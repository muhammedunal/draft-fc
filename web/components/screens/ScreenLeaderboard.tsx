interface Props { visible: boolean }

const MOCK_ROWS = [
  { rank: 1, name: "Messi Fan 99", pred: 180, squad: 210, total: 390, trend: +2 },
  { rank: 2, name: "Ronaldo7",     pred: 165, squad: 198, total: 363, trend: -1 },
  { rank: 3, name: "TacticsGuru",  pred: 155, squad: 190, total: 345, trend: 0  },
  { rank: 4, name: "YOU",          pred: 112, squad: 135, total: 247, trend: +1 },
  { rank: 5, name: "GoalMachine",  pred: 140, squad: 102, total: 242, trend: -2 },
];

const MEDAL: Record<number, string> = { 1: "🥇", 2: "🥈", 3: "🥉" };

export default function ScreenLeaderboard({ visible }: Props) {
  return (
    <div
      className={["absolute inset-0 overflow-y-auto", visible ? "block" : "hidden"].join(" ")}
      style={{ paddingBottom: "var(--nav-h)" }}
    >
      <div className="max-w-[720px] mx-auto px-4 py-5">

        {/* My rank card */}
        <div
          className="rounded-[13px] p-4 mb-[18px] flex items-center gap-[14px] relative overflow-hidden border"
          style={{
            background: "linear-gradient(135deg,rgba(240,180,41,.1),rgba(74,144,226,.07))",
            borderColor: "rgba(240,180,41,.28)",
          }}
        >
          <div className="font-['Bebas_Neue'] text-[38px] leading-none text-[var(--gold)] min-w-[50px] text-center flex-shrink-0">#4</div>
          <div className="w-px h-11 bg-[var(--border)] flex-shrink-0" />
          <div className="flex-1">
            <div className="font-['Bebas_Neue'] text-[18px] tracking-[2px]">YOU</div>
            <div className="font-['Barlow_Condensed'] text-[11px] text-[var(--muted)] mt-[1px]">Top 3% · 48 matches remaining</div>
          </div>
          <div className="flex gap-4 flex-shrink-0">
            {[["112","PRED"],["135","SQUAD"],["73%","ACC"]].map(([v, l]) => (
              <div key={l} className="text-center">
                <div className="font-['Bebas_Neue'] text-[20px]">{v}</div>
                <div className="font-['Barlow_Condensed'] text-[9px] text-[var(--muted)] tracking-[1px]">{l}</div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-[5px] bg-[rgba(240,180,41,.12)] border border-[rgba(240,180,41,.25)] px-[9px] py-[3px] rounded font-['Barlow_Condensed'] text-[10px] font-bold text-[var(--gold)] flex-shrink-0">
            🔥 4-win streak
          </div>
        </div>

        {/* Table header */}
        <div className="grid grid-cols-[42px_1fr_70px_70px_70px_60px] px-3 mb-[5px]">
          {["#","PLAYER","TOTAL","PRED","SQUAD","TREND"].map((h, i) => (
            <div key={h} className={["font-['Barlow_Condensed'] text-[9px] font-bold tracking-[1.5px] text-[var(--muted)] py-[5px]", i >= 2 ? "text-right" : ""].join(" ")}>
              {h}
            </div>
          ))}
        </div>

        {/* Rows */}
        {MOCK_ROWS.map((row) => (
          <div
            key={row.rank}
            className={[
              "grid grid-cols-[42px_1fr_70px_70px_70px_60px] bg-[var(--card-bg)] border rounded-[9px] px-3 mb-[5px] items-center min-h-[58px] cursor-pointer transition-all duration-150 hover:border-[var(--bhi)] hover:translate-x-[2px]",
              row.name === "YOU" ? "border-[rgba(240,180,41,.38)] bg-[linear-gradient(90deg,rgba(240,180,41,.05),var(--card-bg)_40%)]" : "border-[var(--border)]",
            ].join(" ")}
          >
            <div className="flex items-center justify-center">
              {MEDAL[row.rank] ? (
                <span className="text-[16px]">{MEDAL[row.rank]}</span>
              ) : (
                <span className="font-['Barlow_Condensed'] text-[13px] text-[var(--muted)]">{row.rank}</span>
              )}
            </div>

            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-[14px] flex-shrink-0">
                {row.name === "YOU" ? "👤" : row.name[0]}
              </div>
              <div className="min-w-0">
                <div className="font-['Barlow_Condensed'] text-[13px] font-bold truncate">{row.name}</div>
              </div>
            </div>

            <div className="text-right font-['Bebas_Neue'] text-[16px] text-[var(--gold)]">{row.total}</div>
            <div className="text-right font-['Bebas_Neue'] text-[16px] text-[var(--blue)]">{row.pred}</div>
            <div className="text-right font-['Bebas_Neue'] text-[16px] text-[var(--green)]">{row.squad}</div>
            <div className="flex justify-end">
              <span className={["font-['Barlow_Condensed'] text-[11px] font-bold flex items-center gap-[2px]", row.trend > 0 ? "text-[var(--green)]" : row.trend < 0 ? "text-[var(--red)]" : "text-[var(--muted)]"].join(" ")}>
                {row.trend > 0 ? `▲${row.trend}` : row.trend < 0 ? `▼${Math.abs(row.trend)}` : "—"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
