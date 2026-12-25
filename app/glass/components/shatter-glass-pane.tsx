"use client";

import React, { useEffect, useRef, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import {
  playGlassShatter,
  playRestoreChime,
  playStressTap,
} from "../utils/glass-audio";

export type FrostLevel = "heavy" | "medium" | "crystal";

interface ShatterGlassPaneProps {
  surface: React.ReactNode;
  revealed: React.ReactNode;
  soundEnabled: boolean;
  frostLevel?: FrostLevel;
  accentColor?: string;
  className?: string;
  hintText?: string;
}

interface CrackLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
}

interface Shard {
  poly: Array<{ x: number; y: number }>;
  cx: number;
  cy: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  alpha: number;
  tint: string;
}

// Lighter GPU-friendly blur on narrow/mobile screens; full refraction on sm+ viewports
const FROST_CLASSES: Record<FrostLevel, string> = {
  heavy:
    "backdrop-blur-md sm:backdrop-blur-[22px] sm:backdrop-saturate-150 bg-[#0c1018]/80 sm:bg-white/[0.065]",
  medium:
    "backdrop-blur-sm sm:backdrop-blur-[14px] sm:backdrop-saturate-125 bg-[#0c1018]/72 sm:bg-white/[0.045]",
  crystal:
    "backdrop-blur-[6px] sm:backdrop-blur-[8px] sm:backdrop-saturate-150 bg-[#0c1018]/55 sm:bg-white/[0.025]",
};

