"use client";

import React, { useState } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import type { EssayData } from "@/data/portfolio";
import { playStressTap } from "../utils/glass-audio";
import { ShatterGlassPane } from "./shatter-glass-pane";

const ESSAY_NOTES: Record<string, string[]> = {
  "rag-fails": [
    "Why naive fixed-size chunking severs semantic context",
    "Embedding retrieval blind spots on exact entities & numbers",
    "How query rewriting, reranking & citations fix hallucinations",
  ],
  "context-window": [
    "Working memory limits vs transformer quadratic attention",
    "Context rot & lost-in-the-middle recall degradation",
    "Externalizing persistent state via Mem0 & vector recall",
  ],
  "chatgpt-attention": [
    "Subword BPE tokenization from raw characters to token IDs",
    "Dense vector projections capturing semantic similarity",
    "Self-attention heads weighting relationships across context",
  ],
};

export function GlassLibrary({
  essays,
  soundEnabled,
}: {
  essays: EssayData[];
  soundEnabled: boolean;
}) {
  const [selectedId, setSelectedId] = useState(essays[1]?.id ?? essays[0].id);
  const active = essays.find((e) => e.id === selectedId) ?? essays[0];
  const notes = ESSAY_NOTES[active.id] ?? [active.summary];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Translucent Etched Acrylic Spines on an Edge-Lit Glass Shelf */}
      <div className="lg:col-span-6">
        <div
          style={{ perspective: "1200px" }}
          className="relative py-6 px-4 rounded-2xl backdrop-blur-md sm:backdrop-blur-xl bg-[#0c1018]/75 sm:bg-white/[0.03] border border-white/15"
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
                    transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                    boxShadow: picked
                      ? "inset 0 1px 0 rgba(255,255,255,0.45), 0 16px 32px rgba(232,154,60,0.22)"
                      : "inset 0 1px 0 rgba(255,255,255,0.25), 0 10px 20px rgba(0,0,0,0.4)",
                  }}
                  className={`relative w-16 sm:w-20 h-48 rounded-lg sm:backdrop-blur-lg border p-2.5 flex flex-col justify-between items-center cursor-pointer touch-manipulation transition-colors ${
                    picked
                      ? "bg-amber-500/20 border-amber-300/60 text-white"
                      : "bg-white/[0.08] border-white/20 text-zinc-300 hover:bg-white/[0.13]"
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
            className="h-2.5 w-full rounded-full bg-white/[0.12] border border-white/30"
            style={{
              boxShadow:
                "0 10px 30px rgba(232, 154, 60, 0.16), inset 0 1px 0 rgba(255,255,255,0.5)",
            }}
          />
        </div>
      </div>

      {/* Breakable Crystal Reading Folio */}
      <div className="lg:col-span-6">
        <ShatterGlassPane
          soundEnabled={soundEnabled}
          frostLevel="heavy"
          hintText="Tap spines to switch • Break glass for reading notes"
          className="min-h-[290px]"
          surface={
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-300">{active.tag}</span>
                <span className="text-zinc-400">
                  {active.date} • {active.readTime}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white">{active.title}</h3>
              <p className="text-sm text-zinc-300 leading-relaxed">{active.summary}</p>

              <div className="pt-2">
                <a
                  href={active.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#07080c] text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  <span>Read on Hashnode</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          }
          revealed={
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
                  {active.tag} • KEY TAKEAWAYS
                </span>
                <h3 className="text-lg font-bold text-white mt-1">{active.title}</h3>
              </div>

              <ul className="space-y-2 text-xs text-zinc-200">
                {notes.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="text-amber-400">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-1">
                <a
                  href={active.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:underline"
                >
                  <span>Open Full Essay ({active.readTime})</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
}
