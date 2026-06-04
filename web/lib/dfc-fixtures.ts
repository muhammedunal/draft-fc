/* Maps real API-Football World Cup fixtures onto the shape the DRAFT FC screens
   consume (the `DFC.matches` / `DFC.countryById` structure).

   Scope: FIXTURES ONLY. Player cards, nation ratings, rarity, packs, the
   leaderboard and the user profile stay as the static game catalog in
   `dfc/data.js` — API-Football has no source for them on the free plan.

   The configured season (WC 2022) is finished, so every fixture is "FT". To
   keep every screen functional we synthesize a match-day slate: three real
   matchday-1 games become "today" (real teams + scores), a handful of
   matchday-2 games become "upcoming" (for Up Next / Predict), and the rest
   stay as finished history. First-goal side is derived from the score (the
   fixtures endpoint doesn't carry goal events). */

import { getSeasonFixtures, WC_SEASON_YEAR, type ApiMatch } from "./api-football";

export interface DfcCountry {
  id: string;
  name: string;
  flag: string;
  group: string;
  accent: string;
}

export interface DfcMatch {
  id: string;
  group: string;
  home: string;
  away: string;
  ko: string;
  status: "upcoming" | "live" | "finished";
  hs: number | null;
  as: number | null;
  fg?: "home" | "away";
  winner?: "home" | "away" | "draw";
}

export interface DfcMeta {
  matchdayLabel: string; // e.g. "Match Day 1"
  stageLabel: string;    // e.g. "Group Stage"
  subtitle: string;      // e.g. "World Cup 2022 · Group Stage"
  eyebrow: string;       // e.g. "MATCH DAY 1"
}

export interface DfcSlate {
  matches: DfcMatch[];
  countries: DfcCountry[];
  meta: DfcMeta;
}

