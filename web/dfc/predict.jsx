"use client";
/* DRAFT FC — Prediction screen. */

import React from "react";
import { DFC } from "./data";
import { T, TopBar, Screen, SectionLabel, Btn } from "./theme";
import { CardIcon } from "./card";

function Stepper({ value, onChange, color }) {
  const btn = (label, fn) => (
    <button onClick={fn} style={{ width:34, height:34, borderRadius:10, cursor:'pointer',
      background:T.surfaceHi, border:`1px solid ${T.lineHi}`, color:T.ink,
      fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:18, lineHeight:1 }}>{label}</button>
  );
  return (
    <div style={{ display:'flex', alignItems:'center', gap:12 }}>
      {btn('−', ()=>onChange(Math.max(0,value-1)))}
      <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:40, lineHeight:1,
        color: color||T.ink, minWidth:30, textAlign:'center', fontVariantNumeric:'tabular-nums' }}>{value}</span>
      {btn('+', ()=>onChange(Math.min(9,value+1)))}
    </div>
  );
}

export function PredictScreen({ match, setMatch, openProfile }) {
  const D = DFC, C = D.countryById;
  const upcoming = D.matches.filter(m=>m.status==='upcoming');
  const m = match || upcoming[0];
  const h = C[m.home], a = C[m.away];

  const [winner, setWinner] = React.useState(null); // 'home'|'draw'|'away'
  const [hs, setHs] = React.useState(1);
  const [as, setAs] = React.useState(0);
  const [scoreSet, setScoreSet] = React.useState(false);
  const [scorer, setScorer] = React.useState(null); // 'home'|'away'
  const [locked, setLocked] = React.useState(false);

  React.useEffect(()=>{ setWinner(null); setScoreSet(false); setScorer(null); setLocked(false); setHs(1); setAs(0); },[m.id]);

  const filled = (winner?1:0) + (scoreSet?1:0) + (scorer?1:0);
  const tier = filled===0 ? null : (winner&&scoreSet&&scorer) ? 'gold' : (winner&&scoreSet) ? 'silver' : winner ? 'bronze' : 'bronze';
  const ptsMap = { bronze:5, silver:15, gold:22 };
  const pts = !tier ? 0 : (winner&&scoreSet&&scorer ? 27 : ptsMap[tier]);
  const pk = tier ? D.packs[tier] : null;

  const winOpt = (key, label, sub) => {
    const on = winner===key;
    return (
      <button key={key} onClick={()=>setWinner(key)} style={{ flex:1, padding:'13px 6px', borderRadius:13, cursor:'pointer',
        background: on ? 'rgba(240,199,102,0.13)' : T.surface,
        border:`1.5px solid ${on?T.gold:T.line}`, transition:'all .14s ease' }}>
        <div style={{ fontSize:24, lineHeight:1 }}>{label}</div>
        <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:11, letterSpacing:'0.04em',
          color: on?T.gold:T.muted, marginTop:7 }}>{sub}</div>
      </button>
    );
  };

  return (
    <React.Fragment>
      <TopBar onProfile={openProfile} />
      <Screen>
        <div style={{ padding:'14px 2px 6px' }}>
          <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:24, color:T.ink, letterSpacing:'-0.01em' }}>Predict</div>
          <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:12.5, color:T.muted, marginTop:3 }}>Three picks · locks 5 min before kickoff</div>
        </div>

        {/* match switcher */}
        <div style={{ display:'flex', gap:8, overflowX:'auto', padding:'10px 0 16px', margin:'0 -18px', paddingLeft:18, paddingRight:18 }} className="dfc-scroll">
          {upcoming.map(mm=>{
            const on = mm.id===m.id, hh=C[mm.home], aa=C[mm.away];
            return (
              <button key={mm.id} onClick={()=>setMatch(mm)} style={{ flexShrink:0, display:'flex', alignItems:'center', gap:7,
                padding:'9px 13px', borderRadius:11, cursor:'pointer',
                background:on?T.surfaceHi:T.surface, border:`1.5px solid ${on?T.gold:T.line}` }}>
                <span style={{ fontSize:15 }}>{hh.flag}</span>
                <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:11, color: on?T.ink:T.muted }}>{hh.id.toUpperCase()}–{aa.id.toUpperCase()}</span>
                <span style={{ fontSize:15 }}>{aa.flag}</span>
              </button>
            );
          })}
        </div>

        {/* teams banner */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:18, padding:'8px 0 22px' }}>
          <div style={{ textAlign:'center' }}><div style={{ fontSize:40 }}>{h.flag}</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13, color:T.ink, marginTop:6 }}>{h.name}</div></div>
          <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:18, color:T.muted2 }}>{m.ko}</span>
          <div style={{ textAlign:'center' }}><div style={{ fontSize:40 }}>{a.flag}</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13, color:T.ink, marginTop:6 }}>{a.name}</div></div>
        </div>

        {/* 1. winner */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:11 }}>
          <SectionLabel>1 · Match Winner</SectionLabel>
          <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:13, color:T.gold, marginBottom:11 }}>+5</span>
        </div>
        <div style={{ display:'flex', gap:9, marginBottom:24 }}>
          {winOpt('home', h.flag, h.name.slice(0,3))}
          {winOpt('draw', '🤝', 'DRAW')}
          {winOpt('away', a.flag, a.name.slice(0,3))}
        </div>

        {/* 2. score */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:11 }}>
          <SectionLabel>2 · Exact Score</SectionLabel>
          <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:13, color:T.gold, marginBottom:11 }}>+10</span>
        </div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:26, background:T.surface,
          border:`1.5px solid ${scoreSet?T.gold:T.line}`, borderRadius:15, padding:'18px', marginBottom:24 }}
          onClick={()=>setScoreSet(true)}>
          <div style={{ textAlign:'center' }}>
            <Stepper value={hs} onChange={v=>{setHs(v);setScoreSet(true);}} color={scoreSet?T.gold:T.ink} />
            <div style={{ fontSize:20, marginTop:8 }}>{h.flag}</div>
          </div>
          <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:30, color:T.muted2 }}>:</span>
          <div style={{ textAlign:'center' }}>
            <Stepper value={as} onChange={v=>{setAs(v);setScoreSet(true);}} color={scoreSet?T.gold:T.ink} />
            <div style={{ fontSize:20, marginTop:8 }}>{a.flag}</div>
          </div>
        </div>

        {/* 3. first scorer */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:11 }}>
          <SectionLabel>3 · First Goal</SectionLabel>
          <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:13, color:T.gold, marginBottom:11 }}>+7</span>
        </div>
        <div style={{ display:'flex', gap:9, marginBottom:26 }}>
          {[['home',h],['away',a]].map(([k,t])=>{
            const on = scorer===k;
            return (
              <button key={k} onClick={()=>setScorer(k)} style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:8,
                padding:'14px', borderRadius:13, cursor:'pointer',
                background:on?'rgba(240,199,102,0.13)':T.surface, border:`1.5px solid ${on?T.gold:T.line}` }}>
                <span style={{ fontSize:20 }}>{t.flag}</span>
                <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13, color:on?T.gold:T.ink }}>{t.name}</span>
              </button>
            );
          })}
        </div>

        {/* reward preview */}
        <div style={{ borderRadius:16, padding:'16px 18px', marginBottom:18,
          border:`1px solid ${pk?D.RARITY[pk.rarity].color:T.line}`,
          background:`linear-gradient(120deg, ${T.surface}, ${T.bg2})`,
          boxShadow: pk?`0 0 24px ${D.RARITY[pk.rarity].glow}`:'none', transition:'all .2s ease' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div>
              <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:10, letterSpacing:'0.14em', color:T.muted }}>PROJECTED REWARD</div>
              <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:18, color: pk?D.RARITY[pk.rarity].color:T.muted2, marginTop:4 }}>
                {pk ? pk.name : 'Make a pick'}</div>
              <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:11.5, color:T.muted, marginTop:2 }}>
                {pk ? `${pk.count} cards · +${pts} prediction pts` : 'Rewards scale with accuracy'}</div>
            </div>
            <div style={{ display:'flex', gap:5 }}>
              {[0,1,2].map(i=>(
                <span key={i} style={{ width:9, height:9, borderRadius:'50%',
                  background: i<filled ? T.gold : T.surfaceHi,
                  boxShadow: i<filled?`0 0 8px ${T.goldGlow}`:'none' }} />
              ))}
            </div>
          </div>
          {winner&&scoreSet&&scorer && (
            <div style={{ marginTop:13, paddingTop:13, borderTop:`1px solid ${T.line}`,
              display:'flex', alignItems:'center', gap:8 }}>
              <CardIcon name="flame" size={14} color={T.gold} />
              <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:11.5, color:T.gold }}>Combo bonus +5 · pack upgraded one tier</span>
            </div>
          )}
        </div>

        {locked ? (
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:10,
            padding:'15px', borderRadius:13, background:'rgba(31,138,91,0.14)', border:'1px solid rgba(31,138,91,0.45)' }}>
            <CardIcon name="shield" size={16} color="#36C98C" />
            <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13, color:'#36C98C', letterSpacing:'0.02em' }}>Predictions locked in</span>
          </div>
        ) : (
          <Btn full disabled={!winner} onClick={()=>setLocked(true)}>
            {winner ? 'Lock In Predictions' : 'Pick a winner to continue'}
          </Btn>
        )}
        <div style={{ textAlign:'center', fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:10.5,
          color:T.muted2, marginTop:12 }}>You can edit until 5 minutes before kickoff</div>
      </Screen>
    </React.Fragment>
  );
}
