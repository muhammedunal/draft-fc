const BASE_URL = "https://v3.football.api-sports.io";
const API_KEY = process.env.API_FOOTBALL_KEY ?? "";

// FIFA World Cup — league 1 on API-Football
// Using 2022 season until the 2026 Pro plan is activated
const WC_2026_LEAGUE = 1;
const WC_2026_SEASON = Number(process.env.WC_SEASON ?? 2022);

// The season year currently being served (e.g. 2022 on the free plan, 2026 on
// the Pro plan). Used to label the UI from the real data source.
export const WC_SEASON_YEAR = WC_2026_SEASON;

export type MatchStatus =
  | "NS"   // Not Started
  | "1H" | "2H" | "ET" | "BT" | "P" | "SUSP" | "INT" | "LIVE"
  | "FT" | "AET" | "PEN"
  | "PST" | "CANC" | "ABD" | "AWD" | "WO" | "TBD";

export interface ApiMatch {
  fixture: {
    id: number;
    date: string;
    status: { short: MatchStatus; elapsed: number | null };
    venue: { name: string; city: string };
  };
  league: { round: string };
  teams: {
    home: { id: number; name: string; logo: string };
    away: { id: number; name: string; logo: string };
  };
  goals: { home: number | null; away: number | null };
  score: {
    halftime: { home: number | null; away: number | null };
    fulltime: { home: number | null; away: number | null };
  };
}

async function apiFetch<T>(
  path: string,
  params?: Record<string, string>,
  revalidate = 60,
): Promise<T> {
  const url = new URL(`${BASE_URL}${path}`);
  if (params) Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url.toString(), {
    headers: {
      "x-rapidapi-key": API_KEY,
      "x-rapidapi-host": "v3.football.api-sports.io",
    },
    next: { revalidate },
    // Don't let a slow/cold upstream stall server render; callers fall back.
    signal: AbortSignal.timeout(4000),
  });

  if (!res.ok) throw new Error(`API-Football ${res.status}: ${await res.text()}`);
  const json = await res.json();
  return json.response as T;
}

// Every fixture for the configured World Cup season. A completed season never
// changes, so cache it hard (1h) to stay well under the free-plan quota.
export async function getSeasonFixtures(): Promise<ApiMatch[]> {
  return apiFetch<ApiMatch[]>(
    "/fixtures",
    { league: String(WC_2026_LEAGUE), season: String(WC_2026_SEASON) },
    3600,
  );
}

export async function getWorldCupMatches(date?: string): Promise<ApiMatch[]> {
  const params: Record<string, string> = {
    league: String(WC_2026_LEAGUE),
    season: String(WC_2026_SEASON),
  };
  // Free plan doesn't support the `date` filter; use `from`/`to` instead.
  if (date) {
    params.from = date;
    params.to = date;
  }

  return apiFetch<ApiMatch[]>("/fixtures", params);
}

export async function getMatchById(fixtureId: number): Promise<ApiMatch | null> {
  const matches = await apiFetch<ApiMatch[]>("/fixtures", {
    id: String(fixtureId),
  });
  return matches[0] ?? null;
}
