import { Stage } from "@/dfc/Stage";
import { loadDfcSlate } from "@/lib/dfc-fixtures";

// Server-side: fetch + map real API-Football fixtures into the DRAFT FC slate.
// Returns null on failure/empty, in which case the app uses the static mock.
export default async function Home() {
  const slate = await loadDfcSlate().catch(() => null);
  return <Stage slate={slate} />;
}
