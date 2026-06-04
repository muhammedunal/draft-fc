/* DRAFT FC — mock data + meta. Ported from the design bundle (draftfc-data.js).
   Exposes a single `DFC` object that the screens import. */

// ── Rarity meta (per GDD §2.2) ────────────────────────────────
const RARITY = {
  n1: {
    key: 'n1', tier: 'N1', name: 'STANDARD',
    color: '#AEB4C0', color2: '#7C8290', ink: '#0A0C12',
    glow: 'rgba(174,180,192,0.45)',
    foil: 'linear-gradient(135deg,#C7CCD6,#8C92A0 38%,#EDEFF3 52%,#8C92A0 66%,#C7CCD6)',
    chance: '60%', mult: '×1.0', bonus: 'Base stats',
  },
  n2: {
    key: 'n2', tier: 'N2', name: 'ENHANCED',
    color: '#43A0FF', color2: '#1E5FCC', ink: '#EAF3FF',
    glow: 'rgba(67,160,255,0.5)',
    foil: 'linear-gradient(135deg,#5FB0FF,#1E63D6 40%,#BFE0FF 52%,#1E63D6 64%,#5FB0FF)',
    chance: '25%', mult: '×1.25', bonus: '+10 stat bonus',
  },
  n3: {
    key: 'n3', tier: 'N3', name: 'ELITE',
    color: '#F0C766', color2: '#B8862A', ink: '#231703',
    glow: 'rgba(240,199,102,0.55)',
    foil: 'linear-gradient(135deg,#F7D98A,#C2902F 38%,#FFF1C4 52%,#C2902F 66%,#F7D98A)',
    chance: '12%', mult: '×1.5', bonus: '+25 stat · 1 power',
  },
  n4: {
    key: 'n4', tier: 'N4', name: 'LEGEND',
    color: '#FF5165', color2: '#B4122B', ink: '#2A0309',
    glow: 'rgba(255,81,101,0.6)',
    foil: 'linear-gradient(135deg,#FF6E7F,#C01530 36%,#FFD3C0 50%,#C01530 64%,#FF6E7F)',
    chance: '3%', mult: '×2.0', bonus: '+40 stat · 2 powers · multiplier',
  },
};

const POWERS = {
  scorer:  { name: 'Goal Machine',     desc: '+5 bonus on every goal scored', icon: 'bolt' },
  clean:   { name: 'Clean Sheet King', desc: 'GK only — clean sheet +8',       icon: 'shield' },
  keypass: { name: 'Key Pass',         desc: '+4 bonus per assist',            icon: 'target' },
  form:    { name: 'Tournament Form',  desc: 'Final group week — all pts ×1.5', icon: 'flame' },
};

// ── Star players ──────────────────────────────────────────────
// pos groups: GK / DEF / MID / FWD
const P = (id, last, first, nat, flag, pos, posGroup, ovr, pac, sho, pas, def, rarity, powers, accent) =>
  ({ id, last, first, nat, flag, pos, posGroup, ovr, pac, sho, pas, def, rarity, powers: powers || [], accent });

