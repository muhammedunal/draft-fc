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
  { type: "Joker",   name: "Score ×2",   flag: "✨",  rar: "joker", ovr: "2×", stats: [{ l: "TYPE", v: "MULT" }, { l: "EFFECT", v: "ALL" }, { l: "DUR", v: "1M" }], power: "Multiplier" },
];

const RARITY_COLORS: Record<string, string> = {
  n1:    "var(--n1)",
  n2:    "var(--n2)",
  n3:    "var(--n3)",
  n4:    "var(--n4)",
  joker: "var(--njok)",
};

const RARITY_BG: Record<string, string> = {
  n1:    "linear-gradient(160deg,#171f30,#0d1420)",
  n2:    "linear-gradient(160deg,#0e2040,#091530)",
  n3:    "linear-gradient(160deg,#2a1e00,#181200)",
  n4:    "linear-gradient(160deg,#2a0808,#160303)",
  joker: "linear-gradient(160deg,#1e0830,#0f0520)",
};

const RARITY_LABEL: Record<string, string> = {
  n1: "STANDARD", n2: "RARE", n3: "EPIC", n4: "LEGENDARY", joker: "JOKER"
};

function FlipCard({ card, delay }: { card: CardData; delay: number }) {
  const [flipped, setFlipped] = useState(false);
  const color = RARITY_COLORS[card.rar];

  return (
    <div
      className="w-[130px] h-[186px] cursor-pointer"
      style={{ perspective: 800 }}
      onClick={() => setFlipped(true)}
    >
      <div
        className="relative w-full h-full"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          transition: "transform 700ms cubic-bezier(.4,0,.2,1)",
          animationDelay: `${delay}ms`,
        }}
      >
        {/* Card Back */}
        <div
          className="absolute inset-0 rounded-[12px] flex items-center justify-center"
          style={{
            backfaceVisibility: "hidden",
            background: "linear-gradient(160deg,#0f1928,#07090e)",
            border: "1.5px solid var(--border)",
          }}
        >
          <div className="flex flex-col items-center gap-2 opacity-30">
            <span className="font-['Bebas_Neue'] text-[15px] tracking-[4px] text-white">DRAFT FC</span>
            <div className="w-[40px] h-px bg-[var(--border)]" />
            <span className="text-[24px]">⚽</span>
          </div>
        </div>

        {/* Card Front */}
        <div
          className="absolute inset-0 rounded-[12px] flex flex-col overflow-hidden"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            border: `1.5px solid ${color}`,
            background: RARITY_BG[card.rar],
            boxShadow: card.rar === "n4" ? `0 0 20px ${color}40` : card.rar === "n3" ? `0 0 14px ${color}30` : undefined,
          }}
        >
          {/* Top rarity bar */}
          <div className="h-[3px] flex-shrink-0" style={{ background: `linear-gradient(90deg,transparent,${color},transparent)` }} />

          {/* Header */}
          <div className="flex items-center justify-between px-[8px] pt-[6px] pb-[4px]">
            <span
              className="font-['Bebas_Neue'] text-[22px] leading-none"
              style={{ color }}
            >
              {card.ovr}
            </span>
            <span
              className="font-['Barlow_Condensed'] text-[7px] font-bold tracking-[1px] px-[5px] py-[2px] rounded-[2px]"
              style={{ background: `${color}22`, color, border: `1px solid ${color}44` }}
            >
              {RARITY_LABEL[card.rar]}
            </span>
          </div>

          {/* Flag / Icon area */}
          <div className="flex-1 flex flex-col items-center justify-center relative px-2">
            <span className="text-[42px] block">{card.flag}</span>
            {card.power && (
              <div
                className="mt-1 font-['Barlow_Condensed'] text-[8px] font-bold tracking-[.5px] text-center leading-tight px-[6px] py-[2px] rounded-[3px]"
                style={{ color: "var(--gold)", background: "rgba(240,180,41,0.1)", border: "1px solid rgba(240,180,41,0.2)" }}
              >
                ✦ {card.power}
              </div>
            )}
          </div>

          {/* Info footer */}
          <div className="px-[8px] pb-[8px] pt-[5px]" style={{ borderTop: `1px solid ${color}18` }}>
            <div className="font-['Barlow_Condensed'] text-[11px] font-bold truncate mb-[4px] leading-none">
              {card.name}
            </div>
            <div className="flex gap-[3px]">
              {card.stats.map((s) => (
                <div key={s.l} className="flex-1 text-center bg-black/20 rounded-[3px] py-[2px]">
                  <span
                    className="font-['Bebas_Neue'] text-[12px] block leading-none"
                    style={{ color: ["n3", "n4", "joker"].includes(card.rar) ? "var(--gold)" : "var(--text)" }}
                  >
                    {s.v}
                  </span>
                  <span className="text-[6px] text-[var(--muted)] tracking-[.5px] leading-none">{s.l}</span>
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
      <div className="field-bg" />

      <div className="relative min-h-[calc(100dvh-52px-var(--nav-h))] flex flex-col items-center justify-center px-6 py-6">

        {!opened ? (
          /* ── Intro ── */
          <div className="text-center" style={{ animation: "screenIn .4s ease" }}>

            <div
              className="inline-flex items-center gap-2 font-['Barlow_Condensed'] text-[9px] font-bold tracking-[3px] px-4 py-[5px] rounded-[3px] mb-7 text-black"
              style={{ background: "linear-gradient(135deg,var(--gold),var(--gold-d))" }}
            >
              ⚽ FIFA WORLD CUP 2026
            </div>

            <div
              className="font-['Bebas_Neue'] leading-[.88] tracking-[4px] mb-[8px] block"
              style={{
                fontSize: "clamp(52px,11vw,84px)",
                background: "linear-gradient(180deg,#ffffff 30%,rgba(255,255,255,0.5) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              WELCOME
            </div>

            <div
              className="font-['Barlow_Condensed'] text-[14px] font-bold tracking-[8px] mb-10"
              style={{
                color: "var(--gold)",
                textShadow: "0 0 20px rgba(240,180,41,0.5)",
              }}
            >
              YOUR PACK AWAITS
            </div>

            {/* Pack visual */}
            <div
              className="w-[148px] h-[208px] mx-auto mb-9 relative cursor-pointer transition-transform duration-300 hover:-translate-y-[8px] hover:scale-[1.04]"
              onClick={() => setOpened(true)}
            >
              <div
                className="absolute rounded-full pointer-events-none"
                style={{
                  inset: -50,
                  background: "radial-gradient(ellipse at center,rgba(245,200,66,.22),transparent 65%)",
                  animation: "goldPulse 2.6s ease-in-out infinite",
                }}
              />
              <div
                className="w-full h-full rounded-[14px] flex flex-col items-center justify-center gap-[8px] overflow-hidden relative"
                style={{
                  background: "linear-gradient(145deg,#141f38,#09111e)",
                  border: "1.5px solid var(--gold)",
                  boxShadow: "0 0 50px rgba(245,200,66,.2), 0 24px 64px rgba(0,0,0,.6)",
                }}
              >
                {/* Diagonal shimmer */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-20"
                  style={{
                    background: "linear-gradient(135deg,transparent 40%,rgba(240,180,41,0.3) 50%,transparent 60%)",
                    backgroundSize: "200% 200%",
                    animation: "shimmer 3s linear infinite",
                  }}
                />
                <span className="text-[48px] relative z-10" style={{ animation: "bob 2.8s ease-in-out infinite" }}>🎁</span>
                <span
                  className="font-['Bebas_Neue'] text-[22px] tracking-[4px] relative z-10"
                  style={{ color: "var(--gold)" }}
                >
                  WELCOME
                </span>
                <span className="font-['Barlow_Condensed'] text-[10px] text-[var(--muted)] tracking-[2px] relative z-10">
                  9 CARDS · ONE TIME
                </span>
              </div>
            </div>

            {/* CTA button */}
            <button
              className="font-['Bebas_Neue'] text-[20px] tracking-[4px] px-14 py-[15px] rounded-[8px] border-none cursor-pointer text-black mb-6 transition-all duration-200 hover:-translate-y-[2px] hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg,var(--gold),var(--gold-d))",
                boxShadow: "0 6px 28px rgba(245,200,66,.35)",
              }}
              onClick={() => setOpened(true)}
            >
              OPEN PACK
            </button>

            {/* Contents legend */}
            <div className="flex gap-5 text-[11px] font-['Barlow_Condensed'] font-semibold tracking-[1px] justify-center">
              <span className="flex items-center gap-[5px] text-white">
                <span className="w-[8px] h-[8px] rounded-[2px] bg-white inline-block" /> 5 Country
              </span>
              <span className="flex items-center gap-[5px]" style={{ color: "var(--gold)" }}>
                ⭐ 3 Star
              </span>
              <span className="flex items-center gap-[5px]" style={{ color: "var(--njok)" }}>
                🃏 1 Joker
              </span>
            </div>
          </div>
        ) : (
          /* ── Reveal ── */
          <div className="flex flex-col items-center w-full max-w-[700px]">
            <div
              className="font-['Bebas_Neue'] text-[12px] tracking-[6px] mb-6"
              style={{ color: "var(--gold)" }}
            >
              YOUR CARDS
            </div>

            <div className="flex flex-wrap gap-[10px] justify-center mb-8">
              {PACK_CARDS.map((card, i) => (
                <div
                  key={i}
                  style={{ animation: `cardReveal .4s ease both`, animationDelay: `${i * 60}ms` }}
                >
                  <FlipCard card={card} delay={i * 80} />
                </div>
              ))}
            </div>

            <div className="flex gap-[10px] flex-wrap justify-center">
              <button
                className="font-['Bebas_Neue'] text-[16px] tracking-[3px] px-8 py-[12px] rounded-[7px] border-none cursor-pointer text-black transition-all duration-200 hover:-translate-y-[2px]"
                style={{
                  background: "linear-gradient(135deg,var(--gold),var(--gold-d))",
                  boxShadow: "0 4px 20px rgba(245,200,66,.3)",
                }}
              >
                FLIP ALL
              </button>
              <button
                className="font-['Bebas_Neue'] text-[16px] tracking-[3px] px-8 py-[12px] rounded-[7px] cursor-pointer text-[var(--text)] transition-all duration-200 hover:border-[var(--muted)]"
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
