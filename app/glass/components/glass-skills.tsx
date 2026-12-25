"use client";

import React, { useState } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiUpstash,
  SiDrizzle,
  SiDocker,
  SiCloudflare,
  SiVercel,
  SiPython,
  SiCplusplus,
  SiGit,
  SiScikitlearn,
  SiSocketdotio,
  SiC,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { VscOpenai } from "react-icons/vsc";
import { Sparkles, Cpu, Network, Database, ShieldCheck } from "lucide-react";
import { playStressTap } from "../utils/glass-audio";
import { ShatterGlassPane, type FrostLevel } from "./shatter-glass-pane";

type GlassCat = "All" | "Basics & CS" | "Full-Stack" | "AI & Cloud";

interface PrismTile {
  name: string;
  icon: React.ReactNode;
}

interface PrismDeck {
  id: Exclude<GlassCat, "All">;
  subtitle: string;
  frostLevel: FrostLevel;
  accentColor: string;
  tiles: PrismTile[];
  architectureLine: string;
  productionProof: string[];
}

const PRISM_DECKS: PrismDeck[] = [
  {
    id: "Basics & CS",
    subtitle: "Languages & Systems Core",
    frostLevel: "crystal",
    accentColor: "#e89a3c",
    tiles: [
      { name: "C", icon: <SiC size={19} className="text-slate-200" /> },
      { name: "C++", icon: <SiCplusplus size={19} className="text-[#659AD2]" /> },
      { name: "Java", icon: <FaJava size={19} className="text-[#f87171]" /> },
      { name: "Python", icon: <SiPython size={19} className="text-[#60a5fa]" /> },
      { name: "JavaScript", icon: <SiJavascript size={18} className="text-[#F7DF1E]" /> },
      { name: "TypeScript", icon: <SiTypescript size={19} className="text-[#38bdf8]" /> },
      { name: "OS & HLD", icon: <Cpu size={19} className="text-amber-300" /> },
      { name: "Networks", icon: <Network size={19} className="text-cyan-300" /> },
    ],
    architectureLine: "First-Principles Systems & Concurrency",
    productionProof: [
      "Low-level memory models, pointers & DSA foundations in C/C++",
      "Process scheduling, thread safety, DBMS indexing & ACID guarantees",
      "TCP/IP, HTTP/3, DNS & WebSocket transport layers under HLD scale",
    ],
  },
  {
    id: "Full-Stack",
    subtitle: "Interfaces, APIs & Real-Time",
    frostLevel: "medium",
    accentColor: "#38bdf8",
    tiles: [
      { name: "React 19", icon: <SiReact size={20} className="text-[#61DAFB]" /> },
      { name: "Next.js 16", icon: <SiNextdotjs size={19} className="text-white" /> },
      { name: "Tailwind v4", icon: <SiTailwindcss size={20} className="text-[#38BDF8]" /> },
      { name: "Node.js", icon: <SiNodedotjs size={20} className="text-[#68A063]" /> },
      { name: "Express.js", icon: <SiExpress size={19} className="text-zinc-200" /> },
      { name: "Socket.IO", icon: <SiSocketdotio size={19} className="text-white" /> },
      { name: "JWT & Sec", icon: <ShieldCheck size={19} className="text-emerald-300" /> },
    ],
    architectureLine: "App Router RSC -> Node MVC -> Duplex Sockets",
    productionProof: [
      "Streaming React 19 UI + TypeScript contracts across client/server",
      "ConvoX full-duplex WebSockets synced via Redis Pub/Sub clusters",
      "P2Shield AES-256-GCM vault & JWT / Upstash throttling guards",
    ],
  },
  {
    id: "AI & Cloud",
    subtitle: "GenAI, Vector Data & Infra",
    frostLevel: "heavy",
    accentColor: "#a78bfa",
    tiles: [
      { name: "OpenAI", icon: <VscOpenai size={20} className="text-emerald-300" /> },
      { name: "Gemini API", icon: <Sparkles size={19} className="text-blue-300" /> },
      { name: "RAG / Mem0", icon: <Database size={19} className="text-violet-300" /> },
      { name: "Vercel AI", icon: <SiVercel size={17} className="text-white" /> },
      { name: "ML Basics", icon: <SiScikitlearn size={20} className="text-[#F7931E]" /> },
      { name: "PostgreSQL", icon: <SiPostgresql size={20} className="text-[#60a5fa]" /> },
      { name: "Drizzle ORM", icon: <SiDrizzle size={19} className="text-[#C5F74F]" /> },
      { name: "MongoDB", icon: <SiMongodb size={20} className="text-[#47A248]" /> },
      { name: "Redis", icon: <SiRedis size={20} className="text-[#f87171]" /> },
      { name: "Upstash", icon: <SiUpstash size={19} className="text-[#00E599]" /> },
      { name: "Docker", icon: <SiDocker size={20} className="text-[#38bdf8]" /> },
      { name: "R2 Cloud", icon: <SiCloudflare size={20} className="text-[#F38020]" /> },
      { name: "Git", icon: <SiGit size={19} className="text-[#F05032]" /> },
    ],
    architectureLine: "Supervisor Agents -> Vector Retrieval -> Typed DB",
    productionProof: [
      "SkillFarm: 6 specialized mentors + Mem0 persistent user memory",
      "ChaiBookLM: Qdrant HNSW vector search + Cloudflare R2 storage",
      "ChatMate: Vercel AI SDK multi-LLM routing & SSE tree branching",
    ],
  },
];

