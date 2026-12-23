"use client";

import dynamic from "next/dynamic";
import Link from "next/link";

const GlassExperience = dynamic(() => import("./experience"), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-[#07080c] text-[#f1f3f6] flex flex-col items-center justify-center gap-4 px-4">
      <div className="w-10 h-10 rounded-full border-2 border-white/20 border-t-amber-400 animate-spin" />
      <p className="text-xs font-mono tracking-widest uppercase text-zinc-400">
        Calibrating Optical Glass...
      </p>
      <Link
        href="/"
        className="text-xs text-amber-300 underline underline-offset-4 mt-2"
      >
        Switch to Classic Portfolio
      </Link>
    </div>
  ),
});

export function GlassShell() {
  return <GlassExperience />;
}