const players = [
  P('mbappe','MBAPPÉ','Kylian','FRANCE','🇫🇷','ST','FWD',94,97,93,82,38,'n4',['scorer','form'],'#1E5FCC'),
  P('messi','MESSI','Lionel','ARGENTINA','🇦🇷','RW','FWD',93,80,90,94,34,'n4',['keypass','scorer'],'#6CA8E0'),
  P('vini','VINÍCIUS','Vinícius','BRAZIL','🇧🇷','LW','FWD',90,95,84,80,30,'n3',['scorer'],'#F2C94C'),
  P('bellingham','BELLINGHAM','Jude','ENGLAND','🏴','CAM','MID',90,79,86,88,72,'n3',['keypass'],'#C0392B'),
  P('rodri','RODRI','Rodrigo','SPAIN','🇪🇸','CDM','MID',91,68,75,87,86,'n3',['keypass'],'#C0392B'),
  P('courtois','COURTOIS','Thibaut','BELGIUM','🇧🇪','GK','GK',90,52,30,68,89,'n3',['clean'],'#E2B007'),
  P('dias','DIAS','Rúben','PORTUGAL','🇵🇹','CB','DEF',88,72,42,74,90,'n3',[],'#0B7A3B'),
  P('modric','MODRIĆ','Luka','CROATIA','🇭🇷','CM','MID',87,72,76,89,72,'n2',[],'#C0392B'),
  P('vandijk','VAN DIJK','Virgil','NETHERLANDS','🇳🇱','CB','DEF',89,78,60,71,90,'n3',[],'#E67E22'),
  P('martinez','MARTÍNEZ','Lautaro','ARGENTINA','🇦🇷','ST','FWD',88,86,89,75,42,'n2',[],'#6CA8E0'),
  P('foden','FODEN','Phil','ENGLAND','🏴','RW','MID',88,84,82,86,58,'n2',[],'#C0392B'),
  P('theo','HERNÁNDEZ','Theo','FRANCE','🇫🇷','LB','DEF',85,93,72,80,82,'n2',[],'#1E5FCC'),
  P('pedri','PEDRI','Pedro','SPAIN','🇪🇸','CM','MID',86,78,74,88,70,'n2',[],'#C0392B'),
  P('alisson','ALISSON','Alisson','BRAZIL','🇧🇷','GK','GK',89,56,28,75,88,'n2',['clean'],'#F2C94C'),
  P('saka','SAKA','Bukayo','ENGLAND','🏴','RW','FWD',86,88,80,83,55,'n1',[],'#C0392B'),
  P('kounde','KOUNDÉ','Jules','FRANCE','🇫🇷','RB','DEF',84,86,52,74,85,'n1',[],'#1E5FCC'),
  P('gavi','GAVI','Pablo','SPAIN','🇪🇸','CM','MID',83,80,70,84,72,'n1',[],'#C0392B'),
  P('dumfries','DUMFRIES','Denzel','NETHERLANDS','🇳🇱','RB','DEF',82,87,66,76,80,'n1',[],'#E67E22'),
];

// ── Country cards (per GDD §2.1) ─────────────────────────────
const C = (id, name, flag, group, atk, def, mid, form, hist, rarity, accent) =>
  ({ id, name, flag, group, atk, def, mid, form, hist, rarity, accent });

const countries = [
  C('arg','ARGENTINA','🇦🇷','C',92,86,89,9,5,'n4','#75AADB'),
  C('fra','FRANCE','🇫🇷','D',94,88,90,8,5,'n4','#1E5FCC'),
  C('bra','BRAZIL','🇧🇷','G',95,84,91,7,5,'n3','#FFDF00'),
  C('esp','SPAIN','🇪🇸','E',90,85,93,9,4,'n3','#C60B1E'),
  C('eng','ENGLAND','🏴','B',91,86,88,8,3,'n3','#CF142B'),
  C('por','PORTUGAL','🇵🇹','F',89,82,87,7,3,'n2','#006600'),
  C('ned','NETHERLANDS','🇳🇱','A',88,84,86,8,3,'n2','#FF7900'),
  C('cro','CROATIA','🇭🇷','C',82,80,88,6,3,'n2','#FF0000'),
  C('bel','BELGIUM','🇧🇪','F',85,82,85,6,2,'n1','#FFD100'),
  C('mar','MOROCCO','🇲🇦','H',80,86,82,8,2,'n1','#C1272D'),
  C('usa','USA','🇺🇸','A',79,78,80,7,2,'n1','#3C3B6E'),
  C('jpn','JAPAN','🇯🇵','J',81,80,84,8,2,'n1','#BC002D'),
];

// ── Fixtures (group stage) ────────────────────────────────────
const M = (id, group, home, away, ko, status, hs, as) =>
  ({ id, group, home, away, ko, status, hs, as });
const matches = [
  M('m0','GROUP G','bra','mar','Today · 15:00','finished',3,1),
  M('m1','GROUP D','fra','ned','Today · 18:00','finished',2,0),
  M('m2','GROUP C','arg','cro','Today · 21:00','finished',2,1),
  M('m3','GROUP E','esp','jpn','Tomorrow · 21:00','upcoming',null,null),
  M('m4','GROUP B','eng','usa','Tomorrow · 18:00','upcoming',null,null),
  M('m5','GROUP G','bra','mar','Jun 14 · 21:00','upcoming',null,null),
];
// finished matches carry actual result + the user's stored prediction.
// All THREE of today's matches were predicted perfectly → "Perfect Day".
Object.assign(matches[0], { fg:'home', winner:'home', pred:{ winner:'home', score:[3,1], scorer:'home' } });
Object.assign(matches[1], { fg:'home', winner:'home', pred:{ winner:'home', score:[2,0], scorer:'home' } });
Object.assign(matches[2], { fg:'home', winner:'home', pred:{ winner:'home', score:[2,1], scorer:'home' } });

