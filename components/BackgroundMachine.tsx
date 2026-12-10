"use client";

import { useEffect, useState } from "react";
import SteamEngine from "@/components/SteamEngine";
import FrenchGun from "@/components/FrenchGun";

type Machine = "engine" | "gun";

/*
 * Picks one of the line-art machines at random on each visit. The choice is
 * made in the browser after the page loads (the static HTML can't know it),
 * and the drawing fades in. Add ?bg=engine or ?bg=gun to the URL to force one.
 */
export default function BackgroundMachine() {
  const [machine, setMachine] = useState<Machine | null>(null);

  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).get("bg");
    // Choosing after mount keeps the server HTML and the first client render identical.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMachine(forced === "engine" || forced === "gun" ? forced : Math.random() < 0.5 ? "engine" : "gun");
  }, []);

  if (!machine) return null;
  return (
    <div className="animate-[bgfade_1.2s_ease-out]">
      {machine === "engine" ? <SteamEngine /> : <FrenchGun />}
    </div>
  );
}
