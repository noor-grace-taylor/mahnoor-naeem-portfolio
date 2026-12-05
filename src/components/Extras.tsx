"use client";

import dynamic from "next/dynamic";

// Interactive extras load in separate chunks after the first paint,
// so they never slow down how fast the hero appears.
const Cursor = dynamic(() => import("./Cursor"), { ssr: false });
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });
const Assistant = dynamic(() => import("./Assistant"), { ssr: false });

export default function Extras() {
  return (
    <>
      <Cursor />
      <CommandPalette />
      <Assistant />
    </>
  );
}
