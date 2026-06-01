"use client";

import { useState } from "react";
import AppHeader from "@/components/AppHeader";
import BottomNav from "@/components/BottomNav";
import ScreenPack from "@/components/screens/ScreenPack";
import ScreenPredictions from "@/components/screens/ScreenPredictions";
import ScreenSquad from "@/components/screens/ScreenSquad";
import ScreenLeaderboard from "@/components/screens/ScreenLeaderboard";

export type Screen = "pack" | "pred" | "squad" | "lb";

export default function Home() {
  const [active, setActive] = useState<Screen>("pack");
  const [totalPoints, setTotalPoints] = useState(247);

  return (
    <>
      <AppHeader totalPoints={totalPoints} />

      <main className="flex-1 overflow-hidden relative z-10">
        <ScreenPack visible={active === "pack"} />
        <ScreenPredictions
          visible={active === "pred"}
          onPointsEarned={(p) => setTotalPoints((x) => x + p)}
        />
        <ScreenSquad visible={active === "squad"} />
        <ScreenLeaderboard visible={active === "lb"} />
      </main>

      <BottomNav active={active} onChange={setActive} />
    </>
  );
}
