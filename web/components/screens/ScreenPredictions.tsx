"use client";

import { useState, useEffect } from "react";
import type { MatchDTO } from "@/app/api/matches/route";

interface Props {
  visible: boolean;
  onPointsEarned: (pts: number) => void;
}

type Winner = "home" | "draw" | "away" | null;

interface PredState {
  winner: Winner;
  homeScore: number;
  awayScore: number;
  firstGoal: "home" | "away" | "none" | null;
}

function emptyPred(): PredState {
  return { winner: null, homeScore: 0, awayScore: 0, firstGoal: null };
}

function calcPotential(pred: PredState) {
  let pts = 0;
  if (pred.winner) pts += 5;
  if (pred.winner && (pred.homeScore > 0 || pred.awayScore > 0)) pts += 10;
  if (pred.firstGoal) pts += 7;
  const filled = [pred.winner, pred.homeScore > 0 || pred.awayScore > 0, pred.firstGoal].filter(Boolean).length;
  if (filled === 3) pts += 5;
  return { pts, filled };
}

const PACK_LABELS = ["—", "BRONZE PACK · 2 CARDS", "SILVER PACK · 3 CARDS", "GOLD PACK · 4 CARDS"];
const PACK_CARD_COUNT = [0, 2, 3, 4];

/** 3-letter uppercase country code badge from a team name */
function code(name: string) {
  return name.replace(/[^a-zA-Z]/g, "").slice(0, 3).toUpperCase();
}

function CodeBadge({ name }: { name: string }) {
  return (
    <span className="font-['Bebas_Neue'] text-[12px] tracking-[1px] px-[7px] py-[2px] rounded-[4px]
                     bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] leading-none">
      {code(name)}
    </span>
  );
}

