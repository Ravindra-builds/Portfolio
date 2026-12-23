"use client";

import React, { useState } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import type { EssayData } from "@/data/portfolio";
import { playStressTap } from "../utils/glass-audio";

export function GlassLibrary({
  essays,
  soundEnabled,
}: {
  essays: EssayData[];
  soundEnabled: boolean;
}) {
  const [selectedId, setSelectedId] = useState(essays[1]?.id ?? essays[0].id);
  const active = essays.find((e) => e.id === selectedId) ?? essays[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Translucent Etched Acrylic Spines on an Edge-Lit Glass Shelf */}
      <div className="lg:col-span-6">
        <div
          style={{ perspective: "1200px" }}
          className="relative py-6 px-4 rounded-2xl backdrop-blur-xl bg-white/[0.03] border border-white/15"
        >
          <div className="flex items-end justify-center gap-4 sm:gap-6 h-56 pb-1">
            {essays.map((book) => {
              const picked = book.id === active.id;
              return (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(book.id);
                    playStressTap(soundEnabled);
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    transform: picked
                      ? "translateY(-16px) translateZ(48px) rotateY(-22deg)"
                      : "translateY(0px) translateZ(0px) rotateY(-8deg)",
                    transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                    boxShadow: picked
                      ? "inset 0 1px 0 rgba(255,255,255,0.45), 0 18px 36px rgba(232,154,60,0.22)"
                      : "inset 0 1px 0 rgba(255,255,255,0.25), 0 12px 24px rgba(0,0,0,0.4)",
                  }}
                  className={`relative w-16 sm:w-20 h-48 rounded-lg backdrop-blur-2xl border p-2.5 flex flex-col justify-between items-center cursor-pointer transition-colors ${
                    picked
                      ? "bg-amber-500/20 border-amber-300/60 text-white"
                      : "bg-white/[0.07] border-white/20 text-zinc-300 hover:bg-white/[0.12]"
                  }`}
                >
                  <span className="text-[8px] font-mono uppercase tracking-widest opacity-80">
                    {book.readTime}
                  </span>
                  <span
                    className="text-xs font-semibold leading-tight"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {book.title.split(":")[0]}
                  </span>
                  <BookOpen size={12} className="opacity-75" />
                </button>
              );
            })}
          </div>

          {/* Edge-Lit Glass Shelf Plank */}
          <div
            className="h-2.5 w-full rounded-full bg-white/[0.12] border border-white/30 backdrop-blur-md"
            style={{
              boxShadow: "0 10px 30px rgba(232, 154, 60, 0.16), inset 0 1px 0 rgba(255,255,255,0.5)",
            }}
          />
        </div>
      </div>

      {/* Crystal Reading Folio */}
      <div className="lg:col-span-6">
        <div
          className="p-6 sm:p-8 rounded-2xl backdrop-blur-2xl bg-white/[0.05] border border-white/20 space-y-4"
          style={{
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.32), 0 24px 60px rgba(0,0,0,0.45)",
          }}
        >
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-300">{active.tag}</span>
            <span className="text-zinc-400">
              {active.date} • {active.readTime}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-white">{active.title}</h3>
          <p className="text-sm text-zinc-300 leading-relaxed">{active.summary}</p>

          <div className="pt-3 flex items-center justify-between border-t border-white/15">
            <a
              href={active.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#07080c] text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <span>Read on Hashnode</span>
              <ArrowUpRight size={14} />
            </a>
            <span className="text-[11px] font-mono text-zinc-400">
              Tap acrylic spines to switch
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
