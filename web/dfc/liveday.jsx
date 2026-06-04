"use client";
/* DRAFT FC — MATCH DAY LIVE. Watch today's three matches play out in real time. */

import React from "react";
import { DFC } from "./data";
import { T } from "./theme";
import { CardIcon } from "./card";

function buildEvents(m) {
  // interleave home/away goals, drop them onto plausible minute slots
  const merged = []; let i = 0, j = 0;
  while (i < m.hs || j < m.as) {
    if (i < m.hs) { merged.push('home'); i++; }
    if (j < m.as) { merged.push('away'); j++; }
  }
  const slots = [9, 22, 34, 45, 57, 66, 75, 83, 89];
  return merged.map((side, k) => ({ side, minute: slots[k] ?? (18 + k * 11) }));
}

function LiveTriCheck() {
  const items = ['WINNER', 'SCORE', 'GOAL'];
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:14 }}>
      {items.map((l,i)=>(
        <div key={l} className="dfc-pop-stagger" style={{ animationDelay:`${i*120}ms`, display:'flex', alignItems:'center', gap:5 }}>
          <span style={{ width:17, height:17, borderRadius:'50%', background:'rgba(54,201,140,0.2)',
            border:'1px solid #36C98C', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#36C98C" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 6"/></svg>
          </span>
          <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:9.5, letterSpacing:'0.08em', color:T.muted }}>{l}</span>
        </div>
      ))}
    </div>
  );
}

