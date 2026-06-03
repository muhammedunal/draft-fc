"use client";

import { useState } from "react";

interface Props {
  onLogin: (username: string) => void;
}

export default function ScreenLogin({ onLogin }: Props) {
  const [username, setUsername] = useState("");
  const [focused, setFocused] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit() {
    const trimmed = username.trim();
    if (!trimmed || trimmed.length < 2) return;
    setSubmitting(true);
    setTimeout(() => onLogin(trimmed), 600);
  }

  const isValid = username.trim().length >= 2;

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center px-6 overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Animated pitch grid backdrop */}
      <div className="field-bg" style={{ opacity: 0.04 }} />

      {/* Radial glow center */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(ellipse at center, rgba(240,180,41,0.07) 0%, transparent 65%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          animation: "goldPulse 4s ease-in-out infinite",
        }}
      />

      {/* Corner accent lines */}
      <div className="absolute top-0 left-0 w-[120px] h-[120px] pointer-events-none opacity-20">
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 40 L0 0 L40 0" stroke="var(--gold)" strokeWidth="1" />
          <path d="M0 80 L0 120 L40 120" stroke="var(--border)" strokeWidth="0.8" />
        </svg>
      </div>
      <div className="absolute top-0 right-0 w-[120px] h-[120px] pointer-events-none opacity-20">
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M120 40 L120 0 L80 0" stroke="var(--gold)" strokeWidth="1" />
          <path d="M120 80 L120 120 L80 120" stroke="var(--border)" strokeWidth="0.8" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[340px] flex flex-col items-center" style={{ animation: "screenIn .5s cubic-bezier(.4,0,.2,1)" }}>

        {/* Badge */}
        <div
          className="flex items-center gap-[6px] font-['Barlow_Condensed'] text-[10px] font-bold tracking-[3px] px-[12px] py-[5px] rounded-[3px] mb-8 text-black"
          style={{ background: "linear-gradient(135deg,var(--gold),var(--gold-d))" }}
        >
          ⚽ FIFA WORLD CUP 2026
        </div>

        {/* Logo */}
        <div className="mb-2 text-center">
          <span
            className="font-['Bebas_Neue'] block leading-none"
            style={{
              fontSize: "clamp(64px,16vw,96px)",
              letterSpacing: "6px",
              background: "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.6) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            DRAFT
          </span>
          <span
            className="font-['Bebas_Neue'] block leading-none"
            style={{
              fontSize: "clamp(32px,8vw,48px)",
              letterSpacing: "16px",
              color: "var(--gold)",
              textShadow: "0 0 40px rgba(240,180,41,0.5)",
              marginTop: "-6px",
            }}
          >
            FC
          </span>
        </div>

        <p className="font-['Barlow_Condensed'] text-[12px] tracking-[4px] text-[var(--muted)] mb-10 text-center">
          COLLECT · PREDICT · COMPETE
        </p>

        {/* Divider */}
        <div className="w-full flex items-center gap-3 mb-7">
          <span className="flex-1 h-px bg-[var(--border)]" />
          <span className="font-['Barlow_Condensed'] text-[9px] tracking-[3px] text-[var(--muted)]">ENTER THE ARENA</span>
          <span className="flex-1 h-px bg-[var(--border)]" />
        </div>

        {/* Input */}
        <div className="w-full mb-3 relative">
          <div
            className="w-full rounded-[10px] relative transition-all duration-300"
            style={{
              background: "var(--surface)",
              border: `1.5px solid ${focused ? "var(--gold)" : "var(--border)"}`,
              boxShadow: focused ? "0 0 0 3px rgba(240,180,41,0.1), 0 0 24px rgba(240,180,41,0.08)" : "none",
            }}
          >
            <span
              className="absolute left-[14px] top-1/2 -translate-y-1/2 font-['Barlow_Condensed'] text-[12px] tracking-[1px] pointer-events-none transition-all duration-200"
              style={{ color: focused || username ? "var(--gold)" : "var(--muted)" }}
            >
              👤
            </span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value.slice(0, 20))}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder="Username"
              maxLength={20}
              className="w-full bg-transparent border-none outline-none pl-[40px] pr-[14px] py-[14px]
                         font-['Barlow_Condensed'] text-[15px] font-bold tracking-[1px] text-[var(--text)]
                         placeholder:text-[var(--muted)] placeholder:font-normal"
            />
          </div>
          {/* Char counter */}
          {username.length > 0 && (
            <span className="absolute right-[12px] top-1/2 -translate-y-1/2 font-['Barlow_Condensed'] text-[10px] text-[var(--muted)]">
              {username.length}/20
            </span>
          )}
        </div>

        <p className="font-['Barlow_Condensed'] text-[11px] text-[var(--muted)] mb-6 self-start pl-1">
          Min. 2 characters. This will be your display name.
        </p>

        {/* CTA Button */}
        <button
          disabled={!isValid || submitting}
          onClick={handleSubmit}
          className="w-full py-[15px] rounded-[10px] border-none font-['Bebas_Neue'] text-[18px] tracking-[4px] transition-all duration-300 relative overflow-hidden"
          style={
            isValid && !submitting
              ? {
                  background: "linear-gradient(135deg,var(--gold),var(--gold-d))",
                  boxShadow: "0 4px 28px rgba(240,180,41,0.35), inset 0 0 0 1.5px rgba(255,255,255,0.2)",
                  color: "#000",
                  cursor: "pointer",
                  transform: "translateY(0)",
                }
              : {
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  color: "var(--muted)",
                  cursor: submitting ? "default" : "not-allowed",
                }
          }
        >
          {submitting ? (
            <span className="flex items-center justify-center gap-2">
              <span
                className="w-[14px] h-[14px] rounded-full border-[2px] border-black/30 border-t-black inline-block"
                style={{ animation: "spin .7s linear infinite" }}
              />
              ENTERING...
            </span>
          ) : (
            "ENTER DRAFT FC"
          )}
        </button>

        {/* Footer note */}
        <p className="font-['Barlow_Condensed'] text-[10px] text-[var(--muted)] mt-5 text-center tracking-[1px] leading-relaxed">
          No account required · Progress saved locally
        </p>
      </div>
    </div>
  );
}