export function ShatterGlassPane({
  surface,
  revealed,
  soundEnabled,
  frostLevel = "medium",
  accentColor = "#e89a3c",
  className = "",
  hintText = "Tap to crack • Double-tap to shatter",
}: ShatterGlassPaneProps) {
  const paneRef = useRef<HTMLDivElement>(null);
  const shardCanvasRef = useRef<HTMLCanvasElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const [glassState, setGlassState] = useState<"intact" | "cracked" | "broken">("intact");
  const [impact, setImpact] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [cracks, setCracks] = useState<CrackLine[]>([]);
  const [recoil, setRecoil] = useState(false);

  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const buildCracks = (ox: number, oy: number, w: number, h: number): CrackLine[] => {
    const lines: CrackLine[] = [];
    const spokes = 9;
    const maxDist = Math.hypot(w, h) * 0.55;

    for (let i = 0; i < spokes; i++) {
      const baseAngle = (i / spokes) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
      let px = ox;
      let py = oy;
      const segments = 4;

      for (let s = 1; s <= segments; s++) {
        const len = (maxDist / segments) * (0.45 + Math.random() * 0.45);
        const angle = baseAngle + (Math.random() - 0.5) * 0.28;
        const nx = px + Math.cos(angle) * len;
        const ny = py + Math.sin(angle) * len;
        lines.push({
          x1: px,
          y1: py,
          x2: nx,
          y2: ny,
          width: s === 1 ? 1.5 : 0.85,
        });

        if (s === 2 && Math.random() > 0.35) {
          const bAngle = angle + (Math.random() > 0.5 ? 0.55 : -0.55);
          lines.push({
            x1: nx,
            y1: ny,
            x2: nx + Math.cos(bAngle) * len * 0.65,
            y2: ny + Math.sin(bAngle) * len * 0.65,
            width: 0.7,
          });
        }
        px = nx;
        py = ny;
      }
    }
    return lines;
  };

  const launchShatterCanvas = (ox: number, oy: number) => {
    const pane = paneRef.current;
    const canvas = shardCanvasRef.current;
    if (!pane || !canvas) return;

    const rect = pane.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const shards: Shard[] = [];
    const sectors = 12;
    const rings = [0, 0.28, 0.65, 1.35];
    const maxR = Math.hypot(w, h) * 0.95;

    for (let rIdx = 0; rIdx < rings.length - 1; rIdx++) {
      const rIn = rings[rIdx] * maxR;
      const rOut = rings[rIdx + 1] * maxR;

      for (let s = 0; s < sectors; s++) {
        const a1 = (s / sectors) * Math.PI * 2 + rIdx * 0.2;
        const a2 = ((s + 1) / sectors) * Math.PI * 2 + rIdx * 0.2;
        const midA = (a1 + a2) * 0.5;

        const pts =
          rIn === 0
            ? [
                { x: ox, y: oy },
                { x: ox + Math.cos(a1) * rOut, y: oy + Math.sin(a1) * rOut },
                { x: ox + Math.cos(a2) * rOut, y: oy + Math.sin(a2) * rOut },
              ]
            : [
                { x: ox + Math.cos(a1) * rIn, y: oy + Math.sin(a1) * rIn },
                { x: ox + Math.cos(a1) * rOut, y: oy + Math.sin(a1) * rOut },
                { x: ox + Math.cos(a2) * rOut, y: oy + Math.sin(a2) * rOut },
                { x: ox + Math.cos(a2) * rIn, y: oy + Math.sin(a2) * rIn },
              ];

        const cx = pts.reduce((sum, p) => sum + p.x, 0) / pts.length;
        const cy = pts.reduce((sum, p) => sum + p.y, 0) / pts.length;

        const speed = 1.6 + Math.random() * 3.8 + (rIdx === 0 ? 1.5 : 0);
        shards.push({
          poly: pts.map((p) => ({ x: p.x - cx, y: p.y - cy })),
          cx,
          cy,
          vx: Math.cos(midA) * speed,
          vy: Math.sin(midA) * speed - 1.5,
          rot: 0,
          vRot: (Math.random() - 0.5) * 0.14,
          alpha: 0.92,
          tint:
            Math.random() > 0.72
              ? "rgba(232, 154, 60, 0.18)"
              : "rgba(255, 255, 255, 0.14)",
        });
      }
    }

    cancelAnimationFrame(rafRef.current);

    const step = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = false;

      for (let i = 0; i < shards.length; i++) {
        const sh = shards[i];
        if (sh.alpha <= 0.01) continue;
        alive = true;

        sh.cx += sh.vx;
        sh.cy += sh.vy;
        sh.vy += 0.28;
        sh.rot += sh.vRot;
        sh.alpha *= 0.945;

        ctx.save();
        ctx.translate(sh.cx, sh.cy);
        ctx.rotate(sh.rot);
        ctx.globalAlpha = sh.alpha;

        ctx.beginPath();
        for (let j = 0; j < sh.poly.length; j++) {
          const pt = sh.poly[j];
          if (j === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();

        ctx.fillStyle = sh.tint;
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.restore();
      }

      if (alive) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        // Release GPU canvas allocation after shatter particles settle
        canvas.width = 0;
        canvas.height = 0;
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const triggerFractureAt = (clientX: number, clientY: number, forceBreak = false) => {
    const pane = paneRef.current;
    if (!pane) return;
    const rect = pane.getBoundingClientRect();
    const ox = Math.max(8, Math.min(rect.width - 8, clientX - rect.left));
    const oy = Math.max(8, Math.min(rect.height - 8, clientY - rect.top));

    setRecoil(true);
    setTimeout(() => setRecoil(false), 110);

    if (!forceBreak && glassState === "intact") {
      setImpact({ x: ox, y: oy });
      setCracks(buildCracks(ox, oy, rect.width, rect.height));
      setGlassState("cracked");
      playStressTap(soundEnabled);
    } else if (glassState === "cracked" || forceBreak) {
      setGlassState("broken");
      playGlassShatter(soundEnabled);
      launchShatterCanvas(ox, oy);
    }
  };

  const handlePaneClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (glassState === "broken") return;
    // Allow interactive links/buttons inside card to work normally without cracking glass
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;

    triggerFractureAt(e.clientX, e.clientY, e.detail >= 2);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || glassState === "broken") return;
    const pane = paneRef.current;
    const glareEl = glareRef.current;
    if (!pane || !glareEl) return;
    const rect = pane.getBoundingClientRect();
    const gx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const gy = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    glareEl.style.opacity = "1";
    glareEl.style.background = `radial-gradient(360px circle at ${gx}% ${gy}%, rgba(255,255,255,0.16), ${accentColor}12 35%, transparent 68%)`;
  };

  const handlePointerLeave = () => {
    if (glareRef.current) {
      glareRef.current.style.opacity = "0.35";
    }
  };

  const handleRestore = (e: React.MouseEvent) => {
    e.stopPropagation();
    setGlassState("intact");
    setCracks([]);
    playRestoreChime(soundEnabled);
  };

  return (
    <div
      ref={paneRef}
      onClick={handlePaneClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: recoil ? "scale(0.988)" : "scale(1)",
        transition: "transform 0.14s cubic-bezier(0.2, 0.8, 0.2, 1)",
      }}
      className={`relative grid rounded-2xl overflow-hidden select-none touch-manipulation ${
        glassState !== "broken" ? "cursor-pointer" : ""
      } ${className}`}
    >
      {/* =====================================================
          LAYER 1 (UNDERNEATH): RAW SYSTEM ARCHITECTURE LAYER
         ===================================================== */}
      <div
        className={`col-start-1 row-start-1 relative z-0 h-full bg-[#090c12]/95 border border-white/10 rounded-2xl transition-opacity duration-300 ${
          glassState === "broken" ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Subtle blueprint grid underneath glass */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-6">
          {revealed}

          <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400/90 inline-flex items-center gap-1">
              <Sparkles size={11} /> Glass Broken • Internals Exposed
            </span>
            <button
              type="button"
              onClick={handleRestore}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-medium text-white transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw size={11} />
              <span>Restore Glass</span>
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================
          LAYER 2 (SURFACE): REAL PHYSICAL OPTICAL GLASS PANE
         ===================================================== */}
      {glassState !== "broken" && (
        <div
          className={`col-start-1 row-start-1 relative z-10 rounded-2xl ${FROST_CLASSES[frostLevel]} border border-white/20 flex flex-col justify-between p-5 sm:p-6`}
          style={{
            boxShadow:
              "inset 0 1px 0 rgba(255, 255, 255, 0.32), inset 0 -1px 0 rgba(255, 255, 255, 0.08), 0 14px 36px rgba(0, 0, 0, 0.42)",
          }}
        >
          {/* Lightweight diagonal optical specular sheen (zero-cost compared to SVG turbulence) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.065) 0%, transparent 45%, rgba(255,255,255,0.025) 100%)",
            }}
          />

          {/* Live Specular Fresnel Glare following desktop cursor (direct DOM update, zero re-renders) */}
          <div
            ref={glareRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300 hidden sm:block"
            style={{
              opacity: 0.35,
              background: `radial-gradient(360px circle at 50% 30%, rgba(255,255,255,0.16), ${accentColor}12 35%, transparent 68%)`,
            }}
          />

          {/* Etched Stress Cracks SVG Overlay (after 1st tap/click) */}
          {glassState === "cracked" && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full z-20"
            >
              <circle
                cx={impact.x}
                cy={impact.y}
                r="5"
                fill="rgba(255,255,255,0.75)"
              />
              <circle
                cx={impact.x}
                cy={impact.y}
                r="14"
                fill="none"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="0.8"
              />
              {cracks.map((c, idx) => (
                <line
                  key={idx}
                  x1={c.x1}
                  y1={c.y1}
                  x2={c.x2}
                  y2={c.y2}
                  stroke="rgba(255, 255, 255, 0.72)"
                  strokeWidth={c.width}
                  strokeLinecap="round"
                />
              ))}
            </svg>
          )}

          <div className="relative z-10 h-full flex flex-col justify-between">
            {surface}

            {/* Interactive Crack / Break Trigger Hint for Touch & Keyboard Users */}
            <div className="pt-3 mt-3 border-t border-white/15 flex items-center justify-between gap-2 text-[10.5px] font-mono text-zinc-300/85">
              <span>
                {glassState === "cracked"
                  ? "Stressed! Tap again to shatter"
                  : hintText}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const rect = paneRef.current?.getBoundingClientRect();
                  const cx = rect ? rect.left + rect.width * 0.5 : e.clientX;
                  const cy = rect ? rect.top + rect.height * 0.5 : e.clientY;
                  triggerFractureAt(cx, cy, true);
                }}
                className="px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors cursor-pointer shrink-0"
              >
                Break Glass
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
          LAYER 3: FLYING VORONOI GLASS SHARD PHYSICS CANVAS
         ===================================================== */}
      <canvas
        ref={shardCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 w-full h-full"
      />
    </div>
  );
}
