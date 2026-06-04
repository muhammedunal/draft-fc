"use client";
/* DRAFT FC — Leaderboard + Profile. */

import React from "react";
import { DFC } from "./data";
import { T, TopBar, Screen, SectionLabel, fmt } from "./theme";
import { GameCard, CardIcon } from "./card";

function PodiumCol({ row, place }) {
  const heights = { 1:78, 2:60, 3:48 };
  const colors = { 1:'#F0C766', 2:'#C7CCD6', 3:'#C9824A' };
  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'flex-end', gap:8 }}>
      <div style={{ position:'relative' }}>
        <div style={{ width: place===1?56:46, height: place===1?56:46, borderRadius:'50%',
          background:T.surfaceHi, border:`2.5px solid ${colors[place]}`, display:'flex', alignItems:'center', justifyContent:'center',
          fontSize: place===1?24:20, boxShadow:`0 0 16px ${colors[place]}55` }}>{row.flag}</div>
        <div style={{ position:'absolute', bottom:-6, left:'50%', transform:'translateX(-50%)',
          width:20, height:20, borderRadius:'50%', background:colors[place], color:'#1A1206',
          display:'flex', alignItems:'center', justifyContent:'center',
          fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:11 }}>{place}</div>
      </div>
      <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:11.5, color:T.ink, marginTop:4,
        maxWidth:84, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{row.name}</div>
      <div style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:14, color:colors[place] }}>{fmt(row.pts)}</div>
      <div style={{ width:'78%', height:heights[place], borderRadius:'8px 8px 0 0',
        background:`linear-gradient(180deg, ${colors[place]}33, ${T.surface})`, border:`1px solid ${colors[place]}44`, borderBottom:'none' }} />
    </div>
  );
}

export function LeaderboardScreen({ openProfile }) {
  const D = DFC;
  const [view, setView] = React.useState('overall');
  const views = [['overall','Overall'],['predict','Predict'],['squad','Squad'],['weekly','Weekly']];
  const lb = D.leaderboard;
  const top3 = [lb[1], lb[0], lb[2]]; // 2nd,1st,3rd order

  return (
    <React.Fragment>
      <TopBar onProfile={openProfile} />
      <Screen>
        <div style={{ padding:'14px 2px 6px' }}>
          <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:24, color:T.ink, letterSpacing:'-0.01em' }}>Leaderboard</div>
          <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:12.5, color:T.muted, marginTop:3 }}>Group Stage · 18,402 drafters</div>
        </div>

        {/* view tabs */}
        <div style={{ display:'flex', gap:7, padding:'12px 0 18px' }}>
          {views.map(([k,l])=>(
            <button key={k} onClick={()=>setView(k)} style={{ flex:1, padding:'9px 4px', borderRadius:10, cursor:'pointer',
              background: view===k?T.surfaceHi:'transparent', border:`1px solid ${view===k?T.lineHi:'transparent'}`,
              fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:11.5, color: view===k?T.gold:T.muted }}>{l}</button>
          ))}
        </div>

        {/* podium */}
        <div style={{ display:'flex', alignItems:'flex-end', gap:8, padding:'10px 4px 6px', marginBottom:8 }}>
          {[2,1,3].map((pl,i)=>(<PodiumCol key={pl} row={top3[i]} place={pl} />))}
        </div>

        {/* list */}
        <div style={{ display:'flex', flexDirection:'column', gap:8, marginTop:14 }}>
          {lb.map(r=>(
            <div key={r.rank} onClick={r.you?openProfile:undefined} style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 14px', borderRadius:13,
              cursor: r.you?'pointer':'default',
              background: r.you?'rgba(240,199,102,0.1)':T.surface,
              border:`1px solid ${r.you?T.goldDeep:T.line}` }}>
              <span style={{ width:22, fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:17,
                color: r.rank<=3?T.gold:T.muted, textAlign:'center' }}>{r.rank}</span>
              <span style={{ fontSize:19 }}>{r.flag}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13.5, color: r.you?T.gold:T.ink }}>{r.you?'You':r.name}</div>
                <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:10.5, color:T.muted, marginTop:1 }}>{r.acc}% accuracy</div>
              </div>
              <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:18, color:T.ink, fontVariantNumeric:'tabular-nums' }}>{fmt(r.pts)}</span>
            </div>
          ))}
        </div>
      </Screen>
    </React.Fragment>
  );
}

