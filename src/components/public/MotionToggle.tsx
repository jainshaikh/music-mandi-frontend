"use client";

import { setMotionPaused, useMotionPaused } from "@/lib/motionPreference";

// The site-wide "Pause motion" switch (A11Y-08), in the footer's bottom row.
// It stops every CSS loop and keeps the hero and videos still, and the choice
// persists across routes and visits. It is shown even when the OS asks for
// reduced motion: the videos still autoplay then, and this is the one switch
// that stops all of them.
export default function MotionToggle() {
  const paused = useMotionPaused();
  return (
    <button
      type="button"
      className="cursor-pointer border-0 bg-transparent p-0 text-left tracking-widest uppercase transition-colors duration-300 hover:text-white"
      onClick={() => setMotionPaused(!paused)}
    >
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
