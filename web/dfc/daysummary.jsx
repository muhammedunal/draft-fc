"use client";
/* DRAFT FC — DAY SUMMARY. Lightweight results recap for ordinary match days. */

import React from "react";
import { DFC } from "./data";
import { T, SectionLabel, Btn, fmt } from "./theme";

function DSMark({ ok, label }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:4, opacity: ok?1:0.42 }}>
      <span style={{ width:15, height:15, borderRadius:'50%', flexShrink:0,
        background: ok?'rgba(54,201,140,0.18)':'rgba(255,255,255,0.04)',
        border:`1px solid ${ok?'#36C98C':T.muted2}`,
        display:'flex', alignItems:'center', justifyContent:'center' }}>
        {ok
          ? <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#36C98C" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 6"/></svg>
          : <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke={T.muted2} strokeWidth="3.4" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>}
      </span>
      <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:8.5,
        letterSpacing:'0.06em', color: ok?T.muted:T.muted2 }}>{label}</span>
    </div>
  );
}

function DaySummaryRow({ r, delay, onResult }) {
  const C = DFC.countryById;
  const { m, winnerOk, scoreOk, scorerOk, pts, all3 } = r;
  const h = C[m.home], a = C[m.away];
  return (
    <button onClick={()=>onResult(m)} className="dfc-pop-stagger"
      onMouseDown={e=>e.currentTarget.style.transform='scale(0.985)'}
      onMouseUp={e=>e.currentTarget.style.transform='scale(1)'}
      onMouseLeave={e=>e.currentTarget.style.transform='scale(1)'}
      style={{ animationDelay:`${delay}ms`, width:'100%', textAlign:'left', cursor:'pointer',
        transition:'transform .12s ease', display:'flex', alignItems:'center', gap:10,
        padding:'12px 13px', borderRadius:13, background:T.surface,
        border:`1px solid ${all3?'rgba(54,201,140,0.32)':T.line}` }}>
      {/* flags + final score */}
      <div style={{ display:'flex', alignItems:'center', gap:7, width:92, flexShrink:0 }}>
        <span style={{ fontSize:17 }}>{h.flag}</span>
        <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:18, color:T.ink,
          fontVariantNumeric:'tabular-nums', whiteSpace:'nowrap' }}>{m.hs}–{m.as}</span>
        <span style={{ fontSize:17 }}>{a.flag}</span>
      </div>
      {/* hit / miss marks */}
      <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:9 }}>
        <DSMark ok={winnerOk} label="W" />
        <DSMark ok={scoreOk} label="SC" />
        <DSMark ok={scorerOk} label="GL" />
      </div>
      {/* points + chevron */}
      <div style={{ display:'flex', alignItems:'center', gap:5, flexShrink:0 }}>
        <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:800, fontSize:18,
          color: pts>0?T.gold:T.muted2, fontVariantNumeric:'tabular-nums', minWidth:32, textAlign:'right' }}>{pts>0?`+${pts}`:'0'}</span>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={T.muted2} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6"/></svg>
      </div>
    </button>
  );
}

function PackChip({ tier }) {
  const D = DFC, PK = D.packs[tier], R = D.RARITY[PK.rarity];
  return (
    <div style={{ display:'flex', alignItems:'center', gap:8, padding:'8px 11px', borderRadius:11,
      background:T.surface, border:`1px solid ${R.color}44` }}>
      <span style={{ position:'relative', width:23, height:27, borderRadius:6, overflow:'hidden', flexShrink:0,
        background:`linear-gradient(160deg, ${R.color2}, #0B0E16 70%)`, border:`1px solid ${R.color}`,
        display:'flex', alignItems:'center', justifyContent:'center' }}>
        <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:800, fontSize:13, color:R.color, lineHeight:1 }}>{PK.count}</span>
      </span>
      <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:10, letterSpacing:'0.04em', color:R.color }}>{PK.name.replace(' PACK','')}</span>
    </div>
  );
}

