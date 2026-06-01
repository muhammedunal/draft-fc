interface Props { visible: boolean }

const MOCK_ROWS = [
  { rank: 1, name: "Messi Fan 99", pred: 180, squad: 210, total: 390, trend: +2 },
  { rank: 2, name: "Ronaldo7",     pred: 165, squad: 198, total: 363, trend: -1 },
  { rank: 3, name: "TacticsGuru",  pred: 155, squad: 190, total: 345, trend: 0  },
  { rank: 4, name: "YOU",          pred: 112, squad: 135, total: 247, trend: +1 },
  { rank: 5, name: "GoalMachine",  pred: 140, squad: 102, total: 242, trend: -2 },
];

const MEDAL: Record<number, string> = { 1: "🥇", 2: "🥈", 3: "🥉" };

// Deterministic avatar colour from a name
const AVATAR_COLORS = [
  "linear-gradient(135deg,#4a90e2,#2a5a9e)",
  "linear-gradient(135deg,#2ecc71,#1a8f4d)",
  "linear-gradient(135deg,#9b59b6,#6b3a82)",
  "linear-gradient(135deg,#e74c3c,#a82c20)",
  "linear-gradient(135deg,#f0b429,#c9920a)",
];
function avatarBg(name: string) {
  const sum = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return AVATAR_COLORS[sum % AVATAR_COLORS.length];
}

function Trend({ value }: { value: number }) {
  return (
    <span
      className="font-['Barlow_Condensed'] text-[12px] font-bold flex items-center gap-[2px]"
      style={{ color: value > 0 ? "var(--green)" : value < 0 ? "var(--red)" : "var(--muted)" }}
    >
      {value > 0 ? `▲ ${value}` : value < 0 ? `▼ ${Math.abs(value)}` : "—"}
    </span>
  );
}

export default function ScreenLeaderboard({ visible }: Props) {
  return (
    <div
      className={["absolute inset-0 overflow-y-auto", visible ? "block screen-in" : "hidden"].join(" ")}
      style={{ paddingBottom: "var(--nav-h)" }}
    >
      <div className="max-w-[720px] mx-auto px-4 py-5">

        {/* My rank card */}
        <div
          className="glass rounded-[13px] p-4 mb-[18px] flex items-center gap-[14px] relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg,rgba(240,180,41,.12),rgba(74,144,226,.07))",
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
          <div className="hidden sm:flex items-center gap-[5px] bg-[rgba(240,180,41,.12)] border border-[rgba(240,180,41,.25)] px-[9px] py-[3px] rounded font-['Barlow_Condensed'] text-[10px] font-bold text-[var(--gold)] flex-shrink-0">
            🔥 4-win streak
          </div>
        </div>

        {/* Sticky table header */}
        <div className="sticky top-0 z-10 grid grid-cols-[42px_1fr_70px_70px_70px_64px] px-3 mb-[5px]
                        bg-[var(--bg)]/90 backdrop-blur-sm">
          {["#","PLAYER","TOTAL","PRED","SQUAD","TREND"].map((h, i) => (
            <div key={h} className={["font-['Barlow_Condensed'] text-[9px] font-bold tracking-[1.5px] text-[var(--muted)] py-[7px]", i >= 2 ? "text-right" : ""].join(" ")}>
              {h}
            </div>
          ))}
        </div>

        {/* Rows */}
        {MOCK_ROWS.map((row) => {
          const isMe = row.name === "YOU";
          return (
            <div
              key={row.rank}
              className={[
                "grid grid-cols-[42px_1fr_70px_70px_70px_64px] rounded-[9px] px-3 mb-[6px] items-center min-h-[60px]",
                "cursor-pointer transition-all duration-150 hover:border-[var(--bhi)] hover:translate-x-[2px]",
                isMe ? "glass" : "bg-[var(--card-bg)] border border-[var(--border)]",
              ].join(" ")}
              style={
                isMe
                  ? {
                      borderLeft: "4px solid var(--gold)",
                      background: "rgba(240,180,41,0.08)",
                    }
                  : undefined
              }
            >
              {/* Rank / medal */}
              <div className="flex items-center justify-center">
                {MEDAL[row.rank] ? (
                  <span className="text-[20px]">{MEDAL[row.rank]}</span>
                ) : (
                  <span className="font-['Bebas_Neue'] text-[16px] text-[var(--muted)]">{row.rank}</span>
                )}
              </div>

              {/* Player */}
              <div className="flex items-center gap-[10px] min-w-0">
                <div
                  className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-[15px]
                             font-['Bebas_Neue'] flex-shrink-0 border border-white/10
                             text-white leading-none"
                  style={{ background: isMe ? "linear-gradient(135deg,var(--gold),var(--gold-d))" : avatarBg(row.name), color: isMe ? "#000" : "#fff" }}
                >
                  {isMe ? "👤" : row.name[0]}
                </div>
                <div className="font-['Barlow_Condensed'] text-[13px] font-bold truncate">{row.name}</div>
              </div>

              <div className="text-right font-['Bebas_Neue'] text-[17px] text-[var(--gold)]">{row.total}</div>
              <div className="text-right font-['Bebas_Neue'] text-[17px] text-[var(--blue)]">{row.pred}</div>
              <div className="text-right font-['Bebas_Neue'] text-[17px] text-[var(--green)]">{row.squad}</div>
              <div className="flex justify-end">
                <Trend value={row.trend} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
