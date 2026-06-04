"use client";
/* DRAFT FC — Home / Dashboard. */

import React from "react";
import { DFC } from "./data";
import { T, TopBar, Screen, SectionLabel, Btn, RarityDot, fmt } from "./theme";
import { GameCard, CardIcon } from "./card";

function StatTri({ label, value, accent }) {
  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', gap:3, padding:'2px 0' }}>
      <span style={{ fontFamily:'Saira Condensed, sans-serif', fontWeight:700, fontSize:26,
        lineHeight:0.9, color: accent || T.ink }}>{value}</span>
      <span style={{ fontFamily:'Archivo, sans-serif', fontWeight:700, fontSize:9.5,
        letterSpacing:'0.12em', color:T.muted, textTransform:'uppercase' }}>{label}</span>
    </div>
  );
}

function FixtureRow({ m, onPredict, onResult }) {
  const D = DFC, C = D.countryById;
  const h = C[m.home], a = C[m.away];
  const live = m.status === 'live';
  const finished = m.status === 'finished';
  const perfect = finished && D.isPerfectPred(m);
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10, padding:'12px 14px',
      background:T.surface, borderRadius:14, border:`1px solid ${T.line}` }}>
      <div style={{ flex:1, display:'flex', alignItems:'center', gap:9, minWidth:0 }}>
        <span style={{ fontSize:19 }}>{h.flag}</span>
        <span style={{ fontFamily:'Archivo, sans-serif', fontWeight:700, fontSize:13, color:T.ink,
          whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{h.name.slice(0,3)}</span>
      </div>
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:3, minWidth:62 }}>
        {(live||finished) ? (
          <span style={{ fontFamily:'Saira Condensed, sans-serif', fontWeight:700, fontSize:18, color:T.ink, whiteSpace:'nowrap' }}>{m.hs}–{m.as}</span>
        ) : (
          <span style={{ fontFamily:'Archivo, sans-serif', fontWeight:700, fontSize:11, color:T.muted }}>{m.ko.split('·')[1]}</span>
        )}
        {live
          ? <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:8, letterSpacing:'0.1em',
              color:'#FF5165', display:'flex', alignItems:'center', gap:3 }}><span style={{ width:5,height:5,borderRadius:'50%',background:'#FF5165' }} className="dfc-pulse"/>LIVE</span>
          : finished
          ? <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:8, letterSpacing:'0.1em', display:'flex', alignItems:'center', gap:3, whiteSpace:'nowrap', color: perfect?T.gold:T.muted2 }}>
              {perfect && <span style={{ width:5, height:5, borderRadius:'50%', background:T.gold, boxShadow:`0 0 6px ${T.goldGlow}` }} />}
              {perfect?'PERFECT':'FULL TIME'}
            </span>
          : <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:8, letterSpacing:'0.1em', color:T.muted2 }}>{m.group}</span>}
      </div>
      <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'flex-end', gap:9, minWidth:0 }}>
        <span style={{ fontFamily:'Archivo, sans-serif', fontWeight:700, fontSize:13, color:T.ink,
          whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{a.name.slice(0,3)}</span>
        <span style={{ fontSize:19 }}>{a.flag}</span>
      </div>
      {!live && !finished && (
        <button onClick={()=>onPredict(m)} style={{ flexShrink:0, background:'rgba(240,199,102,0.12)',
          border:`1px solid ${T.goldDeep}`, borderRadius:9, padding:'7px 10px', cursor:'pointer',
          color:T.gold, fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:10, letterSpacing:'0.06em' }}>
          PICK
        </button>
      )}
      {finished && (
        <button onClick={()=>onResult(m)} style={{ flexShrink:0, background:'rgba(54,201,140,0.12)',
          border:'1px solid rgba(54,201,140,0.5)', borderRadius:9, padding:'7px 10px', cursor:'pointer',
          color:'#36C98C', fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:10, letterSpacing:'0.06em' }}>
          VIEW
        </button>
      )}
    </div>
  );
}

