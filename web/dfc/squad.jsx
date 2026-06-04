"use client";
/* DRAFT FC — Squad builder (formation pitch + tap-to-swap). */

import React from "react";
import { DFC } from "./data";
import { T, TopBar, Screen, SectionLabel, RarityDot } from "./theme";
import { GameCard, CardIcon } from "./card";

const DFC_FORMATIONS = {
  '4-3-3': { GK:1, DEF:4, MID:3, FWD:3,
    pos:[ [50,89],
      [15,68],[38,71],[62,71],[85,68],
      [27,46],[50,49],[73,46],
      [22,20],[50,17],[78,20] ] },
  '4-4-2': { GK:1, DEF:4, MID:4, FWD:2,
    pos:[ [50,89],
      [15,68],[38,71],[62,71],[85,68],
      [15,46],[40,48],[60,48],[85,46],
      [36,19],[64,19] ] },
  '3-5-2': { GK:1, DEF:3, MID:5, FWD:2,
    pos:[ [50,89],
      [27,70],[50,72],[73,70],
      [12,48],[33,50],[50,46],[67,50],[88,48],
      [36,19],[64,19] ] },
};

const DFC_OWNED = {
  GK:['courtois','alisson'],
  DEF:['vandijk','dias','theo','kounde','dumfries'],
  MID:['rodri','bellingham','modric','foden','pedri','gavi'],
  FWD:['mbappe','messi','vini','martinez','saka'],
};
const DFC_GROUP_LABEL = { GK:'Goalkeeper', DEF:'Defender', MID:'Midfielder', FWD:'Forward' };

function PitchToken({ p, x, y, onClick }) {
  const D = DFC, R = D.RARITY[p.rarity];
  return (
    <div onClick={onClick} style={{ position:'absolute', left:`${x}%`, top:`${y}%`, transform:'translate(-50%,-50%)',
      display:'flex', flexDirection:'column', alignItems:'center', cursor:'pointer', width:64, zIndex:5 }}>
      <div style={{ position:'relative' }}>
        <div style={{ width:46, height:46, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
          background:`radial-gradient(circle at 50% 35%, ${p.accent}, rgba(0,0,0,0.35) 85%)`,
          border:`2px solid ${R.color}`, boxShadow:`0 3px 10px rgba(0,0,0,0.5), 0 0 12px ${R.glow}`,
          fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13, color:'#fff' }}>
          {(p.first?p.first[0]:'')+(p.last?p.last[0]:'')}
        </div>
        <div style={{ position:'absolute', top:-4, right:-6, background:R.color, color:R.ink, borderRadius:99,
          fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:10, padding:'0 5px', lineHeight:'15px' }}>{p.ovr}</div>
        <div style={{ position:'absolute', bottom:-3, left:'50%', transform:'translateX(-50%)', width:16, height:16, borderRadius:'50%',
          background:'rgba(5,8,14,0.92)', border:`1px solid ${T.lineHi}`, display:'flex', alignItems:'center', justifyContent:'center' }}>
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke={T.gold} strokeWidth="3" strokeLinecap="round"><path d="M7 10l5-5 5 5M7 14l5 5 5-5"/></svg>
        </div>
      </div>
      <div style={{ marginTop:6, display:'flex', alignItems:'center', gap:3, background:'rgba(5,8,14,0.78)',
        borderRadius:5, padding:'2px 6px', maxWidth:62 }}>
        <span style={{ fontSize:9 }}>{p.flag}</span>
        <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:9, color:'#fff',
          whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{p.last}</span>
      </div>
    </div>
  );
}

function SwapRow({ id, selected, inXi, onPick }) {
  const D = DFC, p = D.playerById[id], R = D.RARITY[p.rarity];
  return (
    <button onClick={()=>onPick(id)} style={{ width:'100%', display:'flex', alignItems:'center', gap:12, textAlign:'left',
      padding:'11px 13px', borderRadius:13, cursor:'pointer',
      background: selected?'rgba(240,199,102,0.12)':T.surface,
      border:`1.5px solid ${selected?T.gold:T.line}` }}>
      <div style={{ width:40, height:40, borderRadius:'50%', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center',
        background:`radial-gradient(circle at 50% 35%, ${p.accent}, rgba(0,0,0,0.35) 85%)`, border:`2px solid ${R.color}`,
        fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:12, color:'#fff' }}>
        {(p.first?p.first[0]:'')+(p.last?p.last[0]:'')}</div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:7 }}>
          <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13.5, color:T.ink }}>{p.last}</span>
          <RarityDot rk={p.rarity} size={7} />
        </div>
        <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:10.5, color:T.muted, marginTop:2 }}>{p.flag} {p.nat} · {p.pos}</div>
      </div>
      <div style={{ textAlign:'right' }}>
        <div style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:20, color:R.color, lineHeight:1 }}>{p.ovr}</div>
        {selected ? <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:8.5, letterSpacing:'0.08em', color:T.gold }}>SELECTED</span>
          : inXi ? <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:8.5, letterSpacing:'0.08em', color:T.muted2 }}>IN XI</span>
          : <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:8.5, letterSpacing:'0.08em', color:'#36C98C' }}>BENCH</span>}
      </div>
    </button>
  );
}

