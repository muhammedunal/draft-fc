"use client";

import { useState } from "react";

interface CardData {
  type: string;
  name: string;
  flag: string;
  rar: "n1" | "n2" | "n3" | "n4" | "joker";
  ovr: number | string;
  stats: { l: string; v: string | number }[];
  power?: string;
}

const PACK_CARDS: CardData[] = [
  { type: "Country", name: "Brazil",     flag: "🇧🇷", rar: "n2", ovr: 88, stats: [{ l: "ATK", v: 85 }, { l: "DEF", v: 80 }, { l: "MID", v: 84 }] },
  { type: "Country", name: "Argentina",  flag: "🇦🇷", rar: "n3", ovr: 91, stats: [{ l: "ATK", v: 93 }, { l: "DEF", v: 82 }, { l: "MID", v: 90 }], power: "Turnuva Formu" },
  { type: "Country", name: "France",     flag: "🇫🇷", rar: "n1", ovr: 74, stats: [{ l: "ATK", v: 78 }, { l: "DEF", v: 75 }, { l: "MID", v: 76 }] },
  { type: "Country", name: "Spain",      flag: "🇪🇸", rar: "n2", ovr: 83, stats: [{ l: "ATK", v: 82 }, { l: "DEF", v: 84 }, { l: "MID", v: 88 }] },
  { type: "Country", name: "Turkey",     flag: "🇹🇷", rar: "n1", ovr: 68, stats: [{ l: "ATK", v: 65 }, { l: "DEF", v: 70 }, { l: "MID", v: 66 }] },
  { type: "Star",    name: "K. Mbappé",  flag: "⚡",  rar: "n4", ovr: 95, stats: [{ l: "SPD", v: 99 }, { l: "FIN", v: 94 }, { l: "PAS", v: 82 }], power: "Goal Machine" },
  { type: "Star",    name: "V. Jr.",     flag: "🌟",  rar: "n3", ovr: 89, stats: [{ l: "SPD", v: 88 }, { l: "FIN", v: 90 }, { l: "PAS", v: 72 }], power: "Goal Machine" },
  { type: "Star",    name: "Bellingham", flag: "💫",  rar: "n2", ovr: 87, stats: [{ l: "SPD", v: 75 }, { l: "FIN", v: 72 }, { l: "PAS", v: 88 }] },
  { type: "Joker",   name: "Score ×2",   flag: "✨",  rar: "joker", ovr: "2×", stats: [{ l: "TYPE", v: "MULT" }, { l: "EFFECT", v: "ALL" }, { l: "DUR", v: "1 MATCH" }], power: "Score Multiplier" },
];

const RARITY_COLORS: Record<string, string> = {
  n1:    "var(--n1)",
  n2:    "var(--n2)",
  n3:    "var(--n3)",
  n4:    "var(--n4)",
  joker: "var(--njok)",
};

const RARITY_BG: Record<string, string> = {
  n1:    "linear-gradient(160deg,#1a2540,#0d1525)",
  n2:    "linear-gradient(160deg,#0e1e3a,#0a1528)",
  n3:    "linear-gradient(160deg,#2a1e00,#1a1400)",
  n4:    "linear-gradient(160deg,#2a0a0a,#1a0505)",
  joker: "linear-gradient(160deg,#1a0a2a,#0f0718)",
};