// Today's slate + perfect-day evaluation helpers
const isToday = (m) => /^Today/.test(m.ko);
const isPerfectPred = (m) => m.status==='finished' && m.pred
  && m.pred.winner===m.winner
  && m.pred.score[0]===m.hs && m.pred.score[1]===m.as
  && m.pred.scorer===m.fg;

// Day scenarios — the actual results are fixed (real, when fixtures are loaded),
// the user's PREDICTIONS are what vary. Each prediction is derived from the
// match's real result so it works against any scoreline.
const PRED_MODES = {
  perfect: ['exact', 'exact', 'exact'],          // 3/3 exact
  mixed:   ['exact', 'exact', 'winnerGoal'],     // 2/3 exact, last score off
  off:     ['winnerGoal', 'wrong', 'wrong'],     // 0/3 exact
};
function predFor(m, mode){
  const hs = m.hs ?? 0, as = m.as ?? 0;
  if (mode === 'exact')      return { winner:m.winner, score:[hs, as], scorer:m.fg };
  if (mode === 'winnerGoal') return { winner:m.winner, score:[hs+1, as], scorer:m.fg }; // score off
  // wrong: flip the winner and the first-goal side
  const w = m.winner==='home' ? 'away' : m.winner==='away' ? 'draw' : 'home';
  return { winner:w, score:[as, hs], scorer: m.fg==='home' ? 'away' : 'home' };
}
function applyScenario(key){
  const modes = PRED_MODES[key] || PRED_MODES.perfect;
  const today = (DFC.matches || matches).filter(isToday);
  today.forEach((m,i)=>{ m.pred = predFor(m, modes[i] ?? 'exact'); });
  DFC.todayMatches = today;
  DFC.perfectDay = today.length>0 && today.every(isPerfectPred);
  DFC.scenario = key;
  return DFC.perfectDay;
}

// Install a real-fixture slate (see lib/dfc-fixtures.ts) over the mock data.
// Only the match/fixture layer is replaced; the card catalog stays static.
function loadFixtures(slate){
  if (!slate || !Array.isArray(slate.matches) || !slate.matches.length) return false;
  DFC.matches = slate.matches;
  // Static nation CARDS (with rarity/stats) must win for overlapping ids so
  // card lookups (packs, collection) keep full data; fixture-only nations
  // (Qatar, Ecuador…) are added underneath for match-screen display.
  DFC.countryById = { ...byId(slate.countries || []), ...byId(countries) };
  if (slate.meta) DFC.meta = { ...DFC.meta, ...slate.meta };
  applyScenario(DFC.scenario || 'perfect');
  return true;
}

// ── Per-match prediction scoring (single source of truth) ─────
// Mirrors the breakdown in ResultScreen: W +5 · exact score +10 ·
// first goal +7 · all-three combo +5. Pack tier escalates with hits.
function scoreMatch(m){
  const p = m.pred || {};
  const winnerOk = p.winner === m.winner;
  const scoreOk  = !!(p.score && p.score[0]===m.hs && p.score[1]===m.as);
  const scorerOk = p.scorer === m.fg;
  const all3 = winnerOk && scoreOk && scorerOk;
  const pts = (winnerOk?5:0)+(scoreOk?10:0)+(scorerOk?7:0)+(all3?5:0);
  const tier = all3 ? 'legend' : (winnerOk&&scoreOk) ? 'silver' : winnerOk ? 'bronze' : null;
  return { winnerOk, scoreOk, scorerOk, all3, pts, tier };
}
const TIER_RANK = { bronze:1, silver:2, gold:3, legend:4 };
// Whole-day rollup for the results-summary screen + home CTA.
function dayBreakdown(){
  const today = DFC.todayMatches || matches.filter(isToday);
  const rows  = today.map(m => ({ m, ...scoreMatch(m) }));
  const total = rows.reduce((s,r)=>s+r.pts, 0);
  const exact = rows.filter(r=>r.all3).length;
  const packs = rows.map(r=>r.tier).filter(Boolean)
                    .sort((a,b)=>TIER_RANK[b]-TIER_RANK[a]); // best first
  return { rows, total, exact, count: today.length, packs };
}