export function ProfileScreen({ onClose, openCard, onReplay }) {
  const D = DFC, u = D.user;
  const star = { ...D.playerById['mbappe'], type:'player' };
  const packDist = [['Bronze',u.bronze,'#C9824A'],['Silver',u.silver,'#C7CCD6'],['Gold',u.gold,T.gold],['Legend',u.legend,'#FF5165']];

  return (
    <div style={{ position:'absolute', inset:0, zIndex:75, overflowY:'auto', background:T.bg }} className="dfc-scroll dfc-fade-in">
      {/* header */}
      <div style={{ position:'relative', padding:'58px 22px 24px',
        background:`radial-gradient(120% 80% at 50% -10%, rgba(240,199,102,0.16), transparent 60%)` }}>
        <button onClick={onClose} style={{ position:'absolute', top:54, left:18, zIndex:20,
          width:36, height:36, borderRadius:'50%', background:'rgba(255,255,255,0.08)', border:`1px solid ${T.line}`,
          color:T.ink, cursor:'pointer', fontFamily:'Archivo,sans-serif', fontSize:18, lineHeight:1 }}>←</button>
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:10, marginTop:14 }}>
          <div style={{ width:78, height:78, borderRadius:'50%', background:T.surfaceHi, border:`2.5px solid ${T.gold}`,
            display:'flex', alignItems:'center', justifyContent:'center', fontSize:36, boxShadow:`0 0 24px ${T.goldGlow}` }}>{u.flag}</div>
          <div style={{ textAlign:'center' }}>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:22, color:T.ink }}>{u.name}</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:12.5, color:T.muted, marginTop:2 }}>{u.handle} · Rank #{u.rank} overall</div>
          </div>
        </div>
      </div>

      <div style={{ padding:'4px 22px 40px' }}>
        {/* stat grid */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:22 }}>
          {[['TOTAL POINTS',fmt(u.pts),T.gold],['ACCURACY',u.acc+'%',T.ink],
            ['PREDICT PTS',fmt(u.predictPts),'#43A0FF'],['SQUAD PTS',fmt(u.squadPts),'#36C98C']].map(([l,v,c])=>(
            <div key={l} style={{ background:T.surface, border:`1px solid ${T.line}`, borderRadius:14, padding:'15px 16px' }}>
              <div style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:26, lineHeight:1, color:c }}>{v}</div>
              <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:9.5, letterSpacing:'0.1em', color:T.muted, marginTop:6 }}>{l}</div>
            </div>
          ))}
        </div>

        {/* MVP card */}
        <SectionLabel>Most Valuable Card</SectionLabel>
        <div onClick={()=>openCard(star)} style={{ display:'flex', gap:15, alignItems:'center', background:T.surface,
          border:`1px solid ${T.line}`, borderRadius:16, padding:'15px', marginBottom:22, cursor:'pointer' }}>
          <GameCard card={star} w={88} />
          <div style={{ flex:1 }}>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:18, color:T.ink }}>{star.first} {star.last}</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:12, color:T.muted, marginTop:3 }}>N4 Legend · OVR {star.ovr}</div>
            <div style={{ display:'flex', gap:14, marginTop:12 }}>
              <div><div style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:18, color:T.gold }}>248</div>
                <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:8.5, letterSpacing:'0.08em', color:T.muted }}>PTS EARNED</div></div>
              <div><div style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:18, color:T.ink }}>6</div>
                <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:8.5, letterSpacing:'0.08em', color:T.muted }}>GOALS</div></div>
            </div>
          </div>
        </div>

        {/* pack distribution */}
        <SectionLabel>Packs Opened · {u.packsOpened}</SectionLabel>
        <div style={{ display:'flex', gap:9 }}>
          {packDist.map(([l,n,c])=>(
            <div key={l} style={{ flex:1, background:T.surface, border:`1px solid ${T.line}`, borderRadius:13, padding:'14px 6px', textAlign:'center' }}>
              <div style={{ width:8, height:8, borderRadius:'50%', background:c, margin:'0 auto 8px', boxShadow:`0 0 8px ${c}` }} />
              <div style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:22, color:T.ink, lineHeight:1 }}>{n}</div>
              <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:9, letterSpacing:'0.06em', color:T.muted, marginTop:5 }}>{l}</div>
            </div>
          ))}
        </div>

        {/* replay intro */}
        <button onClick={onReplay} style={{ width:'100%', marginTop:22, display:'flex', alignItems:'center', gap:12,
          background:T.surface, border:`1px solid ${T.line}`, borderRadius:13, padding:'14px 16px', cursor:'pointer' }}>
          <div style={{ width:34, height:34, borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(240,199,102,0.12)' }}>
            <CardIcon name="star" size={16} color={T.gold} /></div>
          <div style={{ flex:1, textAlign:'left' }}>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13.5, color:T.ink }}>Replay intro</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:11, color:T.muted, marginTop:1 }}>See the onboarding & welcome pack again</div>
          </div>
          <svg width="8" height="14" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6" stroke={T.muted2} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>
    </div>
  );
}
