import { NextRequest, NextResponse } from "next/server";
import { getWorldCupMatches, type ApiMatch } from "@/lib/api-football";

export const runtime = "nodejs";

export interface MatchDTO {
  id: number;
  date: string;
  status: string;
  elapsed: number | null;
  round: string;
  venue: string;
  home: { id: number; name: string; logo: string };
  away: { id: number; name: string; logo: string };
  score: { home: number | null; away: number | null };
}

function toDTO(m: ApiMatch): MatchDTO {
  return {
    id: m.fixture.id,
    date: m.fixture.date,
    status: m.fixture.status.short,
    elapsed: m.fixture.status.elapsed,
    round: m.league.round,
    venue: `${m.fixture.venue.name}, ${m.fixture.venue.city}`,
    home: m.teams.home,
    away: m.teams.away,
    score: {
      home: m.goals.home,
      away: m.goals.away,
    },
  };
}

// GET /api/matches?date=2026-06-12
export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date") ?? undefined;

  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json(
      { error: "Invalid date format. Use YYYY-MM-DD." },
      { status: 400 }
    );
  }

  try {
    const matches = await getWorldCupMatches(date);
    return NextResponse.json(matches.map(toDTO));
  } catch (err) {
    console.error("[/api/matches]", err);
    return NextResponse.json(
      { error: "Failed to fetch matches from API-Football." },
      { status: 502 }
    );
  }
}