export function LiveDayScreen({ onClose, onFinish, speed=3.5 }) {
  const D = DFC, C = D.countryById, R = D.RARITY.n4;
  const matches = D.todayMatches;
  const [mi, setMi] = React.useState(0);
  const m = matches[mi];
  const h = C[m.home], a = C[m.away];

  const [min, setMin] = React.useState(0);
  const [hs, setHs] = React.useState(0);
  const [as, setAs] = React.useState(0);
  const [ft, setFt] = React.useState(false);
  const [exact, setExact] = React.useState(false);
  const [flash, setFlash] = React.useState(null);   // 'home'|'away' goal pulse
  const [tally, setTally] = React.useState(0);

  const events = React.useMemo(()=>buildEvents(m), [mi]);

  // ── play the match: 0' → 90' over ~3.3s (wall-clock), drop goals on cue ──
  React.useEffect(()=>{
    setMin(0); setHs(0); setAs(0); setFt(false); setExact(false); setFlash(null);
    const DUR = Math.max(1, speed) * 1000, start = performance.now(); let applied = 0;
    const id = setInterval(()=>{
      const p = Math.min(1, (performance.now()-start)/DUR);
      const cur = Math.round(p*90);
      setMin(cur);
      while (applied < events.length && events[applied].minute <= cur) {
        const e = events[applied]; applied++;
        setFlash(e.side); setTimeout(()=>setFlash(null), 460);
      }
      const done = events.slice(0, applied);
      setHs(done.filter(e=>e.side==='home').length);
      setAs(done.filter(e=>e.side==='away').length);
      if (p >= 1) { clearInterval(id); setHs(m.hs); setAs(m.as); setTimeout(()=>setFt(true), 380); }
    }, 40);
    return ()=>clearInterval(id);
  },[mi]);

  // ── full time → stamp EXACT, bank points, advance ──
  React.useEffect(()=>{
    if (!ft) return;
    const t1 = setTimeout(()=>{ setExact(true); setTally((mi+1)*27); }, 700);
    const t2 = setTimeout(()=>{
      if (mi < matches.length-1) setMi(mi+1); else onFinish();
    }, 2400);
    return ()=>{ clearTimeout(t1); clearTimeout(t2); };
  },[ft]);

  const sideStyle = (side) => ({
    textAlign:'center', flex:1, transition:'transform .25s ease',
    transform: flash===side ? 'scale(1.12)' : 'scale(1)',
  });

  return (
    <div style={{ position:'absolute', inset:0, zIndex:81, overflow:'hidden',
      background:`radial-gradient(120% 80% at 50% 6%, #10261C 0%, #0A1119 42%, #05070D 80%)` }}>
      {/* faint pitch stripes */}
      <div style={{ position:'absolute', inset:0, opacity:0.05, pointerEvents:'none',
        backgroundImage:'repeating-linear-gradient(180deg, #fff 0 1px, transparent 1px 64px)' }} />
      {flash && <div style={{ position:'absolute', inset:0, zIndex:5, pointerEvents:'none',
        background:`radial-gradient(70% 60% at ${flash==='home'?'28%':'72%'} 46%, ${T.gold}22, transparent 60%)` }} className="dfc-flash" />}

      {/* header: progress + skip */}
      <div style={{ position:'absolute', top:54, left:0, right:0, zIndex:20, padding:'0 20px',
        display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ display:'flex', gap:7, alignItems:'center' }}>
          {matches.map((_,i)=>(<span key={i} style={{ width:i===mi?22:8, height:8, borderRadius:99,
            background: i<mi ? '#36C98C' : i===mi ? T.gold : T.surfaceHi,
            boxShadow: i===mi?`0 0 8px ${T.goldGlow}`:'none', transition:'all .3s ease' }} />))}
        </div>
        <button onClick={onFinish} style={{ background:'rgba(255,255,255,0.06)', border:`1px solid ${T.line}`,
          borderRadius:99, padding:'7px 14px', cursor:'pointer', color:T.muted,
          fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:10.5, letterSpacing:'0.1em' }}>SKIP →</button>
      </div>

      {/* match stage */}
      <div key={mi} className="dfc-fade-in" style={{ position:'absolute', inset:0, display:'flex',
        flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'0 24px' }}>

        <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:10, letterSpacing:'0.22em',
          color:T.muted, marginBottom:26 }}>{m.group} · MATCH {mi+1} / {matches.length}</div>

        {/* score line */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:14, width:'100%', marginBottom:18 }}>
          <div style={sideStyle('home')}>
            <div style={{ fontSize:50, lineHeight:1 }}>{h.flag}</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13, color:T.ink, marginTop:8 }}>{h.name}</div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', minWidth:96 }}>
            <div style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:800, fontSize:62, lineHeight:0.9,
              color:T.ink, letterSpacing:'0.02em', fontVariantNumeric:'tabular-nums', whiteSpace:'nowrap' }}>{hs}–{as}</div>
          </div>
          <div style={sideStyle('away')}>
            <div style={{ fontSize:50, lineHeight:1 }}>{a.flag}</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13, color:T.ink, marginTop:8 }}>{a.name}</div>
          </div>
        </div>

        {/* clock / status */}
        <div style={{ height:34, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:26 }}>
          {!ft ? (
            <div style={{ display:'flex', alignItems:'center', gap:8, background:'rgba(255,81,101,0.12)',
              border:'1px solid rgba(255,81,101,0.4)', borderRadius:99, padding:'7px 15px' }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:'#FF5165' }} className="dfc-pulse" />
              <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:11, letterSpacing:'0.12em', color:'#FF5165' }}>LIVE</span>
              <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:16, color:T.ink,
                fontVariantNumeric:'tabular-nums', minWidth:30 }}>{min}'</span>
            </div>
          ) : (
            <span className="dfc-fade-in" style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:11,
              letterSpacing:'0.2em', color:T.muted }}>FULL TIME</span>
          )}
        </div>

        {/* EXACT stamp */}
        <div style={{ height:96, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'flex-start', gap:14 }}>
          {exact && (
            <React.Fragment>
              <div className="dfc-reveal-pop" style={{ display:'inline-flex', alignItems:'center', gap:9,
                padding:'9px 20px', borderRadius:12, transform:'rotate(-3deg)',
                background:`linear-gradient(120deg, ${T.gold}, ${T.goldDeep})`,
                boxShadow:`0 8px 24px ${T.goldGlow}` }}>
                <CardIcon name="star" size={17} color="#231703" />
                <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:20, letterSpacing:'0.1em', color:'#231703' }}>EXACT</span>
                <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:800, fontSize:20, color:'#231703' }}>+27</span>
              </div>
              <LiveTriCheck />
            </React.Fragment>
          )}
        </div>
      </div>

      {/* running tally */}
      <div style={{ position:'absolute', bottom:42, left:0, right:0, display:'flex', justifyContent:'center', zIndex:20 }}>
        <div style={{ display:'flex', alignItems:'center', gap:11, background:'rgba(0,0,0,0.35)',
          border:`1px solid ${T.line}`, borderRadius:99, padding:'10px 20px' }}>
          <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:9.5, letterSpacing:'0.16em', color:T.muted }}>TODAY</span>
          <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:800, fontSize:24, color:T.gold,
            fontVariantNumeric:'tabular-nums', lineHeight:1 }}>+{tally}</span>
          <span style={{ width:1, height:18, background:T.line }} />
          <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:10.5, color:T.muted }}>
            {Math.min(mi + (exact?1:0), matches.length)}/{matches.length} exact</span>
        </div>
      </div>
    </div>
  );
}
