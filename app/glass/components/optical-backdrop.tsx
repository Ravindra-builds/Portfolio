"use client";

import React, { useEffect, useRef } from "react";

export function OpticalBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const coarseQuery = window.matchMedia("(pointer: coarse)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let maxScroll = 1;
    let isMobile = coarseQuery.matches || width < 768;
    let dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);

    const updateMaxScroll = () => {
      maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = coarseQuery.matches || width < 768;
      dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      updateMaxScroll();
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    let scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const onScroll = () => {
      scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const pointer = { x: 0.5, y: 0.4, tx: 0.5, ty: 0.4 };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.tx = e.clientX / Math.max(1, width);
      pointer.ty = e.clientY / Math.max(1, height);
    };
    if (!isMobile) {
      window.addEventListener("pointermove", onMove, { passive: true });
    }

    const orbs = [
      { bx: 0.24, by: 0.28, r: 340, color: "rgba(232, 154, 60, 0.24)", mid: "rgba(232, 154, 60, 0.06)", speed: 0.35, phase: 0 },
      { bx: 0.78, by: 0.22, r: 390, color: "rgba(148, 163, 184, 0.18)", mid: "rgba(148, 163, 184, 0.06)", speed: 0.25, phase: 1.4 },
      { bx: 0.62, by: 0.72, r: 420, color: "rgba(99, 102, 241, 0.17)", mid: "rgba(99, 102, 241, 0.06)", speed: 0.28, phase: 2.7 },
      { bx: 0.18, by: 0.82, r: 310, color: "rgba(245, 158, 11, 0.16)", mid: "rgba(245, 158, 11, 0.06)", speed: 0.32, phase: 4.1 },
    ];

    let time = 0;
    let rafId = 0;
    let lastDraw = 0;

    const drawFrame = (now: number) => {
      if (!reducedQuery.matches) {
        rafId = requestAnimationFrame(drawFrame);
      }

      if (document.hidden) return;

      // Throttle mobile canvas background updates to ~30fps so native touch scroll gets priority
      const minInterval = isMobile ? 32 : 0;
      if (minInterval > 0 && now - lastDraw < minInterval) return;
      lastDraw = now;

      time += isMobile ? 0.014 : 0.008;

      if (!isMobile) {
        pointer.x += (pointer.tx - pointer.x) * 0.04;
        pointer.y += (pointer.ty - pointer.y) * 0.04;
      }

      ctx.clearRect(0, 0, width, height);

      const activeOrbs = isMobile ? orbs.slice(0, 3) : orbs;
      for (let i = 0; i < activeOrbs.length; i++) {
        const orb = activeOrbs[i];
        const ox =
          (orb.bx +
            Math.sin(time * orb.speed + orb.phase) * 0.12 +
            (pointer.x - 0.5) * 0.08) *
          width;
        const oy =
          ((orb.by +
            Math.cos(time * orb.speed * 0.8 + orb.phase) * 0.1 -
            scrollRatio * 0.32 +
            i * 0.06) %
            1.2) *
          height;

        const rad = orb.r * (width < 640 ? 0.72 : 1);
        const grad = ctx.createRadialGradient(ox, oy, 12, ox, oy, rad);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(0.55, orb.mid);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ox, oy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // Batched architectural grid lines (single path + single stroke call)
      ctx.strokeStyle = "rgba(255, 255, 255, 0.032)";
      ctx.lineWidth = 1;
      const spacing = 88;
      const yOffset = (-scrollRatio * 320) % spacing;

      ctx.beginPath();
      for (let x = (width % spacing) * 0.5; x < width; x += spacing) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = yOffset; y < height; y += spacing) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
    };

    drawFrame(performance.now());

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      if (!isMobile) {
        window.removeEventListener("pointermove", onMove);
      }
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
