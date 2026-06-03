"use client";

import { useState } from "react";
import AppHeader from "@/components/AppHeader";
import BottomNav from "@/components/BottomNav";
import ScreenPack from "@/components/screens/ScreenPack";
import ScreenPredictions from "@/components/screens/ScreenPredictions";
import ScreenSquad from "@/components/screens/ScreenSquad";
import ScreenLeaderboard from "@/components/screens/ScreenLeaderboard";
import ScreenLogin from "@/components/screens/ScreenLogin";

export type Screen = "pack" | "pred" | "squad" | "lb";

export default function Home() {
  const [username, setUsername] = useState<string | null>(null);
  const [active, setActive] = useState<Screen>("pack");
  const [totalPoints, setTotalPoints] = useState(247);

  if (!username) {
    return <ScreenLogin onLogin={(u) => setUsername(u)} />;
  }

  return (
    <>
      <AppHeader totalPoints={totalPoints} username={username} />

      <main className="flex-1 overflow-hidden relative z-10">
        <ScreenPack visible={active === "pack"} />
        <ScreenPredictions
          visible={active === "pred"}
          onPointsEarned={(p) => setTotalPoints((x) => x + p)}
        />
        <ScreenSquad visible={active === "squad"} />
        <ScreenLeaderboard visible={active === "lb"} username={username} />
      </main>

      <BottomNav active={active} onChange={setActive} username={username} />
    </>
  );
}