export function HomeScreen({ openPack, openPredict, openCard, openProfile, openResult, openPerfectDay, openLiveDay, openDaySummary, accent=['#FF5165','#B4122B'] }) {
  const D = DFC, u = D.user;
  const next = D.matches.find(m=>m.status==='upcoming');
  const live = D.matches.find(m=>m.status==='live');
  const fin = D.matches.find(m=>m.status==='finished');
  const perfectDay = D.perfectDay;
  const day = D.dayBreakdown();
  const C = D.countryById;
  const star = D.playerById['mbappe'];
  const [cd, setCd] = React.useState(4*3600+12*60+33);
  React.useEffect(()=>{ const t=setInterval(()=>setCd(v=>v>0?v-1:0),1000); return ()=>clearInterval(t); },[]);
  const hh=String(Math.floor(cd/3600)).padStart(2,'0'), mm=String(Math.floor(cd%3600/60)).padStart(2,'0'), ss=String(cd%60).padStart(2,'0');
  const nh=C[next.home], na=C[next.away];

  return (
    <React.Fragment>
      <TopBar onProfile={openProfile} />
      <Screen>
        {/* greeting */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 2px 16px' }}>
          <div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:19, color:T.ink, letterSpacing:'-0.01em' }}>{D.meta.matchdayLabel}</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:12, color:T.muted, marginTop:2 }}>{D.meta.subtitle}</div>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:6, background:T.surface,
            border:`1px solid ${T.line}`, borderRadius:99, padding:'7px 12px' }}>
            <CardIcon name="ranks" size={14} color={T.gold} />
            <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:15, color:T.ink }}>#{u.rank}</span>
          </div>
        </div>

        {/* stat panel */}
        <div style={{ display:'flex', alignItems:'center', background:T.surface, border:`1px solid ${T.line}`,
          borderRadius:16, padding:'15px 18px', marginBottom:16 }}>
          <StatTri label="Total Pts" value={fmt(u.pts)} accent={T.gold} />
          <div style={{ width:1, height:34, background:T.line }} />
          <StatTri label="Predict" value={fmt(u.predictPts)} />
          <div style={{ width:1, height:34, background:T.line }} />
          <StatTri label="Squad" value={fmt(u.squadPts)} />
        </div>

        {/* reward / perfect-day CTA */}
        {perfectDay ? (
          <button onClick={openLiveDay} className="dfc-card-shine" style={{ width:'100%', textAlign:'left',
            position:'relative', overflow:'hidden', borderRadius:18, marginBottom:20, cursor:'pointer',
            border:`1px solid ${accent[0]}88`, padding:'18px 18px',
            background:`linear-gradient(118deg, ${accent[1]}55, #1C0A12 52%, #140C09)`,
            boxShadow:`0 12px 34px rgba(0,0,0,0.5)` }}>
            <div style={{ position:'absolute', right:-26, top:-30, width:150, height:150, borderRadius:'50%',
              background:`${accent[0]}66`, filter:'blur(40px)' }} />
            <div style={{ position:'relative', display:'flex', alignItems:'center', gap:14 }}>
              <div className="dfc-float-soft" style={{ width:50, height:50, borderRadius:13, display:'flex', alignItems:'center', justifyContent:'center',
                background:`linear-gradient(165deg,${accent[0]},${accent[1]})`, boxShadow:`0 6px 20px ${accent[0]}80`, flexShrink:0 }}>
                <CardIcon name="star" size={26} color="#15100A" />
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:'flex', alignItems:'center', gap:7 }}>
                  <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:15, color:accent[0], letterSpacing:'0.02em', whiteSpace:'nowrap' }}>PERFECT DAY</span>
                  <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:8, letterSpacing:'0.08em', color:'#15100A', background:accent[0], padding:'2px 5px', borderRadius:5, flexShrink:0 }}>RARE</span>
                </div>
                <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:11.5, color:T.muted, marginTop:3, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{D.todayMatches.length}/{D.todayMatches.length} exact · tap to watch it unfold</div>
              </div>
              <span style={{ display:'flex', alignItems:'center', gap:5, fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:12, letterSpacing:'0.06em',
                color:'#15100A', background:accent[0], padding:'9px 13px', borderRadius:10 }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="#15100A"><path d="M6 4l14 8-14 8z"/></svg>WATCH</span>
            </div>
          </button>
        ) : (
        <button onClick={openDaySummary} className="dfc-card-shine" style={{ width:'100%', textAlign:'left',
          position:'relative', overflow:'hidden', borderRadius:16, marginBottom:20, cursor:'pointer',
          border:`1px solid ${T.goldDeep}`, padding:'16px 18px',
          background:`linear-gradient(115deg, #1B1606, #241B07 55%, #15110A)`,
          boxShadow:`0 10px 30px rgba(0,0,0,0.4)` }}>
          <div style={{ position:'absolute', right:-30, top:-30, width:140, height:140, borderRadius:'50%',
            background:T.goldGlow, filter:'blur(34px)' }} />
          <div style={{ position:'relative', display:'flex', alignItems:'center', gap:14 }}>
            <div style={{ width:46, height:46, borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center',
              background:`linear-gradient(180deg,#F6D585,${T.goldDeep})`, boxShadow:`0 6px 18px ${T.goldGlow}`, flexShrink:0 }}>
              <CardIcon name="star" size={24} color="#1A1206" />
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:15, color:T.gold, letterSpacing:'0.02em' }}>Match day results</div>
              <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:12, color:T.muted, marginTop:2, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>+{day.total} pts · {day.exact}/{day.count} exact · tap for the recap</div>
            </div>
            <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:12, letterSpacing:'0.06em',
              color:'#1A1206', background:T.gold, padding:'9px 14px', borderRadius:10 }}>RECAP</span>
          </div>
        </button>
        )}

        {/* next match hero */}
        <SectionLabel>Up Next</SectionLabel>
        <div style={{ position:'relative', overflow:'hidden', borderRadius:18, marginBottom:20,
          border:`1px solid ${T.line}`, background:`linear-gradient(160deg, #121A2B, ${T.bg2})` }}>
          <div style={{ position:'absolute', inset:0, opacity:0.5,
            background:`radial-gradient(120% 80% at 50% -20%, rgba(67,160,255,0.18), transparent 60%)` }} />
          <div style={{ position:'relative', padding:'18px 18px 20px' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
              <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:10, letterSpacing:'0.14em', color:T.muted }}>{next.group}</span>
              <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:10, letterSpacing:'0.08em', color:T.gold,
                background:'rgba(240,199,102,0.1)', padding:'4px 9px', borderRadius:99 }}>PREDICTIONS OPEN</span>
            </div>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:20 }}>
              <div style={{ flex:1, textAlign:'center' }}>
                <div style={{ fontSize:42, lineHeight:1 }}>{nh.flag}</div>
                <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:14, color:T.ink, marginTop:8 }}>{nh.name}</div>
              </div>
              <div style={{ textAlign:'center' }}>
                <div style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:22, color:T.muted2, lineHeight:1 }}>VS</div>
                <div style={{ marginTop:9, fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:20,
                  color:T.gold, letterSpacing:'0.04em', fontVariantNumeric:'tabular-nums' }}>{hh}:{mm}:{ss}</div>
                <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:8.5, letterSpacing:'0.12em', color:T.muted2, marginTop:2 }}>UNTIL KICKOFF</div>
              </div>
              <div style={{ flex:1, textAlign:'center' }}>
                <div style={{ fontSize:42, lineHeight:1 }}>{na.flag}</div>
                <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:14, color:T.ink, marginTop:8 }}>{na.name}</div>
              </div>
            </div>
            <div style={{ marginTop:18 }}>
              <Btn full onClick={()=>openPredict(next)}>Make Prediction · +22 pts</Btn>
            </div>
          </div>
        </div>

        {/* today fixtures */}
        <SectionLabel action="All fixtures">Today</SectionLabel>
        <div style={{ display:'flex', flexDirection:'column', gap:9, marginBottom:22 }}>
          {D.todayMatches.map(m=>(
            <FixtureRow key={m.id} m={m} onPredict={openPredict} onResult={openResult} />
          ))}
        </div>

        {/* top card */}
        <SectionLabel action="Collection">Your Top Card</SectionLabel>
        <div onClick={()=>openCard({ ...star, type:'player' })} style={{ display:'flex', gap:16, alignItems:'center',
          background:T.surface, border:`1px solid ${T.line}`, borderRadius:16, padding:'16px', cursor:'pointer' }}>
          <GameCard card={{ ...star, type:'player' }} w={96} />
          <div style={{ flex:1 }}>
            <div style={{ display:'flex', alignItems:'center', gap:7 }}>
              <RarityDot rk={star.rarity} />
              <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:10, letterSpacing:'0.1em', color:D.RARITY[star.rarity].color }}>{D.RARITY[star.rarity].tier} LEGEND</span>
            </div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:20, color:T.ink, marginTop:6, letterSpacing:'-0.01em' }}>{star.first} {star.last}</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:12, color:T.muted, marginTop:2 }}>{star.pos} · {star.nat} · OVR {star.ovr}</div>
            <div style={{ display:'flex', gap:6, marginTop:11 }}>
              {star.powers.map(p=>(
                <span key={p} style={{ display:'flex', alignItems:'center', gap:4, background:'rgba(255,81,101,0.1)',
                  border:'1px solid rgba(255,81,101,0.3)', borderRadius:8, padding:'4px 7px' }}>
                  <CardIcon name={D.POWERS[p].icon} size={10} color={D.RARITY[star.rarity].color} />
                  <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:9, color:T.ink }}>{D.POWERS[p].name}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </Screen>
    </React.Fragment>
  );
}
