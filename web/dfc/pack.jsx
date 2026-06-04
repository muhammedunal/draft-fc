"use client";
/* DRAFT FC — Pack opening (the hero moment). */

import React from "react";
import { DFC } from "./data";
import { T, Btn, RarityDot } from "./theme";
import { GameCard, CardIcon } from "./card";

function CardBack({ w }) {
  const h = w*1.4, rad=w*0.085;
  return (
    <div style={{ width:w, height:h, borderRadius:rad, position:'relative', overflow:'hidden',
      background:`linear-gradient(155deg,#1A2233,#0A0D15 60%,#070910)`,
      border:`${Math.max(1,w*0.008)}px solid ${T.goldDeep}`,
      boxShadow:`inset 0 0 ${w*0.1}px rgba(0,0,0,0.7)` }}>
      <div style={{ position:'absolute', inset:0, opacity:0.1,
        backgroundImage:`repeating-linear-gradient(115deg, ${T.gold} 0 1px, transparent 1px 9px)` }} />
      <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column',
        alignItems:'center', justifyContent:'center', gap:w*0.02 }}>
        <div style={{ display:'flex', alignItems:'baseline', gap:w*0.03 }}>
          <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:w*0.16, color:T.ink, letterSpacing:'-0.02em' }}>DRAFT</span>
          <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:w*0.16, color:T.gold, letterSpacing:'-0.02em' }}>FC</span>
        </div>
        <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:w*0.055, letterSpacing:'0.3em', color:T.muted2 }}>WORLD CUP 2026</div>
        <div style={{ marginTop:w*0.05, color:T.goldDeep }}><CardIcon name="star" size={w*0.18} color={T.goldDeep} /></div>
      </div>
    </div>
  );
}

