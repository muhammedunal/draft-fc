"use client";
/* DRAFT FC — shared UI chrome + theme. */

import React from "react";
import { DFC } from "./data";

export const T = {
  bg:'#07090F', bg2:'#0C0F17', surface:'#141925', surfaceHi:'#1C2230',
  line:'rgba(255,255,255,0.08)', lineHi:'rgba(255,255,255,0.14)',
  ink:'#F4F2EC', muted:'#8990A3', muted2:'#5B6173',
  gold:'#F0C766', goldDeep:'#C9962F', goldGlow:'rgba(240,199,102,0.4)',
};

// Locale-independent thousands grouping. `toLocaleString()` formats with the
// runtime's locale, so the Node server (e.g. "1.240") and the browser
// (e.g. "1,240") disagree and break hydration — always use this instead.
export const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

export function NavIcon({ name, active, size = 24 }) {
  const c = active ? T.gold : T.muted;
  const sw = active ? 2.3 : 2;
  const s = { width:size, height:size, display:'block' };
  switch (name) {
    case 'home': return (<svg viewBox="0 0 24 24" style={s} fill="none" stroke={c} strokeWidth={sw} strokeLinejoin="round"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1v-9.5Z"/></svg>);
    case 'predict': return (<svg viewBox="0 0 24 24" style={s} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M5 21V9m7 12V4m7 17v-7"/></svg>);
    case 'squad': return (<svg viewBox="0 0 24 24" style={s} fill="none" stroke={c} strokeWidth={sw} strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 12h18M12 4v16"/><circle cx="12" cy="12" r="2.2" fill={active?c:'none'}/></svg>);
    case 'cards': return (<svg viewBox="0 0 24 24" style={s} fill="none" stroke={c} strokeWidth={sw} strokeLinejoin="round"><rect x="3" y="5" width="11" height="15" rx="2"/><path d="M17 7l3.4 1.2a1 1 0 0 1 .6 1.3l-3.6 9.9"/></svg>);
    case 'ranks': return (<svg viewBox="0 0 24 24" style={s} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4ZM7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3"/></svg>);
    default: return null;
  }
}

export function BottomNav({ tab, onChange }) {
  const tabs = [
    { key:'home', label:'Home' },
    { key:'predict', label:'Predict' },
    { key:'squad', label:'Squad' },
    { key:'cards', label:'Cards' },
    { key:'ranks', label:'Ranks' },
  ];
  return (
    <div style={{
      position:'absolute', bottom:0, left:0, right:0, zIndex:40,
      paddingBottom:26, paddingTop:10,
      background:'linear-gradient(0deg, #04060B 62%, rgba(4,6,11,0))',
    }}>
      <div style={{ display:'flex', justifyContent:'space-around', alignItems:'flex-end', padding:'0 6px' }}>
        {tabs.map(t => (
          <button key={t.key} onClick={()=>onChange(t.key)} style={{
            flex:1, background:'none', border:'none', cursor:'pointer', padding:'4px 0',
            display:'flex', flexDirection:'column', alignItems:'center', gap:5,
          }}>
            <NavIcon name={t.key} active={tab===t.key} size={23} />
            <span style={{ fontFamily:'Archivo, sans-serif', fontWeight:tab===t.key?700:600,
              fontSize:10, letterSpacing:'0.04em', color: tab===t.key ? T.gold : T.muted }}>{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Coin({ size = 15 }) {
  return (<span style={{ display:'inline-flex', width:size, height:size, borderRadius:'50%',
    background:`radial-gradient(circle at 35% 30%, #FBE6A6, ${T.gold} 55%, ${T.goldDeep})`,
    boxShadow:'inset 0 0 0 1px rgba(0,0,0,0.2)', flexShrink:0 }} />);
}

export function TopBar({ onProfile, coins = 1240 }) {
  const u = DFC.user;
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
      padding:'52px 18px 0', flexShrink:0 }}>
      <div style={{ display:'flex', alignItems:'baseline', gap:7 }}>
        <span style={{ fontFamily:'Archivo, sans-serif', fontWeight:900, fontSize:22,
          letterSpacing:'-0.02em', color:T.ink }}>DRAFT</span>
        <span style={{ fontFamily:'Archivo, sans-serif', fontWeight:900, fontSize:22,
          letterSpacing:'-0.02em', color:T.gold }}>FC</span>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
        <div style={{ display:'flex', alignItems:'center', gap:6, background:T.surface,
          border:`1px solid ${T.line}`, borderRadius:99, padding:'5px 11px' }}>
          <Coin />
          <span style={{ fontFamily:'Saira Condensed, sans-serif', fontWeight:700, fontSize:15, color:T.ink }}>
            {fmt(coins)}</span>
        </div>
        <button onClick={onProfile} style={{ width:34, height:34, borderRadius:'50%',
          border:`1.5px solid ${T.gold}`, background:T.surfaceHi, cursor:'pointer',
          display:'flex', alignItems:'center', justifyContent:'center', padding:0,
          fontFamily:'Archivo, sans-serif', fontWeight:800, fontSize:13, color:T.gold }}>
          {u.flag}
        </button>
      </div>
    </div>
  );
}

export function Btn({ children, onClick, kind = 'gold', full, disabled, style = {} }) {
  const base = {
    fontFamily:'Archivo, sans-serif', fontWeight:800, fontSize:14, letterSpacing:'0.06em',
    border:'none', borderRadius:12, padding:'14px 22px', cursor: disabled?'default':'pointer',
    width: full ? '100%' : undefined, textTransform:'uppercase', transition:'transform .12s ease',
    opacity: disabled ? 0.4 : 1, ...style,
  };
  const kinds = {
    gold: { background:`linear-gradient(180deg, #F6D585, ${T.gold} 60%, ${T.goldDeep})`,
      color:'#1A1206', boxShadow:`0 6px 22px ${T.goldGlow}` },
    dark: { background:T.surfaceHi, color:T.ink, boxShadow:`inset 0 0 0 1px ${T.lineHi}` },
    ghost:{ background:'transparent', color:T.muted, boxShadow:`inset 0 0 0 1px ${T.line}` },
  };
  return (<button onClick={disabled?undefined:onClick}
    onMouseDown={e=>!disabled&&(e.currentTarget.style.transform='scale(0.97)')}
    onMouseUp={e=>e.currentTarget.style.transform='scale(1)'}
    onMouseLeave={e=>e.currentTarget.style.transform='scale(1)'}
    style={{ ...base, ...kinds[kind] }}>{children}</button>);
}

export function SectionLabel({ children, action, onAction }) {
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
      padding:'0 2px 11px' }}>
      <span style={{ fontFamily:'Archivo, sans-serif', fontWeight:800, fontSize:12.5,
        letterSpacing:'0.16em', color:T.muted, textTransform:'uppercase', whiteSpace:'nowrap' }}>{children}</span>
      {action && <button onClick={onAction} style={{ background:'none', border:'none', cursor:'pointer',
        fontFamily:'Archivo, sans-serif', fontWeight:700, fontSize:12, letterSpacing:'0.04em',
        color:T.gold }}>{action}</button>}
    </div>
  );
}

// rarity dot legend chip
export function RarityDot({ rk, size = 8 }) {
  const c = DFC.RARITY[rk].color;
  return (<span style={{ width:size, height:size, borderRadius:'50%', background:c,
    boxShadow:`0 0 6px ${c}`, display:'inline-block' }} />);
}

// A scroll container for screen content (leaves room for nav)
export function Screen({ children, pad = true, scroll = true }) {
  return (
    <div style={{ flex:1, minHeight:0, overflowY: scroll?'auto':'hidden',
      overflowX:'hidden', WebkitOverflowScrolling:'touch',
      padding: pad ? '0 18px 118px' : '0 0 118px' }} className="dfc-scroll">
      {children}
    </div>
  );
}