export function DaySummaryScreen({ onClose, onResult, onClaim, accent=['#FF5165','#B4122B'] }) {
  const D = DFC;
  const day = D.dayBreakdown();
  const { rows, total, exact, count, packs } = day;
  const a1 = accent[0];

  // verdict word, derived from how many landed exact
  const verdict = exact >= 2 ? { w:'STRONG DAY', c:'#36C98C' }
                : exact === 1 ? { w:'MIXED DAY',  c:T.gold }
                : { w:'OFF DAY', c:T.muted };
  const bestTier = packs[0] || null;

  // gentle count-up of the day total (timestamp-driven; survives throttling)
  const [tally, setTally] = React.useState(0);
  React.useEffect(()=>{
    if (total <= 0) { setTally(0); return; }
    const start = performance.now() + 250, dur = 720;
    const id = setInterval(()=>{
      const p = Math.min(1, Math.max(0, (performance.now()-start)/dur));
      setTally(Math.round((1-Math.pow(1-p,3))*total));
      if (p >= 1) { setTally(total); clearInterval(id); }
    }, 40);
    return ()=>clearInterval(id);
  },[]);

  return (
    <div style={{ position:'absolute', inset:0, zIndex:80, overflowY:'auto', background:T.bg }}
      className="dfc-scroll dfc-fade-in">
      {/* soft accent wash at the top — calm, not a celebration */}
      <div style={{ position:'absolute', top:0, left:0, right:0, height:280, pointerEvents:'none',
        background:`radial-gradient(120% 100% at 50% -20%, ${a1}1f, transparent 62%)` }} />

      <button onClick={onClose} style={{ position:'absolute', top:54, right:18, zIndex:20,
        width:36, height:36, borderRadius:'50%', background:'rgba(255,255,255,0.08)', border:`1px solid ${T.line}`,
        color:T.muted, cursor:'pointer', fontSize:18, lineHeight:1 }}>✕</button>

      <div style={{ position:'relative', padding:'64px 22px 36px' }}>
        {/* eyebrow + verdict */}
        <div style={{ textAlign:'center', marginBottom:4 }}>
          <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:10, letterSpacing:'0.22em', color:T.muted }}>{DFC.meta.eyebrow} · RECAP</span>
        </div>
        <h1 style={{ margin:'0 0 14px', textAlign:'center', fontFamily:'Archivo,sans-serif', fontWeight:900,
          fontSize:34, lineHeight:0.95, letterSpacing:'-0.01em', color:verdict.c }}>{verdict.w}</h1>

        {/* hero total */}
        <div style={{ textAlign:'center', margin:'0 0 22px' }}>
          <div style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:800, fontSize:60, lineHeight:0.9,
            color:T.gold, letterSpacing:'0.01em', fontVariantNumeric:'tabular-nums',
            textShadow:`0 0 26px ${T.goldGlow}` }}>+{fmt(tally)}</div>
          <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:10, letterSpacing:'0.2em',
            color:T.muted2, marginTop:5 }}>PREDICTION POINTS TODAY</div>
          {/* exact-count chip */}
          <div style={{ display:'inline-flex', alignItems:'center', gap:6, marginTop:12, padding:'6px 13px',
            borderRadius:99, background:T.surface, border:`1px solid ${T.line}` }}>
            <span style={{ width:6, height:6, borderRadius:'50%', background: exact>0?'#36C98C':T.muted2 }} />
            <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:11, letterSpacing:'0.06em', color:T.ink }}>{exact} / {count} exact</span>
          </div>
        </div>

        {/* per-match breakdown */}
        <SectionLabel>Today · {count} matches</SectionLabel>
        <div style={{ display:'flex', flexDirection:'column', gap:9, marginBottom:12 }}>
          {rows.map((r,i)=>(<DaySummaryRow key={r.m.id} r={r} delay={120+i*80} onResult={onResult} />))}
        </div>

        {/* day total bar */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'13px 18px',
          borderRadius:13, background:'rgba(240,199,102,0.1)', border:`1px solid ${T.goldDeep}`, marginBottom:20 }}>
          <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13, color:T.ink }}>Day total</span>
          <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:800, fontSize:24, color:T.gold }}>+{total}</span>
        </div>

        {/* rewards */}
        <SectionLabel>Rewards</SectionLabel>
        {packs.length > 0 ? (
          <React.Fragment>
            <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:8 }}>
              {packs.map((t,i)=>(<PackChip key={i} tier={t} />))}
            </div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:11, color:T.muted, margin:'0 2px 16px' }}>
              {packs.length} pack{packs.length>1?'s':''} earned today · open your best first</div>
            <Btn full onClick={()=>onClaim(bestTier)}>Claim {D.packs[bestTier].name}</Btn>
            <button onClick={onClose} style={{ width:'100%', marginTop:11, background:'none', border:'none', cursor:'pointer',
              fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:11.5, letterSpacing:'0.08em', color:T.muted }}>
              REVIEW EACH MATCH
            </button>
          </React.Fragment>
        ) : (
          <div style={{ textAlign:'center', padding:'18px 0 6px' }}>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:13.5, color:T.muted }}>No reward packs this time</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:11.5, color:T.muted2, marginTop:4 }}>
              Get a match winner right to earn a Bronze pack</div>
            <div style={{ marginTop:16 }}>
              <Btn full kind="dark" onClick={onClose}>Back to Home</Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