export function PackScreen({ onClose, openCard, kind = 'welcome' }) {
  const D = DFC;
  const PK = D.packs[kind] || D.packs.welcome;
  // draws per pack kind
  const draws = {
    welcome: [
      { ...D.countryById['jpn'], type:'country' },
      { ...D.playerById['saka'], type:'player' },
      { ...D.countryById['bel'], type:'country' },
      { ...D.playerById['foden'], type:'player' },
      { ...D.countryById['ned'], type:'country' },
      { ...D.playerById['pedri'], type:'player' },
      { ...D.countryById['cro'], type:'country' },
      { ...D.playerById['martinez'], type:'player' },
      { ...D.joker },
    ],
    bronze: [
      { ...D.countryById['jpn'], type:'country' },
      { ...D.playerById['saka'], type:'player' },
    ],
    silver: [
      { ...D.countryById['bel'], type:'country' },
      { ...D.playerById['foden'], type:'player' },
      { ...D.countryById['ned'], type:'country' },
    ],
    gold: [
      { ...D.countryById['usa'], type:'country' },
      { ...D.playerById['saka'], type:'player' },
      { ...D.playerById['foden'], type:'player' },
      { ...D.playerById['bellingham'], type:'player' },
    ],
    legend: [
      { ...D.countryById['ned'], type:'country' },
      { ...D.playerById['foden'], type:'player' },
      { ...D.playerById['dias'], type:'player' },
      { ...D.playerById['vini'], type:'player' },
      { ...D.playerById['mbappe'], type:'player' },
    ],
  };
  const draw = React.useMemo(()=> draws[kind] || draws.welcome, [kind]);

  const [stage, setStage] = React.useState('sealed'); // sealed|opening|reveal|summary
  const [idx, setIdx] = React.useState(0);
  const [flipped, setFlipped] = React.useState(false);
  const [flash, setFlash] = React.useState(false);

  const cur = draw[idx];
  const R = cur ? D.RARITY[cur.rarity] : D.RARITY.n1;

  React.useEffect(()=>{
    if (stage!=='reveal') return;
    setFlipped(false); setFlash(false);
    const t1 = setTimeout(()=>{
      setFlipped(true);
      if (draw[idx].rarity==='n4' || draw[idx].rarity==='n3'){ setFlash(true); setTimeout(()=>setFlash(false),520); }
    }, 480);
    return ()=>clearTimeout(t1);
  },[stage, idx]);

  const open = () => { setStage('opening'); setTimeout(()=>{ setStage('reveal'); setIdx(0); }, 1050); };
  const next = () => {
    if (!flipped) { setFlipped(true); return; }
    if (idx < draw.length-1) setIdx(idx+1);
    else setStage('summary');
  };

  const counts = draw.reduce((a,c)=>{a[c.rarity]=(a[c.rarity]||0)+1;return a;},{});

  return (
    <div style={{ position:'absolute', inset:0, zIndex:80, overflow:'hidden',
      background:`radial-gradient(120% 90% at 50% 42%, ${stage==='reveal'?R.color2:'#0C1322'} 0%, #05070D 62%)`,
      transition:'background .5s ease' }}>
      {/* close */}
      <button onClick={onClose} style={{ position:'absolute', top:54, right:18, zIndex:20,
        width:36, height:36, borderRadius:'50%', background:'rgba(255,255,255,0.08)', border:`1px solid ${T.line}`,
        color:T.muted, cursor:'pointer', fontFamily:'Archivo,sans-serif', fontSize:18, lineHeight:1 }}>✕</button>

      {/* ── SEALED ── */}
      {stage==='sealed' && (
        <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:30 }}>
          <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:11, letterSpacing:'0.3em', color:D.RARITY[PK.rarity].color }}>{PK.name}</div>
          <div className="dfc-float" style={{ position:'relative' }}>
            <div style={{ position:'absolute', inset:-40, borderRadius:'50%', background:D.RARITY[PK.rarity].glow, filter:'blur(46px)', opacity:0.55 }} />
            <div style={{ position:'relative' }}><CardBack w={210} /></div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:16, marginTop:6 }}>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:13, color:T.muted }}>{draw.length} cards · {PK.sub}</div>
            {/* rarity odds */}
            <div style={{ display:'flex', gap:7, flexWrap:'wrap', justifyContent:'center', maxWidth:300 }}>
              {PK.odds.map(([rk,pct])=>(
                <div key={rk} style={{ display:'flex', alignItems:'center', gap:5, background:'rgba(255,255,255,0.05)',
                  border:`1px solid ${D.RARITY[rk].color}44`, borderRadius:99, padding:'5px 10px' }}>
                  <RarityDot rk={rk} size={6} />
                  <span style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:12, color:T.ink }}>{pct}</span>
                </div>
              ))}
            </div>
            {PK.guarantee && (
              <div style={{ display:'flex', alignItems:'center', gap:6, color:D.RARITY.n4.color }}>
                <CardIcon name="star" size={12} color={D.RARITY.n4.color} />
                <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:11, letterSpacing:'0.04em' }}>{PK.guarantee}</span>
              </div>
            )}
            <Btn onClick={open} style={{ padding:'15px 40px', marginTop:2 }}>Tap to Open</Btn>
          </div>
        </div>
      )}

      {/* ── OPENING burst ── */}
      {stage==='opening' && (
        <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
          <div className="dfc-burst" style={{ width:220, height:300, position:'relative' }}>
            <div style={{ position:'absolute', inset:'-60%', background:`conic-gradient(from 0deg, transparent, ${T.gold}, transparent, ${T.gold}, transparent)`,
              borderRadius:'50%' }} className="dfc-ray-spin" />
            <div style={{ position:'absolute', inset:0, borderRadius:18, background:'#fff', filter:'blur(8px)' }} className="dfc-burst-core" />
          </div>
        </div>
      )}

      {/* ── REVEAL ── */}
      {stage==='reveal' && (
        <div onClick={next} style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column',
          alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
          {flash && <div style={{ position:'absolute', inset:0, background:R.color, zIndex:30 }} className="dfc-flash" />}
          {/* progress */}
          <div style={{ position:'absolute', top:62, left:0, right:0, display:'flex', justifyContent:'center', gap:7 }}>
            {draw.map((c,i)=>(<span key={i} style={{ width: i===idx?20:7, height:7, borderRadius:99,
              background: i<idx?T.gold : i===idx?T.ink : T.surfaceHi, transition:'all .3s ease' }} />))}
          </div>
          {/* rays for high rarity */}
          {(cur.rarity==='n3'||cur.rarity==='n4') && flipped && (
            <div style={{ position:'absolute', width:480, height:480, opacity:0.4,
              background:`conic-gradient(from 0deg, transparent 0 14deg, ${R.color}22 14deg 22deg, transparent 22deg 36deg)`,
              borderRadius:'50%' }} className="dfc-ray-spin" />
          )}
          {/* card flip */}
          <div style={{ perspective:1400 }}>
            <div key={idx} className="dfc-reveal-pop" style={{ position:'relative', width:236, height:236*1.4,
              transformStyle:'preserve-3d', transition:'transform .6s cubic-bezier(.2,.8,.25,1)',
              transform:`rotateY(${flipped?0:180}deg)` }}>
              <div style={{ position:'absolute', inset:0, backfaceVisibility:'hidden', transform:'rotateY(180deg)' }}>
                <CardBack w={236} />
              </div>
              <div style={{ position:'absolute', inset:0, backfaceVisibility:'hidden' }}>
                <GameCard card={cur} w={236} />
              </div>
            </div>
          </div>
          {/* rarity banner */}
          <div style={{ marginTop:30, textAlign:'center', opacity:flipped?1:0, transition:'opacity .4s ease .2s' }}>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:26, letterSpacing:'0.14em',
              color:R.color, textShadow:`0 0 24px ${R.glow}` }}>{cur.type==='joker'?'JOKER':R.name}</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:11, letterSpacing:'0.1em', color:T.muted, marginTop:5 }}>
              {cur.type==='joker'?cur.title:(cur.type==='country'?cur.name:`${cur.first} ${cur.last}`)} · {cur.type==='joker'?'BONUS':R.tier}</div>
          </div>
          <div style={{ position:'absolute', bottom:54, fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:11,
            letterSpacing:'0.16em', color:T.muted2 }} className="dfc-pulse">{idx<draw.length-1?'TAP TO CONTINUE':'TAP TO FINISH'}</div>
        </div>
      )}

      {/* ── SUMMARY ── */}
      {stage==='summary' && (
        <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', padding:'70px 22px 28px' }}>
          <div style={{ textAlign:'center', marginBottom:8 }}>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:26, color:T.ink, letterSpacing:'0.02em' }}>Pack Complete</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:13, color:T.muted, marginTop:4 }}>{draw.length} cards added to your collection</div>
          </div>
          {/* rarity tally */}
          <div style={{ display:'flex', justifyContent:'center', gap:8, margin:'14px 0 22px', flexWrap:'wrap' }}>
            {['n4','n3','n2','n1'].filter(r=>counts[r]).map(r=>(
              <div key={r} style={{ display:'flex', alignItems:'center', gap:6, background:T.surface,
                border:`1px solid ${D.RARITY[r].color}55`, borderRadius:99, padding:'6px 12px' }}>
                <RarityDot rk={r} />
                <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:11, color:T.ink }}>{counts[r]}× {D.RARITY[r].tier}</span>
              </div>
            ))}
          </div>
          <div style={{ flex:1, overflowY:'auto', display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14,
            justifyItems:'center', alignContent:'start', paddingBottom:10 }} className="dfc-scroll">
            {draw.map((c,i)=>(
              <div key={i} className="dfc-pop-stagger" style={{ animationDelay:`${i*70}ms` }}>
                <GameCard card={c} w={92} onClick={()=>openCard(c)} />
              </div>
            ))}
          </div>
          <Btn full onClick={onClose} style={{ marginTop:8 }}>Add to Collection</Btn>
        </div>
      )}
    </div>
  );
}
