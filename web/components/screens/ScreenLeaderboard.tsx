interface Props {
  visible: boolean;
  username: string;
}

const BASE_ROWS = [
  { rank: 1, name: "Messi Fan 99", pred: 180, squad: 210, total: 390, trend: +2 },
  { rank: 2, name: "Ronaldo7",     pred: 165, squad: 198, total: 363, trend: -1 },
  { rank: 3, name: "TacticsGuru",  pred: 155, squad: 190, total: 345, trend: 0  },
  { rank: 4, name: "__YOU__",      pred: 112, squad: 135, total: 247, trend: +1 },
  { rank: 5, name: "GoalMachine",  pred: 140, squad: 102, total: 242, trend: -2 },
];

const MEDAL: Record<number, string> = { 1: "🥇", 2: "🥈", 3: "🥉" };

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
      className="font-['Barlow_Condensed'] text-[11px] font-bold flex items-center gap-[2px]"
      style={{ color: value > 0 ? "var(--green)" : value < 0 ? "var(--red)" : "var(--muted)" }}
    >
      {value > 0 ? `▲${value}` : value < 0 ? `▼${Math.abs(value)}` : "—"}
    </span>
  );
}

export default function ScreenLeaderboard({ visible, username }: Props) {
  const MOCK_ROWS = BASE_ROWS.map((r) => ({
    ...r,
    name: r.name === "__YOU__" ? username : r.name,
  }));

  return (
    <div
      className={["absolute inset-0 overflow-y-auto", visible ? "block screen-in" : "hidden"].join(" ")}
      style={{ paddingBottom: "var(--nav-h)" }}
    >
      <div className="max-w-[720px] mx-auto px-4 py-5">

        {/* Page title */}
        <div className="flex items-center gap-3 mb-4">
          <div>
            <h2 className="font-['Bebas_Neue'] text-[22px] tracking-[3px] leading-none">LEADERBOARD</h2>
            <p className="font-['Barlow_Condensed'] text-[10px] tracking-[2px] text-[var(--muted)] mt-[2px]">GROUP STAGE · MATCHDAY 1</p>
          </div>
          <span className="flex-1 h-px bg-[var(--border)]" />
          <span className="font-['Barlow_Condensed'] text-[10px] font-bold text-[var(--muted)] tracking-[1px]">
            {MOCK_ROWS.length} players
          </span>
        </div>

        {/* My rank card */}
        <div
          className="rounded-[13px] p-4 mb-5 flex items-center gap-[14px] relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg,rgba(240,180,41,.1),rgba(74,144,226,.05))",
            border: "1px solid rgba(240,180,41,.25)",
            boxShadow: "0 4px 24px rgba(240,180,41,0.08)",
          }}
        >
          {/* Gold shimmer strip */}
          <div
            className="absolute top-0 left-0 right-0 h-[1px]"
            style={{ background: "linear-gradient(90deg,transparent,rgba(240,180,41,.5),transparent)" }}
          />

          <div
            className="font-['Bebas_Neue'] text-[42px] leading-none min-w-[52px] text-center flex-shrink-0"
            style={{ color: "var(--gold)" }}
          >
            #4
          </div>

          <div className="w-px h-12 bg-[var(--border)] flex-shrink-0" />

          <div className="flex-1 min-w-0">
            <div className="font-['Bebas_Neue'] text-[18px] tracking-[2px] truncate">{username}</div>
            <div className="font-['Barlow_Condensed'] text-[10px] text-[var(--muted)] mt-[2px]">
              Top 3% · 48 matches remaining
            </div>
          </div>

          <div className="flex gap-4 flex-shrink-0">
            {[["112", "PRED"], ["135", "SQUAD"], ["73%", "ACC"]].map(([v, l]) => (
              <div key={l} className="text-center">
                <div className="font-['Bebas_Neue'] text-[19px] leading-none">{v}</div>
                <div className="font-['Barlow_Condensed'] text-[8px] text-[var(--muted)] tracking-[1px] mt-[1px]">{l}</div>
              </div>
            ))}
          </div>

          <div
            className="hidden sm:flex items-center gap-[5px] px-[9px] py-[3px] rounded-[4px] font-['Barlow_Condensed'] text-[10px] font-bold flex-shrink-0"
            style={{
              background: "rgba(240,180,41,.1)",
              border: "1px solid rgba(240,180,41,.25)",
              color: "var(--gold)",
            }}
          >
            🔥 4-win streak
          </div>
        </div>

        {/* Table header */}
        <div
          className="grid grid-cols-[40px_1fr_68px_68px_68px_56px] px-3 mb-[6px] sticky top-0 z-10"
          style={{ background: "rgba(7,9,14,0.9)", backdropFilter: "blur(8px)" }}
        >
          {["#", "PLAYER", "TOTAL", "PRED", "SQUAD", "TREND"].map((h, i) => (
            <div
              key={h}
              className={[
                "font-['Barlow_Condensed'] text-[9px] font-bold tracking-[1.5px] text-[var(--muted)] py-[8px]",
                i >= 2 ? "text-right" : "",
              ].join(" ")}
            >
              {h}
            </div>
          ))}
        </div>

        {/* Rows */}
        {MOCK_ROWS.map((row) => {
          const isMe = row.name === username;
          return (
            <div
              key={row.rank}
              className="grid grid-cols-[40px_1fr_68px_68px_68px_56px] rounded-[10px] px-3 mb-[5px] items-center min-h-[58px] cursor-pointer transition-all duration-150 hover:translate-x-[1px]"
              style={
                isMe
                  ? {
                      background: "rgba(240,180,41,0.07)",
                      border: "1px solid rgba(240,180,41,0.22)",
                      borderLeft: "3px solid var(--gold)",
                    }
                  : {
                      background: "var(--card-bg)",
                      border: "1px solid var(--border)",
                    }
              }
            >
              {/* Rank */}
              <div className="flex items-center justify-center">
                {MEDAL[row.rank] ? (
                  <span className="text-[18px]">{MEDAL[row.rank]}</span>
                ) : (
                  <span className="font-['Bebas_Neue'] text-[15px] text-[var(--muted)]">{row.rank}</span>
                )}
              </div>

              {/* Player */}
              <div className="flex items-center gap-[9px] min-w-0">
                <div
                  className="w-[32px] h-[32px] rounded-full flex items-center justify-center font-['Bebas_Neue'] text-[13px] leading-none flex-shrink-0 border border-white/10"
                  style={{
                    background: isMe ? "linear-gradient(135deg,var(--gold),var(--gold-d))" : avatarBg(row.name),
                    color: isMe ? "#000" : "#fff",
                  }}
                >
                  {row.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="font-['Barlow_Condensed'] text-[13px] font-bold truncate">
                  {row.name}
                </div>
              </div>

              <div className="text-right font-['Bebas_Neue'] text-[17px]" style={{ color: "var(--gold)" }}>
                {row.total}
              </div>
              <div className="text-right font-['Bebas_Neue'] text-[17px]" style={{ color: "var(--blue)" }}>
                {row.pred}
              </div>
              <div className="text-right font-['Bebas_Neue'] text-[17px]" style={{ color: "var(--green)" }}>
                {row.squad}
              </div>
              <div className="flex justify-end">
                <Trend value={row.trend} />
              </div>
            </div>
          );
        })}

        {/* Bottom hint */}
        <p className="font-['Barlow_Condensed'] text-[10px] text-[var(--muted)] text-center mt-4 tracking-[1px]">
          Rankings update after each matchday
        </p>
      </div>
    </div>
  );
}
