"use client";
/* DRAFT FC — Collection grid + Card detail. */

import React from "react";
import { DFC } from "./data";
import { T, TopBar, Screen, SectionLabel, Btn, RarityDot } from "./theme";
import { GameCard, CardIcon } from "./card";

export function CollectionScreen({ openProfile, openCard }) {
  const D = DFC;
  const all = [
    ...D.players.map(p=>({ ...p, type:'player' })),
    ...D.countries.map(c=>({ ...c, type:'country' })),
  ];
  const [filt, setFilt] = React.useState('all');
  const filters = [['all','All'],['player','Players'],['country','Nations'],['n4','Legend'],['n3','Elite'],['n2','Enhanced']];
  const shown = all.filter(c=>{
    if (filt==='all') return true;
    if (filt==='player'||filt==='country') return c.type===filt;
    return c.rarity===filt;
  });
  const byR = all.reduce((a,c)=>{a[c.rarity]=(a[c.rarity]||0)+1;return a;},{});

  return (
    <React.Fragment>
      <TopBar onProfile={openProfile} />
      <Screen>
        <div style={{ padding:'14px 2px 6px', display:'flex', justifyContent:'space-between', alignItems:'flex-end' }}>
          <div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:24, color:T.ink, letterSpacing:'-0.01em' }}>Collection</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:12.5, color:T.muted, marginTop:3 }}>{all.length} cards owned</div>
          </div>
          <div style={{ display:'flex', gap:8 }}>
            {['n4','n3','n2','n1'].map(r=>(
              <div key={r} style={{ display:'flex', alignItems:'center', gap:4 }}>
                <RarityDot rk={r} size={7} />
                <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:13, color:T.ink }}>{byR[r]||0}</span>
              </div>
            ))}
          </div>
        </div>

        {/* filters */}
        <div style={{ display:'flex', gap:8, overflowX:'auto', padding:'12px 0 18px', margin:'0 -18px', paddingLeft:18, paddingRight:18 }} className="dfc-scroll">
          {filters.map(([k,l])=>{
            const on = filt===k;
            return (
              <button key={k} onClick={()=>setFilt(k)} style={{ flexShrink:0, padding:'8px 15px', borderRadius:99, cursor:'pointer',
                background: on?T.gold:T.surface, border:`1px solid ${on?T.gold:T.line}`,
                fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:12, letterSpacing:'0.03em',
                color: on?'#1A1206':T.muted }}>{l}</button>
            );
          })}
        </div>

        {/* grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14, justifyItems:'center' }}>
          {shown.map((c,i)=>(<GameCard key={(c.id||'')+i} card={c} w={98} onClick={()=>openCard(c)} />))}
        </div>
      </Screen>
    </React.Fragment>
  );
}

function StatBar({ label, value }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:11, marginBottom:11 }}>
      <span style={{ width:34, fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:10, letterSpacing:'0.08em', color:T.muted }}>{label}</span>
      <div style={{ flex:1, height:7, borderRadius:99, background:T.surfaceHi, overflow:'hidden' }}>
        <div style={{ width:`${value}%`, height:'100%', borderRadius:99,
          background: value>=85?`linear-gradient(90deg,${T.goldDeep},${T.gold})` : value>=70?'#43A0FF':'#5B6173' }} />
      </div>
      <span style={{ width:26, textAlign:'right', fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:16, color:T.ink }}>{value}</span>
    </div>
  );
}

export function CardDetail({ card, onClose }) {
  const D = DFC, R = D.RARITY[card.rarity];
  const isC = card.type==='country';
  const stats = isC
    ? [['ATK',card.atk],['DEF',card.def],['MID',card.mid],['FORM',card.form*10]]
    : [['PAC',card.pac],['SHO',card.sho],['PAS',card.pas],['DEF',card.def]];
  return (
    <div style={{ position:'absolute', inset:0, zIndex:75, overflowY:'auto',
      background:`radial-gradient(120% 70% at 50% 0%, ${R.color2}55, #05070D 55%)` }} className="dfc-scroll dfc-fade-in">
      <button onClick={onClose} style={{ position:'absolute', top:54, left:18, zIndex:20,
        width:36, height:36, borderRadius:'50%', background:'rgba(255,255,255,0.08)', border:`1px solid ${T.line}`,
        color:T.ink, cursor:'pointer', fontFamily:'Archivo,sans-serif', fontSize:18, lineHeight:1 }}>←</button>

      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', padding:'92px 22px 30px' }}>
        <div className="dfc-float-soft"><GameCard card={card} w={210} /></div>

        <div style={{ marginTop:26, textAlign:'center' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:6, background:`${R.color}1F`,
            border:`1px solid ${R.color}66`, borderRadius:99, padding:'5px 12px' }}>
            <RarityDot rk={card.rarity} />
            <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:11, letterSpacing:'0.1em', color:R.color }}>{R.tier} · {R.name}</span>
          </div>
          <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:28, color:T.ink, marginTop:12, letterSpacing:'-0.01em' }}>
            {isC?card.name:`${card.first} ${card.last}`}</div>
          <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:13, color:T.muted, marginTop:3 }}>
            {isC?`Group ${card.group} · Nation Card`:`${card.pos} · ${card.nat} · OVR ${card.ovr}`}</div>
        </div>

        {/* multiplier + bonus */}
        <div style={{ display:'flex', gap:10, width:'100%', maxWidth:340, marginTop:22 }}>
          <div style={{ flex:1, background:T.surface, border:`1px solid ${T.line}`, borderRadius:13, padding:'13px', textAlign:'center' }}>
            <div style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:24, color:T.gold, lineHeight:1 }}>{R.mult}</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:9, letterSpacing:'0.1em', color:T.muted, marginTop:5 }}>POINT MULTIPLIER</div>
          </div>
          <div style={{ flex:1, background:T.surface, border:`1px solid ${T.line}`, borderRadius:13, padding:'13px', textAlign:'center' }}>
            <div style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:24, color:T.ink, lineHeight:1 }}>{R.chance}</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:9, letterSpacing:'0.1em', color:T.muted, marginTop:5 }}>PULL CHANCE</div>
          </div>
        </div>

        {/* stats */}
        <div style={{ width:'100%', maxWidth:340, marginTop:24 }}>
          <SectionLabel>Attributes</SectionLabel>
          {stats.map(([l,v])=>(<StatBar key={l} label={l} value={v} />))}
        </div>

        {/* powers */}
        {!isC && card.powers.length>0 && (
          <div style={{ width:'100%', maxWidth:340, marginTop:14 }}>
            <SectionLabel>Special Powers</SectionLabel>
            <div style={{ display:'flex', flexDirection:'column', gap:9 }}>
              {card.powers.map(p=>{
                const po = D.POWERS[p];
                return (
                  <div key={p} style={{ display:'flex', alignItems:'center', gap:12, background:T.surface,
                    border:`1px solid ${R.color}44`, borderRadius:13, padding:'13px 15px' }}>
                    <div style={{ width:34, height:34, borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center',
                      background:`${R.color}22` }}><CardIcon name={po.icon} size={17} color={R.color} /></div>
                    <div>
                      <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13, color:T.ink }}>{po.name}</div>
                      <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:11, color:T.muted, marginTop:2 }}>{po.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div style={{ width:'100%', maxWidth:340, marginTop:24, display:'flex', gap:10 }}>
          <Btn kind="dark" onClick={onClose} style={{ flex:1 }}>Close</Btn>
          <Btn onClick={onClose} style={{ flex:1.4 }}>Add to Squad</Btn>
        </div>
      </div>
    </div>
  );
}
