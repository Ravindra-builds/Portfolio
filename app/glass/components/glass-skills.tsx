"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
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

type GlassCat = "All" | "Basics & CS" | "Full-Stack" | "AI & Cloud";

interface PrismTile {
  name: string;
  cat: Exclude<GlassCat, "All">;
  icon: React.ReactNode;
}

const PRISM_TILES: PrismTile[] = [
  { name: "C", cat: "Basics & CS", icon: <SiC size={21} className="text-slate-200" /> },
  { name: "C++", cat: "Basics & CS", icon: <SiCplusplus size={21} className="text-[#659AD2]" /> },
  { name: "Java", cat: "Basics & CS", icon: <FaJava size={21} className="text-[#f87171]" /> },
  { name: "Python", cat: "Basics & CS", icon: <SiPython size={21} className="text-[#60a5fa]" /> },
  { name: "JavaScript", cat: "Basics & CS", icon: <SiJavascript size={20} className="text-[#F7DF1E]" /> },
  { name: "TypeScript", cat: "Basics & CS", icon: <SiTypescript size={21} className="text-[#38bdf8]" /> },
  { name: "OS & HLD", cat: "Basics & CS", icon: <Cpu size={21} className="text-amber-300" /> },
  { name: "Networks", cat: "Basics & CS", icon: <Network size={21} className="text-cyan-300" /> },

  { name: "React 19", cat: "Full-Stack", icon: <SiReact size={22} className="text-[#61DAFB]" /> },
  { name: "Next.js 16", cat: "Full-Stack", icon: <SiNextdotjs size={21} className="text-white" /> },
  { name: "Tailwind v4", cat: "Full-Stack", icon: <SiTailwindcss size={22} className="text-[#38BDF8]" /> },
  { name: "Node.js", cat: "Full-Stack", icon: <SiNodedotjs size={22} className="text-[#68A063]" /> },
  { name: "Express.js", cat: "Full-Stack", icon: <SiExpress size={21} className="text-zinc-200" /> },
  { name: "Socket.IO", cat: "Full-Stack", icon: <SiSocketdotio size={21} className="text-white" /> },
  { name: "JWT & Sec", cat: "Full-Stack", icon: <ShieldCheck size={21} className="text-emerald-300" /> },

  { name: "PostgreSQL", cat: "AI & Cloud", icon: <SiPostgresql size={22} className="text-[#60a5fa]" /> },
  { name: "Drizzle ORM", cat: "AI & Cloud", icon: <SiDrizzle size={21} className="text-[#C5F74F]" /> },
  { name: "MongoDB", cat: "AI & Cloud", icon: <SiMongodb size={22} className="text-[#47A248]" /> },
  { name: "Redis", cat: "AI & Cloud", icon: <SiRedis size={22} className="text-[#f87171]" /> },
  { name: "Upstash", cat: "AI & Cloud", icon: <SiUpstash size={21} className="text-[#00E599]" /> },
  { name: "Docker", cat: "AI & Cloud", icon: <SiDocker size={22} className="text-[#38bdf8]" /> },
  { name: "R2 Cloud", cat: "AI & Cloud", icon: <SiCloudflare size={22} className="text-[#F38020]" /> },
  { name: "OpenAI", cat: "AI & Cloud", icon: <VscOpenai size={23} className="text-emerald-300" /> },
  { name: "Gemini API", cat: "AI & Cloud", icon: <Sparkles size={21} className="text-blue-300" /> },
  { name: "RAG / Mem0", cat: "AI & Cloud", icon: <Database size={21} className="text-violet-300" /> },
  { name: "Vercel AI", cat: "AI & Cloud", icon: <SiVercel size={19} className="text-white" /> },
  { name: "ML Basics", cat: "AI & Cloud", icon: <SiScikitlearn size={22} className="text-[#F7931E]" /> },
  { name: "Git", cat: "AI & Cloud", icon: <SiGit size={21} className="text-[#F05032]" /> },
];

export function GlassSkills({ soundEnabled }: { soundEnabled: boolean }) {
  const [cat, setCat] = useState<GlassCat>("All");

  const visible =
    cat === "All" ? PRISM_TILES : PRISM_TILES.filter((t) => t.cat === cat);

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
            className={`px-4 py-1.5 rounded-full text-xs font-medium backdrop-blur-md transition-all cursor-pointer border ${
              cat === tab
                ? "bg-white text-[#07080c] border-white font-semibold"
                : "bg-white/[0.05] border-white/15 text-zinc-300 hover:bg-white/[0.1]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Beveled Optical Prism Keycap Tiles */}
      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-3">
        {visible.map((tile, i) => (
          <motion.div
            key={tile.name}
            animate={{ y: i % 2 === 0 ? [-4, 4, -4] : [4, -4, 4] }}
            transition={{
              duration: 3.4 + (i % 4) * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.08, y: -6 }}
            onClick={() => playStressTap(soundEnabled)}
            style={{
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(255,255,255,0.06), 0 12px 26px rgba(0,0,0,0.35)",
            }}
            className="p-3.5 rounded-2xl backdrop-blur-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/18 hover:border-amber-300/50 flex flex-col items-center justify-center gap-2 text-center cursor-pointer transition-colors"
          >
            {tile.icon}
            <span className="text-[11px] font-medium text-zinc-200 truncate max-w-full">
              {tile.name}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
