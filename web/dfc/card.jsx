"use client";
/* DRAFT FC — card components. GameCard, CardIcon. */

import React from "react";
import { DFC } from "./data";

export function CardIcon({ name, size = 14, color = 'currentColor' }) {
  const s = { width: size, height: size, display: 'block' };
  switch (name) {
    case 'bolt': return (
      <svg viewBox="0 0 24 24" style={s}><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" fill={color}/></svg>);
    case 'shield': return (
      <svg viewBox="0 0 24 24" style={s}><path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5l-8-3Z" fill={color}/></svg>);
    case 'target': return (
      <svg viewBox="0 0 24 24" style={s}><circle cx="12" cy="12" r="9" fill="none" stroke={color} strokeWidth="2.4"/><circle cx="12" cy="12" r="3" fill={color}/></svg>);
    case 'flame': return (
      <svg viewBox="0 0 24 24" style={s}><path d="M12 2c1 4-3 5-3 9a3 3 0 0 0 6 0c0-1-.5-2-1-2.5C15 11 17 13 17 16a5 5 0 0 1-10 0c0-5 5-7 5-14Z" fill={color}/></svg>);
    case 'star': return (
      <svg viewBox="0 0 24 24" style={s}><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 21.4l1.4-6.8L2.2 9.9l6.9-.8L12 2Z" fill={color}/></svg>);
    case 'predict': return (
      <svg viewBox="0 0 24 24" style={s} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 21V9m7 12V4m7 17v-7"/></svg>);
    case 'squad': return (
      <svg viewBox="0 0 24 24" style={s} fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 12h18M12 4v16"/><circle cx="12" cy="12" r="2.2" fill={color}/></svg>);
    case 'ranks': return (
      <svg viewBox="0 0 24 24" style={s} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4ZM7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3"/></svg>);
    default: return null;
  }
}

// portrait placeholder — initials monogram on team-accent gradient (no fake photo)
function CardPortrait({ card, w, accent }) {
  const initials = card.type === 'country'
    ? null
    : (card.first ? card.first[0] : '') + (card.last ? card.last[0] : '');
  if (card.type === 'country') {
    return (
      <div style={{
        position:'absolute', inset:0, display:'flex', alignItems:'flex-start',
        justifyContent:'center', paddingTop: w*0.10,
        fontSize: w*0.62, lineHeight:1, filter:'drop-shadow(0 4px 12px rgba(0,0,0,0.5))',
      }}>{card.flag}</div>
    );
  }
  return (
    <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
      {/* faint jersey-style backdrop monogram */}
      <div style={{
        position:'absolute', top: w*0.30, fontWeight:900, fontFamily:'Saira Condensed, sans-serif',
        fontSize: w*0.95, lineHeight:1, color:'rgba(255,255,255,0.05)', letterSpacing:'-0.04em',
      }}>{card.last.slice(0,3)}</div>
      <div style={{
        width: w*0.52, height: w*0.52, borderRadius:'50%', marginTop: w*0.04,
        background:`radial-gradient(circle at 50% 35%, ${accent}, rgba(0,0,0,0.2) 80%)`,
        border:`${Math.max(1.5,w*0.012)}px solid rgba(255,255,255,0.22)`,
        boxShadow:`0 ${w*0.04}px ${w*0.08}px rgba(0,0,0,0.45)`,
        display:'flex', alignItems:'center', justifyContent:'center',
        fontFamily:'Archivo, sans-serif', fontWeight:800, color:'#fff',
        fontSize: w*0.20, letterSpacing:'-0.02em', textShadow:'0 2px 6px rgba(0,0,0,0.5)',
      }}>{initials}</div>
    </div>
  );
}

function StatCell({ label, value, w }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap: w*0.005 }}>
      <span style={{ fontFamily:'Saira Condensed, sans-serif', fontWeight:700, fontSize:w*0.135, lineHeight:1, color:'#fff' }}>{value}</span>
      <span style={{ fontFamily:'Archivo, sans-serif', fontWeight:700, fontSize:w*0.062, letterSpacing:'0.12em', opacity:0.72 }}>{label}</span>
    </div>
  );
}

export function GameCard({ card, w = 150, onClick, shine = true, style = {} }) {
  const R = DFC.RARITY[card.rarity];
  const accent = card.accent || R.color;
  const h = w * 1.4;
  const isCountry = card.type === 'country';
  const rad = w * 0.085;

  // ── Joker card variant ──
  if (card.type === 'joker') {
    return (
      <div onClick={onClick} style={{ width:w, height:h, position:'relative', borderRadius:rad, flexShrink:0,
        cursor:onClick?'pointer':'default', ...style }}>
        <div style={{ position:'absolute', inset:-w*0.04, borderRadius:rad*1.4, background:R.glow, filter:`blur(${w*0.09}px)`, opacity:0.6, zIndex:0 }} />
        <div className={shine?'dfc-card-shine':''} style={{ position:'absolute', inset:0, borderRadius:rad, zIndex:1, overflow:'hidden',
          background:`linear-gradient(160deg, ${R.color2} 0%, #0B0E16 50%, #070910)`,
          border:`${Math.max(1,w*0.008)}px solid ${R.color}`,
          boxShadow:`inset 0 0 ${w*0.12}px rgba(0,0,0,0.6), inset 0 ${w*0.012}px 0 rgba(255,255,255,0.18)` }}>
          <div className="dfc-holo" style={{ position:'absolute', inset:0, opacity:0.16,
            backgroundImage:`repeating-linear-gradient(115deg, ${R.color} 0 1px, transparent 1px 7px)` }} />
          <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:w*0.04, padding:w*0.1, textAlign:'center' }}>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:w*0.13, letterSpacing:'0.18em', color:R.color }}>JOKER</div>
            <div style={{ width:w*0.42, height:w*0.42, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
              background:`radial-gradient(circle at 50% 35%, ${R.color}, ${R.color2})`, boxShadow:`0 ${w*0.04}px ${w*0.08}px rgba(0,0,0,0.5)` }}>
              <CardIcon name={card.icon} size={w*0.22} color={R.ink} />
            </div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:w*0.11, color:'#fff', letterSpacing:'0.02em' }}>{card.title}</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:w*0.062, color:'rgba(255,255,255,0.7)', lineHeight:1.4 }}>{card.effect}</div>
          </div>
          <div style={{ position:'absolute', top:w*0.085, right:w*0.085, zIndex:3,
            fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:w*0.072, letterSpacing:'0.1em',
            color:R.ink, background:R.color, padding:`${w*0.018}px ${w*0.05}px`, borderRadius:w*0.5 }}>BONUS</div>
        </div>
      </div>
    );
  }

  const stats = isCountry
    ? [['ATK', card.atk], ['DEF', card.def], ['MID', card.mid], ['FRM', card.form]]
    : [['PAC', card.pac], ['SHO', card.sho], ['PAS', card.pas], ['DEF', card.def]];

  return (
    <div onClick={onClick} style={{
      width: w, height: h, position:'relative', borderRadius: rad, flexShrink:0,
      cursor: onClick ? 'pointer' : 'default', ...style,
    }}>
      {/* glow */}
      <div style={{ position:'absolute', inset:-w*0.04, borderRadius:rad*1.4,
        background:R.glow, filter:`blur(${w*0.09}px)`, opacity:0.55, zIndex:0 }} />
      {/* frame */}
      <div className={shine ? 'dfc-card-shine' : ''} style={{
        position:'absolute', inset:0, borderRadius:rad, zIndex:1, overflow:'hidden',
        background:`linear-gradient(160deg, ${R.color2} 0%, #0B0E16 46%, #070910 100%)`,
        border:`${Math.max(1,w*0.008)}px solid ${R.color}`,
        boxShadow:`inset 0 0 ${w*0.12}px rgba(0,0,0,0.6), inset 0 ${w*0.012}px 0 rgba(255,255,255,0.18)`,
      }}>
        {/* foil sheen top */}
        <div style={{ position:'absolute', top:0, left:0, right:0, height:h*0.5,
          background:R.foil, opacity:0.18, mixBlendMode:'overlay' }} />
        {/* holo diagonal lines for n3/n4 */}
        {(card.rarity==='n3'||card.rarity==='n4') && (
          <div className="dfc-holo" style={{ position:'absolute', inset:0, opacity:0.16,
            backgroundImage:`repeating-linear-gradient(115deg, ${R.color} 0 1px, transparent 1px 7px)` }} />
        )}

        {/* top-left identity */}
        <div style={{ position:'absolute', top:w*0.085, left:w*0.085, zIndex:3,
          display:'flex', flexDirection:'column', alignItems:'center', gap:w*0.01 }}>
          <span style={{ fontFamily:'Saira Condensed, sans-serif', fontWeight:700,
            fontSize:w*0.27, lineHeight:0.82, color:R.color,
            textShadow:`0 ${w*0.01}px ${w*0.03}px rgba(0,0,0,0.6)` }}>
            {isCountry ? card.hist : card.ovr}
          </span>
          <span style={{ fontFamily:'Archivo, sans-serif', fontWeight:800, fontSize:w*0.085,
            letterSpacing:'0.06em', color:'rgba(255,255,255,0.92)' }}>
            {isCountry ? 'HIST' : card.pos}
          </span>
          <span style={{ fontSize:w*0.11, marginTop:w*0.01 }}>{card.flag}</span>
          {/* powers */}
          {!isCountry && card.powers.slice(0,2).map((p,i)=>(
            <span key={i} style={{ marginTop:w*0.015, color:R.color, opacity:0.95 }}>
              <CardIcon name={DFC.POWERS[p].icon} size={w*0.10} color={R.color} />
            </span>
          ))}
        </div>

        {/* portrait */}
        <CardPortrait card={card} w={w} accent={accent} />

        {/* name plate */}
        <div style={{ position:'absolute', left:0, right:0, bottom:h*0.205, zIndex:3, textAlign:'center' }}>
          <div style={{ fontFamily:'Archivo, sans-serif', fontWeight:800, color:'#fff',
            fontSize: isCountry ? w*0.13 : w*0.135, letterSpacing:'0.02em', lineHeight:1,
            textShadow:'0 2px 6px rgba(0,0,0,0.6)' }}>
            {isCountry ? card.name : card.last}
          </div>
          <div style={{ width:w*0.34, height:Math.max(1.5,w*0.012), margin:`${w*0.05}px auto 0`,
            background:`linear-gradient(90deg,transparent,${R.color},transparent)` }} />
        </div>

        {/* stats row */}
        <div style={{ position:'absolute', left:0, right:0, bottom:h*0.055, zIndex:3,
          display:'flex', justifyContent:'space-evenly', padding:`0 ${w*0.06}px` }}>
          {stats.map(([l,v],i)=>(<StatCell key={i} label={l} value={v} w={w} />))}
        </div>

        {/* rarity tier chip */}
        <div style={{ position:'absolute', top:w*0.085, right:w*0.085, zIndex:3,
          fontFamily:'Archivo, sans-serif', fontWeight:800, fontSize:w*0.072,
          letterSpacing:'0.1em', color:R.ink, background:R.color,
          padding:`${w*0.018}px ${w*0.05}px`, borderRadius:w*0.5 }}>
          {R.tier}
        </div>
      </div>
    </div>
  );
}