export default function ScreenPredictions({ visible, onPointsEarned }: Props) {
  const [matches, setMatches] = useState<MatchDTO[]>([]);
  const [preds, setPreds] = useState<PredState[]>([]);
  const [open, setOpen] = useState<number | null>(0);
  const [locked, setLocked] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!visible) return;
    fetch("/api/matches")
      .then((r) => r.json())
      .then((data: MatchDTO[]) => {
        setMatches(data.slice(0, 4));
        setPreds(data.slice(0, 4).map(emptyPred));
      })
      .catch(() => {
        // Fallback to static demo data when API key not configured
        const demo: MatchDTO[] = [
          { id: 1, date: new Date().toISOString(), status: "NS", elapsed: null, round: "Group Stage - 1", venue: "MetLife Stadium, East Rutherford", home: { id: 1, name: "Germany", logo: "" }, away: { id: 2, name: "Japan", logo: "" }, score: { home: null, away: null } },
          { id: 2, date: new Date().toISOString(), status: "NS", elapsed: null, round: "Group Stage - 1", venue: "SoFi Stadium, Inglewood", home: { id: 3, name: "Brazil", logo: "" }, away: { id: 4, name: "Mexico", logo: "" }, score: { home: null, away: null } },
        ];
        setMatches(demo);
        setPreds(demo.map(emptyPred));
      });
  }, [visible]);

  function setPred(i: number, update: Partial<PredState>) {
    setPreds((prev) => prev.map((p, idx) => idx === i ? { ...p, ...update } : p));
  }

  const totalFilled = preds.reduce((acc, p) => acc + (p.winner ? 1 : 0), 0);
  const { pts: potential, filled } = preds[0] ? calcPotential(preds[0]) : { pts: 0, filled: 0 };

  function lockIn() {
    setLocked(true);
    setShowModal(true);
    onPointsEarned(potential);
  }

  return (
    <div
      className={["absolute inset-0 overflow-y-auto overflow-x-hidden", visible ? "block screen-in" : "hidden"].join(" ")}
      style={{ paddingBottom: "var(--nav-h)" }}
    >
      <div className="max-w-[720px] mx-auto px-4 py-5 min-h-full flex flex-col">

        {/* Pack preview */}
        <div className="font-['Barlow_Condensed'] text-[10px] font-bold tracking-[3px] text-[var(--muted)] mb-3 flex items-center gap-[10px]">
          Potential Reward
          <span className="flex-1 h-px bg-[var(--border)]" />
        </div>

        <div
          className="glass rounded-[12px] p-4 mb-4 flex items-center gap-[14px] relative overflow-hidden"
          style={{ boxShadow: potential > 0 ? "0 0 24px rgba(240,180,41,0.12)" : undefined }}
        >
          {/* Animated reward glow + icon */}
          <div className="relative flex-shrink-0">
            <div
              className="absolute inset-[-12px] rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle,rgba(240,180,41,.25),transparent 70%)", animation: "goldPulse 2.6s ease-in-out infinite" }}
            />
            <span className="relative text-[40px] block" style={{ animation: "bob 2.8s ease-in-out infinite" }}>📦</span>
          </div>

          <div className="flex-1">
            <div className="font-['Bebas_Neue'] text-[18px] tracking-[2px] text-[var(--gold)]">
              {PACK_LABELS[Math.min(filled, 3)]}
            </div>
            <div className="font-['Barlow_Condensed'] text-[11px] text-[var(--muted)] mt-[2px]">
              {potential > 0 ? `${potential} potential points this match` : "Predict correctly to earn card packs"}
            </div>
          </div>

          <div className="text-right flex-shrink-0">
            <div className="font-['Bebas_Neue'] text-[40px] leading-none text-[var(--gold)]">
              {PACK_CARD_COUNT[Math.min(filled, 3)] || "—"}
            </div>
            <div className="font-['Barlow_Condensed'] text-[9px] text-[var(--muted)] tracking-[1px]">CARDS</div>
          </div>
        </div>

        {/* Section label */}
        <div className="font-['Barlow_Condensed'] text-[10px] font-bold tracking-[3px] text-[var(--muted)] mb-3 flex items-center gap-[10px]">
          Today&apos;s Matches
          <span className="flex-1 h-px bg-[var(--border)]" />
        </div>

        {/* Match cards */}
        {matches.map((match, i) => {
          const pred = preds[i] ?? emptyPred();
          const isOpen = open === i;
          const status = match.status;
          const isLive = ["1H","2H","ET","BT","P","LIVE"].includes(status);
          const isDone = ["FT","AET","PEN"].includes(status);

          return (
            <div
              key={match.id}
              className={[
                "bg-[var(--card-bg)] border rounded-[12px] mb-[10px] overflow-hidden transition-colors duration-200",
                isOpen ? "border-[var(--bhi)]" : isDone ? "border-[var(--green)]" : "border-[var(--border)]",
                (isLive || isDone) ? "opacity-60" : "",
              ].join(" ")}
            >
              {/* Head */}
              <div
                className="flex items-center justify-between px-4 pt-3 pb-2 cursor-pointer"
                onClick={() => !isLive && !isDone && setOpen(isOpen ? null : i)}
              >
                <div className="flex flex-col gap-[2px]">
                  <span className="font-['Barlow_Condensed'] text-[10px] font-bold tracking-[2px] text-[var(--muted)]">
                    {match.round.replace("Group Stage - ", "GROUP ")}
                  </span>
                  <span className="font-['Barlow_Condensed'] text-[12px] text-[var(--muted)]">
                    {isLive ? (
                      <span className="flex items-center gap-[5px]">
                        <span className="w-[6px] h-[6px] rounded-full bg-[var(--red)] inline-block" style={{ animation: "livePulse 1.2s infinite" }} />
                        {match.elapsed}&apos;
                      </span>
                    ) : isDone ? "Completed" : new Date(match.date).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>

                {(() => {
                  const earned = isDone ? (pred.winner ? 12 : 0) : 0;
                  const hasPts = earned > 0;
                  return (
                    <span
                      className={[
                        "font-['Barlow_Condensed'] text-[10px] font-bold tracking-[1.5px] px-[9px] py-[3px] rounded-[3px] inline-flex items-center gap-[4px]",
                        isLive ? "bg-[rgba(231,76,60,.15)] text-[var(--red)] border border-[rgba(231,76,60,.3)]"
                              : isDone
                                ? hasPts
                                  ? "text-[var(--green)] border border-[rgba(46,204,113,.4)] bg-[rgba(46,204,113,.15)] shadow-[0_0_12px_rgba(46,204,113,0.45)]"
                                  : "text-[var(--muted)] border border-[var(--border)] bg-[var(--surface)]"
                              : "bg-[rgba(74,144,226,.15)] text-[var(--blue)] border border-[rgba(74,144,226,.3)]",
                      ].join(" ")}
                    >
                      {isLive && (
                        <span className="w-[5px] h-[5px] rounded-full bg-[var(--red)]" style={{ animation: "livePulse 1.2s infinite" }} />
                      )}
                      {isLive ? "LIVE" : isDone ? `+${earned} PTS` : "OPEN"}
                    </span>
                  );
                })()}
              </div>

              {/* Teams row */}
              {(() => {
                const hs = match.score.home ?? 0;
                const as = match.score.away ?? 0;
                const showScore = isLive || isDone;
                const homeWin = showScore && hs > as;
                const awayWin = showScore && as > hs;
                const scoreColor = (win: boolean) =>
                  !showScore ? "var(--text)" : win ? "var(--gold)" : "var(--muted)";
                return (
                  <div className="flex items-center justify-between px-4 pb-3">
                    {/* Home */}
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <CodeBadge name={match.home.name} />
                      <div className="font-['Bebas_Neue'] text-[18px] tracking-[1px] truncate">{match.home.name}</div>
                    </div>

                    {/* Score / VS */}
                    <div className="flex items-center justify-center px-[10px] min-w-[64px] gap-[6px]">
                      {showScore ? (
                        <>
                          <span className="font-['Bebas_Neue'] text-[26px] leading-none" style={{ color: scoreColor(homeWin) }}>{hs}</span>
                          <span className="font-['Bebas_Neue'] text-[18px] text-[var(--muted)]">—</span>
                          <span className="font-['Bebas_Neue'] text-[26px] leading-none" style={{ color: scoreColor(awayWin) }}>{as}</span>
                        </>
                      ) : (
                        <span className="font-['Bebas_Neue'] text-[12px] text-[var(--muted)] tracking-[2px]">VS</span>
                      )}
                    </div>

                    {/* Away */}
                    <div className="flex items-center gap-2 flex-1 flex-row-reverse min-w-0">
                      <CodeBadge name={match.away.name} />
                      <div className="font-['Bebas_Neue'] text-[18px] tracking-[1px] truncate text-right">{match.away.name}</div>
                    </div>
                  </div>
                );
              })()}

              {/* Prediction body */}
              {isOpen && !isLive && !isDone && (
                <div className="border-t border-[var(--border)] px-4 py-3 flex flex-col gap-3">
                  {/* Winner */}
                  <div className="flex flex-col gap-[7px]">
                    <div className="flex items-center justify-between font-['Barlow_Condensed'] text-[10px] font-bold tracking-[2px] text-[var(--muted)]">
                      Winner
                      <span className="bg-[rgba(240,180,41,.12)] text-[var(--gold)] text-[9px] px-[7px] py-[2px] rounded-[3px] border border-[rgba(240,180,41,.25)]">+5 pts</span>
                    </div>
                    <div className="flex gap-[7px]">
                      {(["home", "draw", "away"] as const).map((w) => (
                        <button
                          key={w}
                          onClick={() => setPred(i, { winner: w })}
                          className={[
                            "flex-1 py-[9px] px-1 rounded-[7px] cursor-pointer font-['Barlow_Condensed'] text-[12px] font-semibold text-center flex flex-col items-center gap-[2px] transition-all duration-150",
                            pred.winner === w
                              ? "border-[1.5px] border-[var(--blue)] bg-[rgba(74,144,226,.12)]"
                              : "border-[1.5px] border-[var(--border)] bg-[var(--surface)] hover:border-[var(--bhi)]",
                          ].join(" ")}
                        >
                          <span className="text-[16px]">{w === "home" ? "🏠" : w === "draw" ? "🤝" : "✈️"}</span>
                          <span className="text-[11px]">{w === "home" ? match.home.name.slice(0, 3).toUpperCase() : w === "draw" ? "DRAW" : match.away.name.slice(0, 3).toUpperCase()}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Score picker */}
                  <div className="flex flex-col gap-[7px]">
                    <div className="flex items-center justify-between font-['Barlow_Condensed'] text-[10px] font-bold tracking-[2px] text-[var(--muted)]">
                      Exact Score
                      <span className="bg-[rgba(240,180,41,.12)] text-[var(--gold)] text-[9px] px-[7px] py-[2px] rounded-[3px] border border-[rgba(240,180,41,.25)]">+10 pts</span>
                    </div>
                    <div className="flex items-center gap-2 justify-center">
                      <span className="font-['Barlow_Condensed'] text-[11px] text-[var(--muted)] min-w-[56px] text-center">{match.home.name.slice(0,3)}</span>
                      {(["homeScore", "awayScore"] as const).map((key, si) => (
                        <>
                          {si === 1 && <span className="font-['Bebas_Neue'] text-[20px] text-[var(--muted)] px-1" key="dash">—</span>}
                          <div key={key} className="flex items-center">
                            <button
                              className="w-[30px] h-[30px] bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] text-[14px] flex items-center justify-center cursor-pointer rounded-l-[6px] hover:bg-[#1a2540]"
                              onClick={() => setPred(i, { [key]: Math.max(0, pred[key] - 1) })}
                            >−</button>
                            <div className="w-[38px] h-[30px] bg-[var(--surface)] border-t border-b border-[var(--border)] flex items-center justify-center font-['Bebas_Neue'] text-[20px] text-[var(--gold)]">
                              {pred[key]}
                            </div>
                            <button
                              className="w-[30px] h-[30px] bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] text-[14px] flex items-center justify-center cursor-pointer rounded-r-[6px] hover:bg-[#1a2540]"
                              onClick={() => setPred(i, { [key]: pred[key] + 1 })}
                            >+</button>
                          </div>
                        </>
                      ))}
                      <span className="font-['Barlow_Condensed'] text-[11px] text-[var(--muted)] min-w-[56px] text-center">{match.away.name.slice(0,3)}</span>
                    </div>
                  </div>

                  {/* First goal */}
                  <div className="flex flex-col gap-[7px]">
                    <div className="flex items-center justify-between font-['Barlow_Condensed'] text-[10px] font-bold tracking-[2px] text-[var(--muted)]">
                      First Goal
                      <span className="bg-[rgba(240,180,41,.12)] text-[var(--gold)] text-[9px] px-[7px] py-[2px] rounded-[3px] border border-[rgba(240,180,41,.25)]">+7 pts</span>
                    </div>
                    <div className="flex gap-[7px]">
                      {(["home", "none", "away"] as const).map((fg) => (
                        <button
                          key={fg}
                          onClick={() => setPred(i, { firstGoal: fg })}
                          className={[
                            "flex-1 py-[9px] px-1 rounded-[7px] cursor-pointer font-['Barlow_Condensed'] text-[12px] font-semibold text-center flex flex-col items-center gap-[2px] transition-all duration-150",
                            pred.firstGoal === fg
                              ? "border-[1.5px] border-[var(--blue)] bg-[rgba(74,144,226,.12)]"
                              : "border-[1.5px] border-[var(--border)] bg-[var(--surface)] hover:border-[var(--bhi)]",
                          ].join(" ")}
                        >
                          <span className="text-[16px]">{fg === "none" ? "🚫" : fg === "home" ? "🏠" : "✈️"}</span>
                          <span className="text-[11px]">{fg === "home" ? match.home.name.slice(0,3).toUpperCase() : fg === "none" ? "NONE" : match.away.name.slice(0,3).toUpperCase()}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Combo bar */}
                  <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[7px] px-3 py-2 flex items-center justify-between">
                    <div className="flex gap-1">
                      {[pred.winner, pred.homeScore > 0 || pred.awayScore > 0, pred.firstGoal].map((done, ci) => (
                        <div
                          key={ci}
                          className="w-6 h-1 rounded-[2px] transition-colors duration-300"
                          style={{ background: done ? "var(--gold)" : "var(--border)" }}
                        />
                      ))}
                    </div>
                    <span className="font-['Barlow_Condensed'] text-[11px] text-[var(--muted)]">Combo bonus</span>
                    <span
                      className={["font-['Barlow_Condensed'] text-[11px] font-bold text-[var(--gold)] transition-opacity duration-300", filled === 3 ? "opacity-100" : "opacity-0"].join(" ")}
                    >
                      +5 pts · Pack upgrade ↑
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Lock bar */}
        <div
          className="sticky bottom-0 px-4 pb-[14px] pt-[10px] pointer-events-none"
          style={{ background: "linear-gradient(to top,rgba(7,9,14,1) 60%,transparent)" }}
        >
          <button
            disabled={totalFilled === 0 || locked}
            onClick={lockIn}
            className={[
              "w-full py-[14px] rounded-[9px] border-none font-['Bebas_Neue'] text-[18px] tracking-[3px] transition-all duration-200 pointer-events-auto",
              totalFilled > 0 && !locked
                ? "cursor-pointer text-black hover:-translate-y-[1px]"
                : "cursor-default text-[var(--muted)] bg-[var(--surface)]",
            ].join(" ")}
            style={totalFilled > 0 && !locked ? {
              background: "linear-gradient(135deg,var(--gold),var(--gold-d))",
              boxShadow: "0 4px 20px rgba(240,180,41,.3)",
            } : {}}
          >
            {locked ? "LOCKED IN ✓" : "LOCK IN PREDICTIONS"}
          </button>
        </div>
      </div>

      {/* Result modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-[300] bg-[rgba(7,9,14,.92)] flex items-center justify-center px-5"
          style={{ animation: "fadeIn .3s ease" }}
        >
          <div className="bg-[var(--card-bg)] border border-[var(--border)] rounded-[18px] p-8 max-w-[360px] w-full text-center">
            <div className="text-[52px] mb-3">🎉</div>
            <div className="font-['Bebas_Neue'] text-[32px] tracking-[3px] mb-[6px]">LOCKED IN!</div>
            <div className="font-['Barlow_Condensed'] text-[14px] text-[var(--muted)] mb-5">Results after the match. Good luck!</div>
            <div className="font-['Bebas_Neue'] text-[50px] text-[var(--gold)] leading-none">+{potential}</div>
            <div className="text-[10px] text-[var(--muted)] tracking-[2px] mb-4">POTENTIAL POINTS</div>
            <div className="inline-flex items-center gap-[7px] bg-[rgba(240,180,41,.1)] border border-[rgba(240,180,41,.3)] px-[18px] py-[9px] rounded-[7px] font-['Barlow_Condensed'] text-[13px] font-bold text-[var(--gold)] mb-6">
              🥇 {PACK_LABELS[Math.min(filled, 3)]}
            </div>
            <br />
            <button
              className="bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-7 py-3 rounded-[7px] cursor-pointer font-['Bebas_Neue'] text-[15px] tracking-[2px] hover:border-[var(--bhi)] transition-colors"
              onClick={() => setShowModal(false)}
            >
              BACK TO MATCHES
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
