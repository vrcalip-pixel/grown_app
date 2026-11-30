"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Tells the background which category the person is in, so the horizon and the
 * drifting lights can take that category's colour: blue at home and in Car,
 * green in Housing, rose in Health, gold in Money. The colours themselves live
 * in globals.css (the horizon) and Embers.tsx (the lights).
 */
const SCENES = ["car", "housing", "health", "money"];

export function Scene() {
  const path = usePathname();
  useEffect(() => {
    const first = path.split("/").filter(Boolean)[0] ?? "";
    document.documentElement.dataset.scene = SCENES.includes(first) ? first : "home";
  }, [path]);
  return null;
}
