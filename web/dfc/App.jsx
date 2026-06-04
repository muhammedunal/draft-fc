"use client";
/* DRAFT FC — App root + router. Ported from draftfc-app.jsx (Tweaks panel
   dropped; the day scenario is fixed to "perfect" as in the prototype default).

   Perf: only the initial Home view + chrome are in the first bundle. Every other
   screen and overlay is code-split via next/dynamic and loaded on demand, so the
   first paint hydrates a small tree (lower Total Blocking Time). */

import React from "react";
import dynamic from "next/dynamic";
import { DFC } from "./data";
import { T, BottomNav } from "./theme";
import { IOSDevice } from "./IOSDevice";
import { HomeScreen } from "./home";

const PredictScreen     = dynamic(() => import("./predict").then(m => m.PredictScreen), { ssr: false });
const SquadScreen       = dynamic(() => import("./squad").then(m => m.SquadScreen), { ssr: false });
const CollectionScreen  = dynamic(() => import("./collection").then(m => m.CollectionScreen), { ssr: false });
const CardDetail        = dynamic(() => import("./collection").then(m => m.CardDetail), { ssr: false });
const LeaderboardScreen = dynamic(() => import("./social").then(m => m.LeaderboardScreen), { ssr: false });
const ProfileScreen     = dynamic(() => import("./social").then(m => m.ProfileScreen), { ssr: false });
const PackScreen        = dynamic(() => import("./pack").then(m => m.PackScreen), { ssr: false });
const ResultScreen      = dynamic(() => import("./result").then(m => m.ResultScreen), { ssr: false });
const DaySummaryScreen  = dynamic(() => import("./daysummary").then(m => m.DaySummaryScreen), { ssr: false });
const PerfectDayScreen  = dynamic(() => import("./perfectday").then(m => m.PerfectDayScreen), { ssr: false });
const LiveDayScreen     = dynamic(() => import("./liveday").then(m => m.LiveDayScreen), { ssr: false });
const OnboardingFlow    = dynamic(() => import("./onboarding").then(m => m.OnboardingFlow), { ssr: false });

const SCENARIO = "perfect";
const ACCENT = ["#FF5165", "#B4122B"];
const MATCH_LENGTH = 3.5;

export function App({ slate }) {
  // Install the real-fixture slate once (server-fetched), then apply the day
  // scenario during render so every screen reads fresh DFC data. With no slate
  // (API unavailable) the app falls back to the static mock matches.
  const installed = React.useRef(false);
  if (slate && !installed.current) { DFC.loadFixtures(slate); installed.current = true; }
  DFC.applyScenario(SCENARIO);
  const accent = ACCENT;

  const [tab, setTab] = React.useState('home');
  const [modal, setModal] = React.useState(null); // {type:'pack'|'card'|'profile', card?}
  const [pMatch, setPMatch] = React.useState(null);

  // Onboarding visibility is resolved on the client only (reads localStorage),
  // so the server and first client render agree (onboard=false) — no hydration
  // mismatch, and Home is the server-rendered LCP content.
  const [onboard, setOnboard] = React.useState(false);
  React.useEffect(() => {
    try { setOnboard(localStorage.getItem('dfc_onboarded') !== '1'); }
    catch (e) { setOnboard(true); }
  }, []);

  const finishOnboard = () => { try { localStorage.setItem('dfc_onboarded','1'); } catch(e){} setOnboard(false); setTab('squad'); };
  const replayOnboard = () => { setModal(null); setOnboard(true); };

  const openPack = (kind) => setModal({ type:'pack', kind: kind || 'welcome' });
  const openCard = (card) => setModal({ type:'card', card });
  const openProfile = () => setModal({ type:'profile' });
  const openResult = (m) => setModal({ type:'result', match:m });
  const openDaySummary = () => setModal({ type:'daysummary' });
  const openPerfectDay = () => setModal({ type:'perfectday' });
  const openLiveDay = () => setModal({ type:'liveday' });
  const openPredict = (m) => { setPMatch(m); setTab('predict'); setModal(null); };
  const closeModal = () => setModal(null);

  let screen;
  if (tab==='home') screen = <HomeScreen openPack={openPack} openPredict={openPredict} openCard={openCard} openProfile={openProfile} openResult={openResult} openPerfectDay={openPerfectDay} openLiveDay={openLiveDay} openDaySummary={openDaySummary} accent={accent} />;
  else if (tab==='predict') screen = <PredictScreen match={pMatch} setMatch={setPMatch} openProfile={openProfile} />;
  else if (tab==='squad') screen = <SquadScreen openProfile={openProfile} openCard={openCard} />;
  else if (tab==='cards') screen = <CollectionScreen openProfile={openProfile} openCard={openCard} />;
  else if (tab==='ranks') screen = <LeaderboardScreen openProfile={openProfile} />;

  return (
    <IOSDevice dark>
      <div style={{ position:'relative', height:'100%', width:'100%', background:T.bg, overflow:'hidden' }}>
        <div style={{ display:'flex', flexDirection:'column', height:'100%' }} key={tab} className="dfc-fade-in">
          {screen}
        </div>
        <BottomNav tab={tab} onChange={(t)=>{ setTab(t); setModal(null); }} />

        {modal && modal.type==='pack' && <PackScreen kind={modal.kind} onClose={closeModal} openCard={openCard} />}
        {modal && modal.type==='card' && <CardDetail card={modal.card} onClose={closeModal} />}
        {modal && modal.type==='profile' && <ProfileScreen onClose={closeModal} openCard={openCard} onReplay={replayOnboard} />}
        {modal && modal.type==='result' && <ResultScreen match={modal.match} onClose={closeModal} onClaim={(tier)=>openPack(tier)} />}
        {modal && modal.type==='daysummary' && <DaySummaryScreen onClose={closeModal} onResult={openResult} onClaim={(tier)=>openPack(tier)} accent={accent} />}
        {modal && modal.type==='perfectday' && <PerfectDayScreen onClose={closeModal} onClaim={(tier)=>openPack(tier)} accent={accent} />}
        {modal && modal.type==='liveday' && <LiveDayScreen onClose={closeModal} onFinish={openPerfectDay} speed={MATCH_LENGTH} />}

        {onboard && <OnboardingFlow onComplete={finishOnboard} />}
      </div>
    </IOSDevice>
  );
}
