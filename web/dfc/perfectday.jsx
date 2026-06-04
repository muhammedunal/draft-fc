"use client";
/* DRAFT FC — PERFECT DAY celebration. Every prediction of the day landed exactly. */

import React from "react";
import { DFC } from "./data";
import { T, SectionLabel, Btn, fmt } from "./theme";
import { CardIcon } from "./card";

function MiniCheck({ label }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:4 }}>
      <span style={{ width:14, height:14, borderRadius:'50%', background:'rgba(54,201,140,0.18)',
        border:'1px solid #36C98C', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#36C98C" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 6"/></svg>
      </span>
      <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:8.5, letterSpacing:'0.08em', color:T.muted }}>{label}</span>
    </div>
  );
}

function PerfectMatchRow({ m, delay }) {
  const C = DFC.countryById;
  const h = C[m.home], a = C[m.away];
  return (
    <div className="dfc-pop-stagger" style={{ animationDelay:`${delay}ms`,
      display:'flex', alignItems:'center', gap:11, padding:'12px 14px', borderRadius:13,
      background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,81,101,0.28)' }}>
      <div style={{ flex:1, display:'flex', alignItems:'center', gap:8, minWidth:0 }}>
        <span style={{ fontSize:18 }}>{h.flag}</span>
        <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:19, color:T.ink,
          fontVariantNumeric:'tabular-nums', whiteSpace:'nowrap' }}>{m.hs}–{m.as}</span>
        <span style={{ fontSize:18 }}>{a.flag}</span>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
        <MiniCheck label="W" /><MiniCheck label="SCORE" /><MiniCheck label="GOAL" />
      </div>
      <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:800, fontSize:17, color:T.gold,
        fontVariantNumeric:'tabular-nums', minWidth:36, textAlign:'right' }}>+27</span>
    </div>
  );
}