// ── Leaderboard ───────────────────────────────────────────────
const L = (rank, name, flag, pts, acc, you) => ({ rank, name, flag, pts, acc, you });
const leaderboard = [
  L(1,'elmaestro','🇦🇷',4820,78,false),
  L(2,'pitchgod','🇧🇷',4655,74,false),
  L(3,'tikitaka_10','🇪🇸',4490,81,false),
  L(4,'YOU','🇹🇷',4312,72,true),
  L(5,'oranje_fan','🇳🇱',4180,69,false),
  L(6,'samba_kid','🇧🇷',3990,66,false),
  L(7,'three_lions','🏴',3870,71,false),
  L(8,'azzurri_77','🇮🇹',3742,64,false),
];

// ── Scoring tables (for info panels) ──────────────────────────
const scoring = [
  ['Goal','+8'], ['Assist','+5'], ['Clean sheet (GK)','+6'],
  ['Clean sheet (DEF)','+3'], ['Penalty save','+10'],
  ['Played (XI)','+2'], ['Sub appearance','+1'],
  ['Yellow card','−1'], ['Red card','−3'],
];

const predictTypes = [
  { key:'winner', label:'MATCH WINNER', pts:'+5' },
  { key:'score', label:'EXACT SCORE', pts:'+10' },
  { key:'scorer', label:'FIRST GOAL', pts:'+7' },
];

const packs = {
  welcome: { name:'WELCOME PACK', sub:'One-time · free', count:9, rarity:'n2',
    odds:[['n1','55%'],['n2','45%']] },
  bronze:  { name:'BRONZE PACK', sub:'Winner correct', count:2, rarity:'n1',
    odds:[['n1','70%'],['n2','25%'],['n3','5%']] },
  silver:  { name:'SILVER PACK', sub:'Winner + score', count:3, rarity:'n2',
    odds:[['n1','55%'],['n2','30%'],['n3','13%'],['n4','2%']] },
  gold:    { name:'GOLD PACK', sub:'Winner + score + scorer', count:4, rarity:'n3',
    odds:[['n1','40%'],['n2','35%'],['n3','20%'],['n4','5%']] },
  legend:  { name:'LEGEND PACK', sub:'Perfect predictions', count:5, rarity:'n4',
    odds:[['n2','35%'],['n3','30%'],['n4','15%']], guarantee:'1 guaranteed N4' },
};

// ── Joker card (per GDD §3.1) ─────────────────────────────────
const joker = { id:'jkr', type:'joker', rarity:'n3', accent:'#F0C766',
  title:'POINT BOOST', effect:'2× squad points · next match day', icon:'flame' };

const byId = (arr) => Object.fromEntries(arr.map(x => [x.id, x]));

export const DFC = {
  RARITY, POWERS, players, countries, matches, leaderboard,
  scoring, predictTypes, packs, joker,
  isToday, isPerfectPred, applyScenario, loadFixtures, scenario:'perfect',
  scoreMatch, dayBreakdown,
  // Header labels — overridden by real fixture data via loadFixtures(); these
  // defaults preserve the prototype's appearance when no fixtures are loaded.
  meta: { matchdayLabel:'Match Day 2', stageLabel:'Group Stage',
          subtitle:'World Cup 2026 · Group Stage', eyebrow:'MATCH DAY 2' },
  todayMatches: matches.filter(isToday),
  perfectDay: matches.filter(isToday).length>0 && matches.filter(isToday).every(isPerfectPred),
  countryById: byId(countries),
  playerById: byId(players),
  user: { name:'YOU', flag:'🇹🇷', handle:'@drafter', pts:4312, rank:4, acc:72,
          predictPts:1840, squadPts:2472, packsOpened:23, cards:34,
          bronze:9, silver:7, gold:5, legend:2 },
};

export default DFC;