export function GlassSkills({ soundEnabled }: { soundEnabled: boolean }) {
  const [cat, setCat] = useState<GlassCat>("All");

  const visibleDecks =
    cat === "All" ? PRISM_DECKS : PRISM_DECKS.filter((d) => d.id === cat);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {(["All", "Basics & CS", "Full-Stack", "AI & Cloud"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => {
              setCat(tab);
              playStressTap(soundEnabled);
            }}
            className={`px-4 py-1.5 rounded-full text-xs font-medium sm:backdrop-blur-md transition-colors cursor-pointer touch-manipulation border ${
              cat === tab
                ? "bg-white text-[#07080c] border-white font-semibold"
                : "bg-white/[0.06] border-white/15 text-zinc-300 hover:bg-white/[0.12]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Breakable Prism Matrix Decks (Zero infinite per-tile motion loops for 60fps mobile scroll) */}
      <div
        className={`grid gap-6 ${
          visibleDecks.length === 1
            ? "grid-cols-1 max-w-2xl mx-auto"
            : "grid-cols-1 lg:grid-cols-3"
        }`}
      >
        {visibleDecks.map((deck) => (
          <ShatterGlassPane
            key={deck.id}
            soundEnabled={soundEnabled}
            frostLevel={deck.frostLevel}
            accentColor={deck.accentColor}
            hintText="Break prism case to inspect wiring"
            className="min-h-[340px]"
            surface={
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-white">{deck.id}</h3>
                    <p className="text-[11px] font-mono text-zinc-400">
                      {deck.subtitle}
                    </p>
                  </div>
                  <span
                    className="text-[10.5px] font-mono px-2.5 py-0.5 rounded-full border shrink-0"
                    style={{
                      color: deck.accentColor,
                      borderColor: `${deck.accentColor}55`,
                      backgroundColor: `${deck.accentColor}15`,
                    }}
                  >
                    {deck.tiles.length} Prisms
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {deck.tiles.map((tile) => (
                    <div
                      key={tile.name}
                      className="p-2.5 rounded-xl bg-white/[0.05] border border-white/12 flex flex-col items-center justify-center gap-1.5 text-center"
                    >
                      {tile.icon}
                      <span className="text-[10.5px] font-medium text-zinc-200 truncate max-w-full">
                        {tile.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            }
            revealed={
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
                    {deck.id} • SYSTEM WIRING
                  </span>
                  <p className="text-xs font-mono text-zinc-200 mt-1">
                    {deck.architectureLine}
                  </p>
                </div>

                <ul className="space-y-2.5 text-xs text-zinc-300 leading-relaxed">
                  {deck.productionProof.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span className="text-amber-400">•</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            }
          />
        ))}
      </div>
    </div>
  );
}