export function PerfectDayScreen({ onClose, onClaim, accent=['#FF5165','#B4122B'] }) {
  const D = DFC, R = D.RARITY.n4;
  const a1 = accent[0], a2 = accent[1], aglow = a1+'66';
  const today = D.todayMatches;
  const base = today.length * 27;           // 27 pts per perfect match
  const bonus = 75;                          // Perfect Day mega-bonus
  const total = base + bonus;

  const [flash, setFlash] = React.useState(true);
  const [tally, setTally] = React.useState(0);
  React.useEffect(()=>{ const t=setTimeout(()=>setFlash(false),560); return ()=>clearTimeout(t); },[]);
  // count-up the total (timestamp-driven so it survives timer throttling)
  React.useEffect(()=>{
    const start = performance.now() + 600, dur = 950;
    const id = setInterval(()=>{
      const p = Math.min(1, Math.max(0, (performance.now()-start)/dur));
      setTally(Math.round((1-Math.pow(1-p,3))*total));
      if (p >= 1) { setTally(total); clearInterval(id); }
    }, 40);
    return ()=>clearInterval(id);
  },[]);

  return (
    <div style={{ position:'absolute', inset:0, zIndex:82, overflowY:'auto', background:
      `radial-gradient(125% 80% at 50% 8%, ${a2} 0%, #1A0408 38%, #05070D 76%)` }} className="dfc-scroll">

      {/* spinning legend rays behind the header */}
      <div style={{ position:'absolute', top:-120, left:'50%', width:560, height:560, marginLeft:-280,
        opacity:0.4, pointerEvents:'none',
        background:`conic-gradient(from 0deg, transparent 0 10deg, ${a1}33 10deg 16deg, transparent 16deg 30deg)`,
        borderRadius:'50%' }} className="dfc-ray-spin" />
      {flash && <div style={{ position:'absolute', inset:0, background:a1, zIndex:30, pointerEvents:'none' }} className="dfc-flash" />}

      <button onClick={onClose} style={{ position:'absolute', top:54, right:18, zIndex:40,
        width:36, height:36, borderRadius:'50%', background:'rgba(0,0,0,0.3)', border:`1px solid ${T.line}`,
        color:T.ink, cursor:'pointer', fontSize:18, lineHeight:1 }}>✕</button>

      <div style={{ position:'relative', padding:'70px 22px 34px' }}>
        {/* trophy burst */}
        <div className="dfc-reveal-pop" style={{ display:'flex', justifyContent:'center', marginBottom:18 }}>
          <div className="dfc-float" style={{ position:'relative', width:96, height:96, borderRadius:24,
            display:'flex', alignItems:'center', justifyContent:'center',
            background:`linear-gradient(165deg, ${a1}, ${a2} 70%)`,
            boxShadow:`0 0 46px ${aglow}, inset 0 0 0 1px rgba(255,255,255,0.25)` }}>
            <div style={{ position:'absolute', inset:0, borderRadius:24, opacity:0.16,
              backgroundImage:`repeating-linear-gradient(115deg, #fff 0 1px, transparent 1px 7px)` }} />
            <CardIcon name="star" size={50} color="#2A0309" />
          </div>
        </div>

        {/* headline */}
        <div className="dfc-fade-in" style={{ textAlign:'center', marginBottom:6 }}>
          <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:11, letterSpacing:'0.34em',
            color:a1, marginBottom:8 }}>FLAWLESS · {DFC.meta.eyebrow}</div>
          <h1 style={{ margin:0, fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:46, lineHeight:0.92,
            letterSpacing:'-0.02em', color:T.ink,
            textShadow:`0 0 34px ${aglow}` }}>PERFECT<br/>DAY</h1>
          <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:13, color:T.muted, marginTop:12 }}>
            {today.length} / {today.length} matches · every pick exact</div>
        </div>

        {/* count-up total */}
        <div className="dfc-fade-in" style={{ textAlign:'center', margin:'22px 0 26px' }}>
          <div style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:800, fontSize:78, lineHeight:0.9,
            color:T.gold, letterSpacing:'0.01em', fontVariantNumeric:'tabular-nums',
            textShadow:`0 0 30px ${T.goldGlow}` }}>+{fmt(tally)}</div>
          <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:10.5, letterSpacing:'0.22em',
            color:T.muted2, marginTop:4 }}>PREDICTION POINTS TODAY</div>
        </div>

        {/* per-match breakdown */}
        <SectionLabel>Today · all exact</SectionLabel>
        <div style={{ display:'flex', flexDirection:'column', gap:9, marginBottom:14 }}>
          {today.map((m,i)=>(<PerfectMatchRow key={m.id} m={m} delay={300+i*90} />))}
        </div>

        {/* perfect-day bonus line */}
        <div className="dfc-fade-in" style={{ display:'flex', alignItems:'center', gap:10, padding:'13px 16px',
          borderRadius:13, marginBottom:22,
          background:`linear-gradient(115deg, ${a1}24, rgba(240,199,102,0.12))`,
          border:`1px solid ${a1}66` }}>
          <CardIcon name="flame" size={17} color={a1} />
          <div style={{ flex:1 }}>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:12.5, color:T.ink }}>Perfect Day bonus</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:10.5, color:T.muted, marginTop:1 }}>
              {base} match pts · clean sweep multiplier</div>
          </div>
          <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:800, fontSize:24, color:a1 }}>+{bonus}</span>
        </div>

        {/* reward — guaranteed legend pack */}
        <SectionLabel>Reward</SectionLabel>
        <div className="dfc-fade-in" style={{ display:'flex', alignItems:'center', gap:16, padding:'16px 18px',
          borderRadius:16, marginBottom:18, background:T.surface, border:`1px solid ${R.color}55`,
          boxShadow:`0 0 26px ${R.glow}` }}>
          <div style={{ position:'relative', width:74, height:74*1.12, borderRadius:13, overflow:'hidden', flexShrink:0,
            background:`linear-gradient(160deg, ${R.color2}, #0B0E16 70%)`, border:`1.5px solid ${R.color}`,
            boxShadow:`0 0 22px ${R.glow}`, display:'flex', alignItems:'center', justifyContent:'center' }}
            className="dfc-card-shine">
            <div style={{ position:'absolute', inset:0, opacity:0.12, backgroundImage:`repeating-linear-gradient(115deg, ${R.color} 0 1px, transparent 1px 7px)` }} />
            <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:800, fontSize:38, color:R.color, lineHeight:1 }}>{D.packs.legend.count}</span>
          </div>
          <div style={{ flex:1 }}>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:18, color:R.color, letterSpacing:'0.02em' }}>LEGEND PACK</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:11.5, color:T.muted, marginTop:3 }}>
              {D.packs.legend.count} cards · earned only by a perfect day</div>
            <div style={{ display:'flex', alignItems:'center', gap:5, marginTop:8 }}>
              <CardIcon name="star" size={12} color={R.color} />
              <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:10.5, letterSpacing:'0.04em', color:R.color }}>{D.packs.legend.guarantee}</span>
            </div>
          </div>
        </div>

        <Btn full onClick={()=>onClaim('legend')}>Claim Legend Pack</Btn>
        <button onClick={onClose} style={{ width:'100%', marginTop:12, background:'none', border:'none', cursor:'pointer',
          fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:12, letterSpacing:'0.08em', color:T.muted }}>
          SHARE PERFECT DAY
        </button>
      </div>
    </div>
  );
}
