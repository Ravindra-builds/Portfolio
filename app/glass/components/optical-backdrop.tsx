"use client";

import React, { useEffect, useRef } from "react";

interface OpticalBackdropProps {
  scrollProgress: number;
}

export function OpticalBackdrop({ scrollProgress }: OpticalBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollRef = useRef(scrollProgress);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener("resize", resize);
    resize();

    const pointer = { x: 0.5, y: 0.4, tx: 0.5, ty: 0.4 };
    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / Math.max(1, width);
      pointer.ty = e.clientY / Math.max(1, height);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Caustic light lenses drifting slowly behind the frosted glass panes
    const orbs = [
      { bx: 0.24, by: 0.28, r: 340, color: "rgba(232, 154, 60, 0.24)", speed: 0.35, phase: 0 },
      { bx: 0.78, by: 0.22, r: 390, color: "rgba(148, 163, 184, 0.18)", speed: 0.25, phase: 1.4 },
      { bx: 0.62, by: 0.72, r: 420, color: "rgba(99, 102, 241, 0.17)", speed: 0.28, phase: 2.7 },
      { bx: 0.18, by: 0.82, r: 310, color: "rgba(245, 158, 11, 0.16)", speed: 0.32, phase: 4.1 },
    ];

    let time = 0;
    let rafId = 0;

    const render = () => {
      rafId = requestAnimationFrame(render);
      time += 0.008;

      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      const s = scrollRef.current;

      ctx.clearRect(0, 0, width, height);

      // Draw refracted light ribbons moving at 0.35x relative scroll parallax
      orbs.forEach((orb, idx) => {
        const ox =
          (orb.bx + Math.sin(time * orb.speed + orb.phase) * 0.12 + (pointer.x - 0.5) * 0.08) *
          width;
        const oy =
          ((orb.by + Math.cos(time * orb.speed * 0.8 + orb.phase) * 0.1 - s * 0.32 + idx * 0.06) %
            1.2) *
          height;

        const rad = orb.r * (width < 640 ? 0.72 : 1);
        const grad = ctx.createRadialGradient(ox, oy, 12, ox, oy, rad);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(0.55, orb.color.replace(/[\d.]+\)$/, "0.06)"));
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ox, oy, rad, 0, Math.PI * 2);
        ctx.fill();
      });

      // Architectural faint optical grid behind the frosted glass so blur depth reads immediately
      ctx.strokeStyle = "rgba(255, 255, 255, 0.032)";
      ctx.lineWidth = 1;
      const spacing = 88;
      const yOffset = (-s * 320) % spacing;

      for (let x = (width % spacing) * 0.5; x < width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = yOffset; y < height; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-20 bg-[#07080c]"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none"
      />
    </>
  );
}
