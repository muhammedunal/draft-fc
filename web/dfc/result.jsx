"use client";
/* DRAFT FC — Match Result + reward tier (combo upgrade). */

import React from "react";
import { DFC } from "./data";
import { T, SectionLabel, Btn } from "./theme";
import { CardIcon } from "./card";

function CheckMark({ ok, size = 20 }) {
  return ok ? (
    <div style={{ width:size, height:size, borderRadius:'50%', background:'rgba(54,201,140,0.18)', border:'1px solid #36C98C',
      display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
      <svg width={size*0.55} height={size*0.55} viewBox="0 0 24 24" fill="none" stroke="#36C98C" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 6"/></svg>
    </div>
  ) : (
    <div style={{ width:size, height:size, borderRadius:'50%', background:'rgba(255,81,101,0.15)', border:'1px solid #FF5165',
      display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
      <svg width={size*0.5} height={size*0.5} viewBox="0 0 24 24" fill="none" stroke="#FF5165" strokeWidth="3.4" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>
    </div>
  );
}

function PredRow({ label, pts, your, actual, ok }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:13, padding:'13px 15px', background:T.surface,
      border:`1px solid ${ok?'rgba(54,201,140,0.3)':T.line}`, borderRadius:13 }}>
      <CheckMark ok={ok} />
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13, color:T.ink }}>{label}</div>
        <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:11, color:T.muted, marginTop:2 }}>
          You: <span style={{ color: ok?'#36C98C':T.ink }}>{your}</span> · Actual: <span style={{ color:T.ink }}>{actual}</span></div>
      </div>
      <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:17,
        color: ok?T.gold:T.muted2, fontVariantNumeric:'tabular-nums' }}>{ok?`+${pts}`:'0'}</span>
    </div>
  );
}

function TierBadge({ tier, dim, big }) {
  const D = DFC, PK = D.packs[tier], R = D.RARITY[PK.rarity];
  const w = big ? 96 : 74;
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:9, opacity: dim?0.45:1,
      transition:'opacity .3s ease, transform .3s ease', transform: dim?'scale(0.9)':'scale(1)' }}>
      <div style={{ position:'relative', width:w, height:w*1.12, borderRadius:13, overflow:'hidden',
        background:`linear-gradient(160deg, ${R.color2}, #0B0E16 70%)`, border:`1.5px solid ${R.color}`,
        boxShadow: dim?'none':`0 0 26px ${R.glow}`, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <div style={{ position:'absolute', inset:0, opacity:0.12, backgroundImage:`repeating-linear-gradient(115deg, ${R.color} 0 1px, transparent 1px 7px)` }} />
        <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:800, fontSize:w*0.5, color:R.color, lineHeight:1 }}>{PK.count}</span>
      </div>
      <div style={{ textAlign:'center' }}>
        <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:11, letterSpacing:'0.06em', color:R.color }}>{PK.name.replace(' PACK','')}</div>
        <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:9.5, color:T.muted, marginTop:2 }}>{PK.count} cards</div>
      </div>
    </div>
  );
}

