"use client";
/* DRAFT FC — first-run onboarding. */

import React from "react";
import { DFC } from "./data";
import { T, Btn } from "./theme";
import { GameCard, CardIcon } from "./card";
import { PackScreen } from "./pack";

function OnbStep({ children }) {
  return <div className="dfc-fade-in" style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column' }}>{children}</div>;
}

function ValueRow({ icon, title, desc, color }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 16px', background:T.surface,
      border:`1px solid ${T.line}`, borderRadius:15 }}>
      <div style={{ width:44, height:44, borderRadius:12, flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center',
        background:`${color}1A`, border:`1px solid ${color}44` }}>
        <CardIcon name={icon} size={21} color={color} />
      </div>
      <div style={{ flex:1 }}>
        <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:800, fontSize:15, color:T.ink }}>{title}</div>
        <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:12, color:T.muted, marginTop:2, lineHeight:1.35 }}>{desc}</div>
      </div>
    </div>
  );
}

export function OnboardingFlow({ onComplete }) {
  const D = DFC;
  const [phase, setPhase] = React.useState('intro0');
  const fan = [
    { ...D.playerById['vini'], type:'player' },
    { ...D.playerById['mbappe'], type:'player' },
    { ...D.playerById['messi'], type:'player' },
  ];

  if (phase === 'pack') return <PackScreen kind="welcome" onClose={()=>setPhase('done')} openCard={()=>{}} />;

  return (
    <div style={{ position:'absolute', inset:0, zIndex:90, background:`radial-gradient(120% 80% at 50% 0%, #13182A 0%, #05070D 60%)` }}>
      {/* progress dots */}
      <div style={{ position:'absolute', top:60, left:0, right:0, display:'flex', justifyContent:'center', gap:8, zIndex:5 }}>
        {['intro0','intro1','done'].map(p=>{
          const order={intro0:0,intro1:1,done:2}, cur=order[phase==='pack'?'intro1':phase];
          const on = order[p]<=cur;
          return <span key={p} style={{ width:on?20:7, height:7, borderRadius:99, background:on?T.gold:T.surfaceHi, transition:'all .3s ease' }} />;
        })}
      </div>

      {/* ── SPLASH ── */}
      {phase==='intro0' && (
        <OnbStep>
          <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:6, padding:'0 26px' }}>
            <div style={{ position:'relative', height:280, width:'100%', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:8 }}>
              <div style={{ position:'absolute', width:200, height:200, borderRadius:'50%', background:T.goldGlow, filter:'blur(50px)', opacity:0.5 }} />
              <div className="dfc-float-soft" style={{ position:'absolute', transform:'rotate(-15deg) translateX(-78px)', zIndex:1 }}><GameCard card={fan[0]} w={118} /></div>
              <div style={{ position:'absolute', transform:'rotate(15deg) translateX(78px)', zIndex:1 }}><GameCard card={fan[2]} w={118} /></div>
              <div className="dfc-float" style={{ position:'relative', zIndex:3 }}><GameCard card={fan[1]} w={138} /></div>
            </div>
            <div style={{ display:'flex', alignItems:'baseline', gap:9 }}>
              <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:40, letterSpacing:'-0.02em', color:T.ink }}>DRAFT</span>
              <span style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:40, letterSpacing:'-0.02em', color:T.gold }}>FC</span>
            </div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:700, fontSize:11, letterSpacing:'0.32em', color:T.muted, marginTop:2 }}>WORLD CUP 2026</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:14.5, color:T.muted, marginTop:18, textAlign:'center', lineHeight:1.5, maxWidth:300 }}>
              Predict real matches, collect star cards, build your XI and climb the global leaderboard.</div>
          </div>
          <div style={{ padding:'0 22px 40px' }}>
            <Btn full onClick={()=>setPhase('intro1')}>Get Started</Btn>
          </div>
        </OnbStep>
      )}

      {/* ── HOW IT WORKS ── */}
      {phase==='intro1' && (
        <OnbStep>
          <div style={{ flex:1, overflowY:'auto', padding:'104px 22px 20px' }} className="dfc-scroll">
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:26, color:T.ink, letterSpacing:'-0.01em' }}>How it works</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:13, color:T.muted, marginTop:5, marginBottom:22 }}>Four steps, every match day.</div>
            <div style={{ display:'flex', flexDirection:'column', gap:11 }}>
              <ValueRow icon="predict" color="#43A0FF" title="1 · Predict the match" desc="Call the winner, exact score & first goal to earn points and packs." />
              <ValueRow icon="star" color={T.gold} title="2 · Open card packs" desc="Win packs from accurate predictions. Chase Elite & Legend pulls." />
              <ValueRow icon="squad" color="#36C98C" title="3 · Build your XI" desc="Pick a formation and set 11 cards. Rarity multiplies your points." />
              <ValueRow icon="ranks" color="#FF5165" title="4 · Climb the ranks" desc="Real player stats score your squad. Race the global leaderboard." />
            </div>
          </div>
          <div style={{ padding:'0 22px 40px' }}>
            <Btn full onClick={()=>setPhase('pack')}>Claim Your Welcome Pack</Btn>
          </div>
        </OnbStep>
      )}

      {/* ── DONE ── */}
      {phase==='done' && (
        <OnbStep>
          <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:18, padding:'0 30px', textAlign:'center' }}>
            <div style={{ width:84, height:84, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
              background:`radial-gradient(circle at 50% 35%, #F6D585, ${T.goldDeep})`, boxShadow:`0 0 40px ${T.goldGlow}` }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1A1206" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 6"/></svg>
            </div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:900, fontSize:27, color:T.ink, letterSpacing:'-0.01em' }}>You're all set</div>
            <div style={{ fontFamily:'Archivo,sans-serif', fontWeight:600, fontSize:14, color:T.muted, lineHeight:1.55, maxWidth:300 }}>
              9 cards are in your collection. Now build your starting XI and make your first prediction before kickoff.</div>
          </div>
          <div style={{ padding:'0 22px 40px' }}>
            <Btn full onClick={onComplete}>Build My Squad</Btn>
          </div>
        </OnbStep>
      )}
    </div>
  );
}