// ── Nation metadata for the 32 WC-2022 teams ──────────────────────────────
// id reuses the static catalog's ids where a nation overlaps, so the merged
// countryById stays consistent (flag/accent) with the existing nation cards.
interface Nation { id: string; flag: string; accent: string; group: string }
const NATIONS: Record<string, Nation> = {
  qatar:        { id: "qat", flag: "🇶🇦", accent: "#8A1538", group: "A" },
  ecuador:      { id: "ecu", flag: "🇪🇨", accent: "#FFD100", group: "A" },
  senegal:      { id: "sen", flag: "🇸🇳", accent: "#00853F", group: "A" },
  netherlands:  { id: "ned", flag: "🇳🇱", accent: "#FF7900", group: "A" },
  england:      { id: "eng", flag: "🏴", accent: "#CF142B", group: "B" },
  iran:         { id: "irn", flag: "🇮🇷", accent: "#239F40", group: "B" },
  usa:          { id: "usa", flag: "🇺🇸", accent: "#3C3B6E", group: "B" },
  wales:        { id: "wal", flag: "🏴", accent: "#C8102E", group: "B" },
  argentina:    { id: "arg", flag: "🇦🇷", accent: "#75AADB", group: "C" },
  saudiarabia:  { id: "ksa", flag: "🇸🇦", accent: "#006C35", group: "C" },
  mexico:       { id: "mex", flag: "🇲🇽", accent: "#006847", group: "C" },
  poland:       { id: "pol", flag: "🇵🇱", accent: "#DC143C", group: "C" },
  france:       { id: "fra", flag: "🇫🇷", accent: "#1E5FCC", group: "D" },
  australia:    { id: "aus", flag: "🇦🇺", accent: "#00843D", group: "D" },
  denmark:      { id: "den", flag: "🇩🇰", accent: "#C60C30", group: "D" },
  tunisia:      { id: "tun", flag: "🇹🇳", accent: "#E70013", group: "D" },
  spain:        { id: "esp", flag: "🇪🇸", accent: "#C60B1E", group: "E" },
  costarica:    { id: "crc", flag: "🇨🇷", accent: "#002B7F", group: "E" },
  germany:      { id: "ger", flag: "🇩🇪", accent: "#1A1A1A", group: "E" },
  japan:        { id: "jpn", flag: "🇯🇵", accent: "#BC002D", group: "E" },
  belgium:      { id: "bel", flag: "🇧🇪", accent: "#FFD100", group: "F" },
  canada:       { id: "can", flag: "🇨🇦", accent: "#FF0000", group: "F" },
  morocco:      { id: "mar", flag: "🇲🇦", accent: "#C1272D", group: "F" },
  croatia:      { id: "cro", flag: "🇭🇷", accent: "#FF0000", group: "F" },
  brazil:       { id: "bra", flag: "🇧🇷", accent: "#FFDF00", group: "G" },
  serbia:       { id: "srb", flag: "🇷🇸", accent: "#C6363C", group: "G" },
  switzerland:  { id: "sui", flag: "🇨🇭", accent: "#D52B1E", group: "G" },
  cameroon:     { id: "cmr", flag: "🇨🇲", accent: "#007A5E", group: "G" },
  portugal:     { id: "por", flag: "🇵🇹", accent: "#006600", group: "H" },
  ghana:        { id: "gha", flag: "🇬🇭", accent: "#006B3F", group: "H" },
  uruguay:      { id: "uru", flag: "🇺🇾", accent: "#7B9FD4", group: "H" },
  southkorea:   { id: "kor", flag: "🇰🇷", accent: "#003478", group: "H" },
};
// API-name aliases → canonical key.
const ALIASES: Record<string, string> = {
  unitedstates: "usa", korearepublic: "southkorea", korea: "southkorea",
  iranislamicrepublic: "iran",
};
const normalize = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");
function nationFor(apiName: string): Nation | null {
  const key = normalize(apiName);
  return NATIONS[key] ?? NATIONS[ALIASES[key]] ?? null;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// Parse "HH:MM" and "Mon DD" straight from the ISO string so the formatting is
// deterministic on the server (no client/server timezone drift — it's a prop).
function timeOf(iso: string) { return iso.slice(11, 16); }
function dateOf(iso: string) {
  const m = Number(iso.slice(5, 7)), d = Number(iso.slice(8, 10));
  return `${MONTHS[m - 1]} ${d}`;
}

function winnerOf(hs: number, as: number): "home" | "away" | "draw" {
  return hs > as ? "home" : hs < as ? "away" : "draw";
}

interface Mapped { api: ApiMatch; home: Nation; away: Nation; round: string }

/** Fetch + map + synthesize the slate. Returns null on any failure or empty
    response so the app falls back to the static mock slate. */
export async function loadDfcSlate(): Promise<DfcSlate | null> {
  let fixtures: ApiMatch[];
  try {
    fixtures = await getSeasonFixtures();
  } catch (err) {
    console.error("[dfc-fixtures] fetch failed:", err);
    return null;
  }
  if (!fixtures?.length) return null;

  // keep only fixtures where both teams are known nations, stable order by date
  const mapped: Mapped[] = fixtures
    .map((api) => {
      const home = nationFor(api.teams.home.name);
      const away = nationFor(api.teams.away.name);
      return home && away ? { api, home, away, round: api.league.round } : null;
    })
    .filter((x): x is Mapped => x !== null)
    .sort((a, b) => a.api.fixture.date.localeCompare(b.api.fixture.date));

  if (mapped.length < 4) return null;

  const groupStage = mapped.filter((m) => /^Group Stage - 1/.test(m.round));
  const matchday2 = mapped.filter((m) => /^Group Stage - 2/.test(m.round));
  const today = groupStage.slice(0, 3);
  const upcoming = matchday2.slice(0, 4);
  const todaySet = new Set(today.map((m) => m.api.fixture.id));
  const upcomingSet = new Set(upcoming.map((m) => m.api.fixture.id));

  const countries = new Map<string, DfcCountry>();
  const remember = (n: Nation, name: string) => {
    if (!countries.has(n.id)) {
      countries.set(n.id, {
        id: n.id, name: name.toUpperCase(), flag: n.flag,
        group: `GROUP ${n.group}`, accent: n.accent,
      });
    }
  };

  const groupLabel = (m: Mapped) =>
    /^Group Stage/.test(m.round) ? `GROUP ${m.home.group}` : m.round.toUpperCase();

  const toMatch = (m: Mapped, status: DfcMatch["status"], ko: string): DfcMatch => {
    remember(m.home, m.api.teams.home.name);
    remember(m.away, m.api.teams.away.name);
    const gh = m.api.goals.home, ga = m.api.goals.away;
    const base: DfcMatch = {
      id: `f${m.api.fixture.id}`,
      group: groupLabel(m),
      home: m.home.id,
      away: m.away.id,
      ko,
      status,
      hs: status === "upcoming" ? null : gh,
      as: status === "upcoming" ? null : ga,
    };
    if (status !== "upcoming" && gh != null && ga != null) {
      base.winner = winnerOf(gh, ga);
      base.fg = gh >= ga ? "home" : "away"; // derived: fixtures carry no goal events
    }
    return base;
  };

  const todayMatches = today.map((m) =>
    toMatch(m, "finished", `Today · ${timeOf(m.api.fixture.date)}`),
  );
  const upcomingMatches = upcoming.map((m, i) =>
    toMatch(
      m,
      "upcoming",
      i === 0 ? `Tomorrow · ${timeOf(m.api.fixture.date)}`
              : `${dateOf(m.api.fixture.date)} · ${timeOf(m.api.fixture.date)}`,
    ),
  );
  const rest = mapped
    .filter((m) => !todaySet.has(m.api.fixture.id) && !upcomingSet.has(m.api.fixture.id))
    .map((m) =>
      toMatch(m, "finished", `${dateOf(m.api.fixture.date)} · ${timeOf(m.api.fixture.date)}`),
    );

  // ── header meta, derived from the "today" round ──
  const round = today[0]?.round ?? "Group Stage - 1";
  const mdNum = round.match(/Group Stage - (\d+)/);
  const stageLabel = /Group Stage/.test(round) ? "Group Stage" : round;
  const matchdayLabel = mdNum ? `Match Day ${mdNum[1]}` : stageLabel;
  const meta: DfcMeta = {
    matchdayLabel,
    stageLabel,
    subtitle: `World Cup ${WC_SEASON_YEAR} · ${stageLabel}`,
    eyebrow: matchdayLabel.toUpperCase(),
  };

  return {
    matches: [...todayMatches, ...upcomingMatches, ...rest],
    countries: [...countries.values()],
    meta,
  };
}