export function ResultScreen({ match, onClose, onClaim }) {
  const D = DFC, C = D.countryById;
  const h = C[match.home], a = C[match.away], pred = match.pred;
  const winnerOk = pred.winner === match.winner;
  const scoreOk = pred.score[0]===match.hs && pred.score[1]===match.as;
  const scorerOk = pred.scorer === match.fg;
  const all3 = winnerOk && scoreOk && scorerOk;
  const baseTier = all3 ? 'gold' : (winnerOk&&scoreOk) ? 'silver' : winnerOk ? 'bronze' : null;
  const finalTier = all3 ? 'legend' : baseTier;
  const order = ['bronze','silver','gold','legend'];
  const pts = (winnerOk?5:0)+(scoreOk?10:0)+(scorerOk?7:0)+(all3?5:0);

  const nameOf = (k) => k==='home'?h.name:k==='away'?a.name:'Draw';
  const [upgraded, setUpgraded] = React.useState(false);
  React.useEffect(()=>{ if(all3){ const t=setTimeout(()=>setUpgraded(true), 900); return ()=>clearTimeout(t);} },[]);

  return (
    <div style={{ position:'absolute', inset:0, zIndex:78, overflowY:'auto', background:T.bg }} className="dfc-scroll dfc-fade-in">
      <button onClick={onClose} style={{ position:'absolute', top:54, right:18, zIndex:20,
        width:36, height:36, borderRadius:'50%', background:'rgba(255,255,255,0.08)', border:`1px solid ${T.line}`,
        color:T.muted, cursor:'pointer', fontSize:18, lineHeight:1 }}>✕</button>

      <div style={{ padding:'62px 22px 36px' }}>
        {/* score */}
        <div style={{ textAlign:'center', marginBottom:6 }}>
          <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:10, letterSpacing:'0.18em', color:T.muted }}>FULL TIME · {match.group}</span>
        </div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:18, marginBottom:26 }}>
          <div style={{ textAlign:'center', flex:1 }}><div style={{ fontSize:38 }}>{h.flag}</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13, color:T.ink, marginTop:5 }}>{h.name}</div></div>
          <div style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:800, fontSize:46, color:T.ink, lineHeight:1, letterSpacing:'0.02em' }}>{match.hs}–{match.as}</div>
          <div style={{ textAlign:'center', flex:1 }}><div style={{ fontSize:38 }}>{a.flag}</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13, color:T.ink, marginTop:5 }}>{a.name}</div></div>
        </div>

        {/* prediction breakdown */}
        <SectionLabel>Your Predictions</SectionLabel>
        <div style={{ display:'flex', flexDirection:'column', gap:9, marginBottom:16 }}>
          <PredRow label="Match Winner" pts={5} ok={winnerOk} your={nameOf(pred.winner)} actual={nameOf(match.winner)} />
          <PredRow label="Exact Score" pts={10} ok={scoreOk} your={`${pred.score[0]}–${pred.score[1]}`} actual={`${match.hs}–${match.as}`} />
          <PredRow label="First Goal" pts={7} ok={scorerOk} your={nameOf(pred.scorer)} actual={nameOf(match.fg)} />
        </div>

        {/* points earned */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 18px', borderRadius:13,
          background:'rgba(240,199,102,0.1)', border:`1px solid ${T.goldDeep}`, marginBottom:8 }}>
          <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13, color:T.ink }}>Prediction points</span>
          <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:800, fontSize:24, color:T.gold }}>+{pts}</span>
        </div>
        {all3 && (
          <div className="dfc-fade-in" style={{ display:'flex', alignItems:'center', gap:8, padding:'11px 16px', borderRadius:11,
            background:'rgba(255,81,101,0.1)', border:'1px solid rgba(255,81,101,0.35)', marginBottom:22 }}>
            <CardIcon name="flame" size={15} color={T.gold} />
            <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:11.5, color:T.gold }}>Perfect match · +5 combo bonus · pack upgraded one tier!</span>
          </div>
        )}

        {/* reward tier */}
        {finalTier ? (
          <React.Fragment>
            <SectionLabel>Reward Pack</SectionLabel>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:all3?18:0, padding:'16px 0 22px',
              background:T.surface, border:`1px solid ${T.line}`, borderRadius:16, marginBottom:18 }}>
              {all3 && <TierBadge tier={baseTier} dim={upgraded} />}
              {all3 && (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={upgraded?T.gold:T.muted2} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ transition:'stroke .3s ease' }}><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              )}
              {(!all3 || upgraded) && <TierBadge tier={finalTier} big={all3} />}
            </div>
            <Btn full onClick={()=>onClaim(finalTier)}>Claim {D.packs[finalTier].name}</Btn>
          </React.Fragment>
        ) : (
          <div style={{ textAlign:'center', padding:'24px 0' }}>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:14, color:T.muted }}>No reward pack this time</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:12, color:T.muted2, marginTop:4 }}>Get the winner right to earn a Bronze pack</div>
          </div>
        )}
      </div>
    </div>
  );
}