function FlipCard({ card, delay }: { card: CardData; delay: number }) {
  const [flipped, setFlipped] = useState(false);
  const color = RARITY_COLORS[card.rar];

  return (
    <div
      className="w-[130px] h-[182px] cursor-pointer"
      style={{ perspective: 700 }}
      onClick={() => setFlipped(true)}
    >
      <div
        className="relative w-full h-full transition-transform duration-[650ms]"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          transitionTimingFunction: "cubic-bezier(.4,0,.2,1)",
          animationDelay: `${delay}ms`,
        }}
      >
        {/* Back */}
        <div
          className="absolute inset-0 rounded-[10px] flex items-center justify-center text-[28px] opacity-40"
          style={{ backfaceVisibility: "hidden", background: RARITY_BG.n1, border: `2px solid var(--border)` }}
        >
          ⚽
        </div>

        {/* Front */}
        <div
          className="absolute inset-0 rounded-[10px] flex flex-col overflow-hidden"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            border: `2px solid ${color}`,
            background: RARITY_BG[card.rar],
          }}
        >
          {/* Rarity bar */}
          <div
            className="h-[4px] flex-shrink-0"
            style={{ background: color }}
          />

          {/* Flag area */}
          <div className="flex-1 flex items-center justify-center text-[44px] relative">
            <span className="absolute top-[6px] left-[6px] font-['Bebas_Neue'] text-[18px] leading-none" style={{ color }}>
              {card.ovr}
            </span>
            <span
              className="absolute top-[6px] right-[6px] font-['Barlow_Condensed'] text-[8px] font-bold tracking-[1px] px-[5px] py-[2px] rounded-[2px]"
              style={{ background: color, color: card.rar === "n2" || card.rar === "n4" || card.rar === "joker" ? "#fff" : "#000" }}
            >
              {card.type.toUpperCase()}
            </span>
            {card.flag}
            {card.power && (
              <div className="absolute bottom-[38px] left-0 right-0 text-center text-[8px] font-semibold text-[var(--gold)] tracking-[.5px]">
                ✦ {card.power}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="px-[8px] pb-[8px] pt-[6px] border-t border-white/[.06]">
            <div className="font-['Barlow_Condensed'] text-[11px] font-bold truncate mb-[3px]">{card.name}</div>
            <div className="flex gap-[4px]">
              {card.stats.map((s) => (
                <div key={s.l} className="flex-1 text-center">
                  <span className="font-['Bebas_Neue'] text-[13px] block leading-none" style={{ color: ["n3", "n4"].includes(card.rar) ? "var(--gold)" : undefined }}>
                    {s.v}
                  </span>
                  <span className="text-[7px] text-[var(--muted)] tracking-[.5px]">{s.l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface Props {
  visible: boolean;
}

export default function ScreenPack({ visible }: Props) {
  const [opened, setOpened] = useState(false);

  return (
    <div
      className={[
        "absolute inset-0 overflow-y-auto overflow-x-hidden",
        visible ? "block screen-in" : "hidden",
      ].join(" ")}
      style={{ background: "var(--bg)", paddingBottom: "var(--nav-h)" }}
    >
      {/* Overhead pitch line backdrop */}
      <div className="field-bg" />

      <div className="relative min-h-[calc(100dvh-50px-var(--nav-h))] flex flex-col items-center justify-center px-6 py-6">

        {!opened ? (
          /* ── Intro ── */
          <div className="text-center">
            <div
              className="inline-flex items-center gap-2 text-[12px] font-['Bebas_Neue'] tracking-[3px] px-4 py-[5px] rounded-[2px] mb-6 text-black"
              style={{ background: "linear-gradient(135deg,var(--gold),var(--gold-d))" }}
            >
              ⚽ FIFA WORLD CUP 2026
            </div>

            <div
              className="font-['Bebas_Neue'] leading-[.9] tracking-[4px] mb-[6px] block"
              style={{
                fontSize: "clamp(48px,10vw,80px)",
                background: "linear-gradient(180deg,#fff,#8ab4f8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              WELCOME
            </div>

            <div className="font-['Barlow_Condensed'] text-[16px] font-bold text-[var(--gold)] tracking-[8px] mb-10
                            drop-shadow-[0_0_12px_rgba(240,180,41,0.4)]">
              YOUR PACK AWAITS
            </div>

            {/* Pack visual */}
            <div
              className="w-[140px] h-[196px] mx-auto mb-9 relative cursor-pointer hover:-translate-y-[6px] hover:scale-[1.03] transition-transform duration-300"
              onClick={() => setOpened(true)}
            >
              {/* Layered animated gold glow */}
              <div
                className="absolute inset-[-40px] rounded-full pointer-events-none"
                style={{ background: "radial-gradient(ellipse at center,rgba(245,200,66,.28),transparent 68%)", animation: "goldPulse 2.4s ease-in-out infinite" }}
              />
              <div
                className="absolute inset-[-10px] rounded-full pointer-events-none"
                style={{ background: "radial-gradient(ellipse at center,rgba(138,180,248,.18),transparent 70%)", animation: "goldPulse 3.2s ease-in-out infinite reverse" }}
              />
              <div
                className="w-full h-full rounded-[12px] flex flex-col items-center justify-center gap-[6px] overflow-hidden relative"
                style={{
                  background: "linear-gradient(145deg,#1a2540,#0d1525)",
                  border: "2px solid var(--gold)",
                  boxShadow: "0 0 40px rgba(245,200,66,.25),0 20px 60px rgba(0,0,0,.5)",
                }}
              >
                <span className="text-[44px] relative z-10" style={{ animation: "bob 2.6s ease-in-out infinite" }}>🎁</span>
                <span className="font-['Bebas_Neue'] text-[20px] tracking-[3px] text-[var(--gold)] relative z-10">WELCOME</span>
                <span className="font-['Barlow_Condensed'] text-[11px] text-[var(--muted)] tracking-[2px] relative z-10">9 CARDS · ONE TIME</span>
              </div>
            </div>

            {/* Gradient-border OPEN PACK button */}
            <button
              className="group relative font-['Bebas_Neue'] text-[20px] tracking-[4px] px-12 py-[14px] rounded-[6px]
                         border-none cursor-pointer text-black mb-6 transition-all duration-200
                         hover:-translate-y-[2px] hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg,var(--gold),var(--gold-d))",
                boxShadow: "0 4px 24px rgba(245,200,66,.35), inset 0 0 0 1.5px rgba(255,255,255,0.25)",
              }}
              onClick={() => setOpened(true)}
            >
              OPEN PACK
            </button>

            {/* Colour-coded contents */}
            <div className="flex gap-5 text-[12px] font-['Barlow_Condensed'] font-semibold tracking-[1px]">
              <span className="flex items-center gap-[5px] text-white">
                <span className="w-[10px] h-[10px] rounded-sm bg-white inline-block" /> 5 Country
              </span>
              <span className="flex items-center gap-[5px] text-[var(--gold)]">
                ⭐ 3 Star Player
              </span>
              <span className="flex items-center gap-[5px]" style={{ color: "var(--njok)" }}>
                🃏 1 Joker
              </span>
            </div>
          </div>
        ) : (
          /* ── Reveal ── */
          <div className="flex flex-col items-center w-full max-w-[680px]">
            <div className="font-['Bebas_Neue'] text-[13px] tracking-[6px] text-[var(--gold)] mb-6">
              YOUR CARDS
            </div>

            <div className="flex flex-wrap gap-3 justify-center mb-8">
              {PACK_CARDS.map((card, i) => (
                <FlipCard key={i} card={card} delay={i * 80} />
              ))}
            </div>

            <div className="flex gap-[10px] flex-wrap justify-center">
              <button
                className="font-['Bebas_Neue'] text-[16px] tracking-[3px] px-8 py-3 rounded border-none cursor-pointer text-black transition-all duration-200 hover:-translate-y-[2px]"
                style={{ background: "linear-gradient(135deg,var(--gold),var(--gold-d))", boxShadow: "0 4px 20px rgba(245,200,66,.3)" }}
              >
                FLIP ALL
              </button>
              <button
                className="font-['Bebas_Neue'] text-[16px] tracking-[3px] px-8 py-3 rounded cursor-pointer text-[var(--text)] transition-all duration-200 hover:border-[var(--muted)]"
                style={{ background: "transparent", border: "1.5px solid var(--border)" }}
                onClick={() => setOpened(false)}
              >
                AGAIN
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