function SwapSheet({ picker, picks, onPick, onClose }) {
  if (!picker) return null;
  const g = picker.group;
  const options = DFC_OWNED[g];
  const currentId = picks[g][picker.idx];
  const inXiIds = picks[g];
  return (
    <div style={{ position:'absolute', inset:0, zIndex:60, display:'flex', flexDirection:'column', justifyContent:'flex-end' }}>
      <div onClick={onClose} style={{ position:'absolute', inset:0, background:'rgba(3,5,9,0.66)', backdropFilter:'blur(2px)' }} />
      <div className="dfc-sheet-up" style={{ position:'relative', background:T.bg2, borderTopLeftRadius:24, borderTopRightRadius:24,
        border:`1px solid ${T.lineHi}`, borderBottom:'none', padding:'12px 18px 30px', maxHeight:'72%', display:'flex', flexDirection:'column' }}>
        <div style={{ width:40, height:4, borderRadius:99, background:T.lineHi, margin:'2px auto 14px' }} />
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
          <div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:18, color:T.ink }}>Choose {DFC_GROUP_LABEL[g]}</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:11.5, color:T.muted, marginTop:2 }}>{options.length} owned · tap to swap into your XI</div>
          </div>
          <button onClick={onClose} style={{ width:32, height:32, borderRadius:'50%', background:T.surfaceHi, border:`1px solid ${T.line}`,
            color:T.muted, cursor:'pointer', fontSize:15 }}>✕</button>
        </div>
        <div style={{ flex:1, overflowY:'auto', display:'flex', flexDirection:'column', gap:9 }} className="dfc-scroll">
          {options.map(id=>(
            <SwapRow key={id} id={id} selected={id===currentId} inXi={inXiIds.includes(id)} onPick={onPick} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SquadScreen({ openProfile, openCard }) {
  const D = DFC;
  const [form, setForm] = React.useState('4-3-3');
  const [picks, setPicks] = React.useState(()=>({
    GK: DFC_OWNED.GK.slice(0,1), DEF: DFC_OWNED.DEF.slice(0,4),
    MID: DFC_OWNED.MID.slice(0,3), FWD: DFC_OWNED.FWD.slice(0,3),
  }));
  const [picker, setPicker] = React.useState(null);

  React.useEffect(()=>{
    const f = DFC_FORMATIONS[form];
    setPicks(prev=>{
      const next = {};
      ['GK','DEF','MID','FWD'].forEach(gr=>{
        let cur = prev[gr].slice(0, f[gr]);
        if (cur.length < f[gr]) cur = cur.concat(DFC_OWNED[gr].filter(id=>!cur.includes(id)).slice(0, f[gr]-cur.length));
        next[gr] = cur;
      });
      return next;
    });
  },[form]);

  const f = DFC_FORMATIONS[form];
  const slots = [];
  ['GK','DEF','MID','FWD'].forEach(gr=>{ picks[gr].forEach((id,idx)=> slots.push({ group:gr, idx, p:{ ...D.playerById[id], type:'player' } })); });
  const xi = slots.map(s=>s.p);

  const rating = Math.round(xi.reduce((a,p)=>a+p.ovr,0)/xi.length);
  const natCounts = xi.reduce((a,p)=>{a[p.nat]=(a[p.nat]||0)+1;return a;},{});
  const maxNat = Math.max(...Object.values(natCounts));
  const legends = xi.filter(p=>p.rarity==='n4'||p.rarity==='n3').length;

  const pickPlayer = (id) => {
    const g = picker.group;
    setPicks(prev=>{
      const arr = prev[g].slice();
      const ex = arr.indexOf(id);
      if (ex===picker.idx) return prev;
      if (ex>=0){ const t=arr[picker.idx]; arr[picker.idx]=arr[ex]; arr[ex]=t; }
      else arr[picker.idx]=id;
      return { ...prev, [g]:arr };
    });
    setPicker(null);
  };

  const benchIds = ['GK','DEF','MID','FWD'].flatMap(gr=>DFC_OWNED[gr].filter(id=>!picks[gr].includes(id)));

  return (
    <React.Fragment>
      <TopBar onProfile={openProfile} />
      <Screen>
        <div style={{ padding:'14px 2px 6px' }}>
          <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:24, color:T.ink, letterSpacing:'-0.01em' }}>My Squad</div>
          <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:12.5, color:T.muted, marginTop:3 }}>Tap a player to swap · locks at kickoff</div>
        </div>

        <div style={{ display:'flex', gap:10, margin:'14px 0' }}>
          {[['RATING',rating,T.gold],['CHEMISTRY',maxNat<=4?'OK':'!',maxNat<=4?'#36C98C':'#FF5165'],['ELITE+',legends,T.ink]].map(([l,v,c])=>(
            <div key={l} style={{ flex:1, background:T.surface, border:`1px solid ${T.line}`, borderRadius:13, padding:'12px 8px', textAlign:'center' }}>
              <div style={{ fontFamily:'Saira Condensed,sans-serif', fontWeight:700, fontSize:26, lineHeight:1, color:c }}>{v}</div>
              <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:9, letterSpacing:'0.1em', color:T.muted, marginTop:4 }}>{l}</div>
            </div>
          ))}
        </div>

        <div style={{ display:'flex', gap:8, marginBottom:14 }}>
          {Object.keys(DFC_FORMATIONS).map(k=>(
            <button key={k} onClick={()=>setForm(k)} style={{ flex:1, padding:'10px', borderRadius:11, cursor:'pointer',
              background: form===k?'rgba(240,199,102,0.13)':T.surface, border:`1.5px solid ${form===k?T.gold:T.line}`,
              fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:13, letterSpacing:'0.04em', color: form===k?T.gold:T.muted }}>{k}</button>
          ))}
        </div>

        <div style={{ position:'relative', width:'100%', aspectRatio:'0.66', borderRadius:18, overflow:'hidden',
          border:`1px solid ${T.line}`,
          background:`linear-gradient(165deg, #15613B 0%, #0E4D2E 50%, #0A3D24 100%)` }}>
          <div style={{ position:'absolute', inset:0, opacity:0.5,
            backgroundImage:'repeating-linear-gradient(180deg, rgba(255,255,255,0.05) 0 9%, transparent 9% 18%)' }} />
          <div style={{ position:'absolute', left:'8%', right:'8%', top:'4%', bottom:'4%', border:'2px solid rgba(255,255,255,0.18)', borderRadius:6 }} />
          <div style={{ position:'absolute', left:'8%', right:'8%', top:'50%', height:2, background:'rgba(255,255,255,0.18)' }} />
          <div style={{ position:'absolute', left:'50%', top:'50%', width:70, height:70, transform:'translate(-50%,-50%)', border:'2px solid rgba(255,255,255,0.18)', borderRadius:'50%' }} />
          <div style={{ position:'absolute', left:'28%', right:'28%', top:'4%', height:'12%', border:'2px solid rgba(255,255,255,0.16)', borderTop:'none' }} />
          <div style={{ position:'absolute', left:'28%', right:'28%', bottom:'4%', height:'12%', border:'2px solid rgba(255,255,255,0.16)', borderBottom:'none' }} />
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(80% 50% at 50% 30%, rgba(255,255,255,0.06), transparent 70%)' }} />
          {slots.map((s,i)=>(<PitchToken key={s.group+i} p={s.p} x={f.pos[i][0]} y={f.pos[i][1]} onClick={()=>setPicker({ group:s.group, idx:s.idx })} />))}
        </div>

        <div style={{ display:'flex', alignItems:'center', gap:9, marginTop:14, padding:'12px 14px',
          background:T.surface, border:`1px solid ${T.line}`, borderRadius:13 }}>
          <CardIcon name="shield" size={15} color={maxNat<=4?'#36C98C':'#FF5165'} />
          <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:12, color:T.muted, flex:1 }}>Diversity rule · max 4 cards per nation</span>
          <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:12, color: maxNat<=4?'#36C98C':'#FF5165' }}>{maxNat}/4 max</span>
        </div>

        <div style={{ marginTop:20 }}>
          <SectionLabel>Bench · {benchIds.length}</SectionLabel>
          <div style={{ display:'flex', gap:12, overflowX:'auto', padding:'2px 0 4px' }} className="dfc-scroll">
            {benchIds.map(id=>{
              const p={...D.playerById[id],type:'player'};
              return <GameCard key={id} card={p} w={84} onClick={()=>openCard(p)} />;
            })}
          </div>
        </div>
      </Screen>

      <SwapSheet picker={picker} picks={picks} onPick={pickPlayer} onClose={()=>setPicker(null)} />
    </React.Fragment>
  );
}
