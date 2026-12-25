"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDown,
  BookOpen,
  Check,
  Copy,
  Download,
  Layers,
  Mail,
  Maximize2,
  ShieldCheck,
  Trophy,
  Volume2,
  VolumeX,
  X,
  Compass,
  Cpu,
  Radio,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { SiHashnode } from "react-icons/si";
import { OpticalBackdrop } from "./components/optical-backdrop";
import {
  ShatterGlassPane,
  type FrostLevel,
} from "./components/shatter-glass-pane";
import { GlassLibrary } from "./components/glass-library";
import { GlassSkills } from "./components/glass-skills";
import { playStressTap } from "./utils/glass-audio";
import {
  PORTFOLIO_CERTIFICATES,
  PORTFOLIO_EMAIL,
  PORTFOLIO_ESSAYS,
  PORTFOLIO_JOURNEY,
  PORTFOLIO_PROJECTS,
  type CertificateData,
} from "@/data/portfolio";

const SECTION_LINKS = [
  { id: "hero-glass", label: "01. Lens" },
  { id: "projects-glass", label: "02. Projects" },
  { id: "honors-glass", label: "03. Vitrines" },
  { id: "journey-glass", label: "04. Clarity" },
  { id: "writing-glass", label: "05. Library" },
  { id: "stack-glass", label: "06. Prisms" },
  { id: "contact-glass", label: "07. Signal" },
];

export default function GlassExperience() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeSection, setActiveSection] = useState(0);
  const [projectFilter, setProjectFilter] = useState<"all" | "ai" | "fullstack">("all");
  const [selectedCert, setSelectedCert] = useState<CertificateData | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Zero-reflow IntersectionObserver for active section nav indicator
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = SECTION_LINKS.findIndex((s) => s.id === entry.target.id);
            if (idx !== -1) setActiveSection(idx);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
    );

    SECTION_LINKS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filteredProjects = PORTFOLIO_PROJECTS.filter((p) => {
    if (projectFilter === "all") return true;
    if (projectFilter === "ai") {
      return ["skillfarm", "p2shield", "chaibooklm", "chatmate", "mentor-os"].includes(p.id);
    }
    return ["skillfarm", "convox", "rentique"].includes(p.id);
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_EMAIL);
    setCopiedEmail(true);
    playStressTap(soundEnabled);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="min-h-screen text-[#f1f3f6] relative selection:bg-amber-500/30">
      {/* Self-driven Refracted Caustic Light Canvas (zero React scroll re-renders) */}
      <OpticalBackdrop />

      {/* Top Glass Navigation Bar with Sound Mute Toggle */}
      <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 pt-3 pointer-events-none">
        <div
          className="max-w-6xl mx-auto flex items-center justify-between gap-3 px-4 py-2 rounded-full backdrop-blur-md sm:backdrop-blur-2xl bg-[#0b0e15]/80 sm:bg-white/[0.06] border border-white/20 pointer-events-auto"
          style={{
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.28), 0 12px 32px rgba(0,0,0,0.45)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#07080c] text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <ArrowLeft size={13} />
              <span>Classic View</span>
            </Link>

            <span className="hidden sm:inline-flex items-center gap-1.5 text-[10.5px] font-mono text-amber-300 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-400/30">
              OPTICAL GLASS
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Glass Sections">
            {SECTION_LINKS.map((sec, idx) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-colors ${
                  activeSection === idx
                    ? "bg-white/15 text-white border border-white/25"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {sec.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              aria-label={soundEnabled ? "Mute glass audio" : "Enable glass audio"}
              title={soundEnabled ? "Sound On (Click to Mute)" : "Muted (Click to Enable)"}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono transition-colors cursor-pointer touch-manipulation ${
                soundEnabled
                  ? "bg-amber-500/15 border-amber-400/35 text-amber-200"
                  : "bg-white/5 border-white/15 text-zinc-400 hover:text-white"
              }`}
            >
              {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
              <span className="hidden sm:inline">{soundEnabled ? "Sound" : "Muted"}</span>
            </button>

            <a
              href="/Resume.pdf"
              download="Ravindra_Yadav_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 bg-white/[0.08] hover:bg-white/[0.15] text-xs font-medium text-white transition-colors"
            >
              <Download size={13} className="text-amber-300" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* ======================================================
            01. HERO: REFRACTIVE CRYSTAL PORTRAIT LENS
           ====================================================== */}
        <section
          id="hero-glass"
          className="min-h-screen flex flex-col justify-center pt-24 pb-16 px-4 sm:px-6"
        >
          <div className="max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full sm:backdrop-blur-md bg-white/[0.07] border border-white/20 text-[11px] font-mono text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span>Ravindra Yadav • Ranchi, India (Remote Worldwide)</span>
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.12]">
                Polished{" "}
                <span className="font-serif italic font-normal text-amber-300 text-[1.12em]">
                  glass
                </span>{" "}
                on top. Raw systems underneath.
              </h1>

              <p className="text-sm sm:text-base text-zinc-300/90 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Founder of <strong className="text-white">SkillFarm</strong> &amp; 1st-place
                winner at Martinovation 2026. Tap any glass pane once to stress it—tap again
                or double-click to shatter the surface and inspect the architecture underneath.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <a
                  href="#projects-glass"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#07080c] text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  <span>Break Open Projects</span>
                  <ArrowDown size={14} />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full sm:backdrop-blur-xl bg-white/[0.08] border border-white/20 hover:bg-white/[0.14] text-xs sm:text-sm font-mono text-zinc-100 transition-colors cursor-pointer touch-manipulation"
                >
                  {copiedEmail ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span>{copiedEmail ? "Copied!" : PORTFOLIO_EMAIL}</span>
                </button>
              </div>
            </div>

            {/* Interactive Shatterable Portrait Crystal Monolith */}
            <div className="lg:col-span-5">
              <ShatterGlassPane
                soundEnabled={soundEnabled}
                frostLevel="crystal"
                hintText="Tap portrait lens to crack & inspect"
                className="min-h-[370px]"
                surface={
                  <div className="flex flex-col items-center text-center gap-4 my-auto py-2">
                    <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden border border-white/30 shadow-[0_18px_40px_rgba(0,0,0,0.5)]">
                      <Image
                        src="/ravindra-img.png"
                        alt="Ravindra Yadav"
                        fill
                        sizes="210px"
                        className="object-cover"
                        priority
                      />
                    </div>
                    <div>
                      <div className="text-base font-bold text-white">Ravindra Yadav</div>
                      <div className="text-xs font-mono text-amber-300">
                        AI &amp; Full-Stack Systems Engineer
                      </div>
                    </div>
                  </div>
                }
                revealed={
                  <div className="space-y-4 my-auto font-mono text-xs">
                    <div className="text-amber-400 uppercase tracking-widest text-[10.5px]">
                      KERNEL TELEMETRY • UNSEALED
                    </div>
                    <div className="space-y-2.5 text-zinc-300">
                      <div className="flex justify-between border-b border-white/10 pb-2">
                        <span className="text-zinc-500">ROLE</span>
                        <span className="text-white">Founder @ SkillFarm</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-2">
                        <span className="text-zinc-500">HONOR</span>
                        <span className="text-emerald-300">1st / 52 Teams (P2Shield)</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-2">
                        <span className="text-zinc-500">CORE</span>
                        <span className="text-white">Next.js • Node • Postgres • RAG</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">AVAILABILITY</span>
                        <span className="text-amber-300">Immediate</span>
                      </div>
                    </div>
                  </div>
                }
              />
            </div>
          </div>
        </section>

        {/* ======================================================
            02. PROJECTS: BREAK OPEN THE ARCHITECTURE
           ====================================================== */}
        <section id="projects-glass" className="py-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-amber-300 inline-flex items-center gap-1.5">
                  <Layers size={13} /> 02 — Refractive Architecture
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                  Break Glass to Inspect Internals.
                </h2>
              </div>

              <div className="flex items-center gap-1 p-1 rounded-full sm:backdrop-blur-xl bg-white/[0.06] border border-white/15 text-xs self-start sm:self-end">
                {(["all", "ai", "fullstack"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => {
                      setProjectFilter(tab);
                      playStressTap(soundEnabled);
                    }}
                    className={`px-3.5 py-1.5 rounded-full font-medium transition-colors cursor-pointer touch-manipulation ${
                      projectFilter === tab
                        ? "bg-white text-[#07080c] font-semibold"
                        : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    {tab === "all"
                      ? `All (${PORTFOLIO_PROJECTS.length})`
                      : tab === "ai"
                      ? "AI & LLMs"
                      : "Full-Stack"}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => {
                const isPrivacyGlass = project.id === "p2shield";
                return (
                  <ShatterGlassPane
                    key={project.id}
                    soundEnabled={soundEnabled}
                    frostLevel={isPrivacyGlass ? "heavy" : "medium"}
                    accentColor={project.accentColor}
                    hintText={
                      isPrivacyGlass
                        ? "Privacy Glass — tap twice to unmask"
                        : "Tap glass to reveal pipeline"
                    }
                    className="min-h-[340px]"
                    surface={
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-[10.5px] font-mono px-2.5 py-0.5 rounded-full border"
                            style={{
                              color: project.accentColor,
                              borderColor: `${project.accentColor}55`,
                              backgroundColor: `${project.accentColor}15`,
                            }}
                          >
                            {project.badge}
                          </span>
                          {isPrivacyGlass && (
                            <ShieldCheck size={15} className="text-emerald-300" />
                          )}
                        </div>

                        <div>
                          <h3 className="text-xl font-bold text-white">{project.title}</h3>
                          <p className="text-xs text-zinc-300 mt-1">{project.tagline}</p>
                        </div>

                        <p className="text-xs text-zinc-300/85 leading-relaxed line-clamp-3">
                          {project.description}
                        </p>

                        <div className="flex items-center gap-4 pt-1 text-xs">
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-amber-300 hover:underline font-medium"
                            >
                              Live Product <ArrowUpRight size={12} />
                            </a>
                          )}
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-zinc-200 hover:text-white"
                          >
                            <FaGithub size={13} /> Source
                          </a>
                        </div>
                      </div>
                    }
                    revealed={
                      <div className="space-y-4">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
                            {project.title} • SYSTEM PIPELINE
                          </span>
                          <p className="text-xs font-mono text-zinc-300 mt-1">
                            {project.architecture}
                          </p>
                        </div>

                        {/* Step-by-step Architecture Pipeline Nodes */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          {project.pipelineNodes.map((node, nIdx) => (
                            <React.Fragment key={node}>
                              <span className="text-[10.5px] font-mono px-2 py-1 rounded-md bg-white/[0.06] border border-white/15 text-white">
                                {node}
                              </span>
                              {nIdx < project.pipelineNodes.length - 1 && (
                                <span className="text-amber-400 text-xs font-mono">→</span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    }
                  />
                );
              })}
            </div>
          </div>
        </section>

        {/* ======================================================
            03. TEMPERED GLASS MUSEUM VITRINES (CERTIFICATIONS)
           ====================================================== */}
        <section id="honors-glass" className="py-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-300 inline-flex items-center gap-1.5">
                <Trophy size={13} /> 03 — Tempered Display Cases
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                Break Case to Inspect Credentials.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PORTFOLIO_CERTIFICATES.map((cert) => (
                <ShatterGlassPane
                  key={cert.id}
                  soundEnabled={soundEnabled}
                  frostLevel="heavy"
                  hintText="Sealed glass case — tap twice to unseal"
                  className="min-h-[340px]"
                  surface={
                    <div className="space-y-3 my-auto">
                      <div className="relative w-full h-44 rounded-xl overflow-hidden border border-white/20">
                        <Image
                          src={cert.image}
                          alt={cert.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 360px"
                          className="object-cover blur-[2px] opacity-80 scale-103"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/15 flex items-center justify-center">
                          <span className="px-3 py-1 rounded-full bg-black/60 border border-white/25 text-[11px] font-mono text-white">
                            TEMPERED CASE
                          </span>
                        </div>
                      </div>
                      <div className="text-xs font-mono text-amber-300">
                        {cert.isWinner ? cert.prize : cert.badge}
                      </div>
                      <h3 className="text-sm font-bold text-white">{cert.title}</h3>
                    </div>
                  }
                  revealed={
                    <div className="space-y-3">
                      <div
                        onClick={() => setSelectedCert(cert)}
                        className="relative w-full h-44 rounded-xl overflow-hidden border border-amber-400/40 cursor-pointer group"
                      >
                        <Image
                          src={cert.image}
                          alt={cert.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 360px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-xs font-medium text-white">
                          <Maximize2 size={14} /> Full Screen
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                        <span>{cert.issuer}</span>
                        <span>{cert.date}</span>
                      </div>

                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {cert.description}
                      </p>

                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-amber-300 hover:underline"
                        >
                          Verify Credential <ArrowUpRight size={12} />
                        </a>
                      )}
                    </div>
                  }
                />
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            04. PROGRESSIVE GLASS CLARITY (2024 -> 2025 -> 2026)
           ====================================================== */}
        <section id="journey-glass" className="py-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-300 inline-flex items-center gap-1.5">
                <Compass size={13} /> 04 — Frosted to Crystal Clarity
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                Engineering Progression (2024 – 2026).
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PORTFOLIO_JOURNEY.map((stage, idx) => {
                const frost: FrostLevel =
                  idx === 0 ? "heavy" : idx === 1 ? "medium" : "crystal";
                return (
                  <ShatterGlassPane
                    key={stage.year}
                    soundEnabled={soundEnabled}
                    frostLevel={frost}
                    hintText={`Opacity: ${frost.toUpperCase()} • Tap twice`}
                    className="min-h-[290px]"
                    surface={
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-3xl font-black font-mono text-amber-300">
                            {stage.year}
                          </span>
                          <span className="text-[10.5px] font-mono px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-zinc-200">
                            {stage.badge}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-white">{stage.title}</h3>
                        <p className="text-xs text-zinc-300 leading-relaxed">
                          {stage.summary}
                        </p>
                      </div>
                    }
                    revealed={
                      <div className="space-y-3">
                        <span className="text-xs font-mono text-amber-400">
                          {stage.year} • KEY MILESTONES
                        </span>
                        <ul className="space-y-2 text-xs text-zinc-200">
                          {stage.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-amber-400">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    }
                  />
                );
              })}
            </div>
          </div>
        </section>

        {/* ======================================================
            05. ETCHED ACRYLIC LIBRARY (TECHNICAL WRITING)
           ====================================================== */}
        <section id="writing-glass" className="py-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-300 inline-flex items-center gap-1.5">
                <BookOpen size={13} /> 05 — Etched Glass Archive
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                Technical Writing Library.
              </h2>
            </div>

            <GlassLibrary essays={PORTFOLIO_ESSAYS} soundEnabled={soundEnabled} />
          </div>
        </section>

        {/* ======================================================
            06. OPTICAL PRISM KEYCAP MATRIX (SKILLS)
           ====================================================== */}
        <section id="stack-glass" className="py-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-300 inline-flex items-center gap-1.5">
                <Cpu size={13} /> 06 — Optical Prism Keycaps
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                Stack &amp; CS Core.
              </h2>
            </div>

            <GlassSkills soundEnabled={soundEnabled} />
          </div>
        </section>

        {/* ======================================================
            07. FROSTED SIGNAL PLATE (CONTACT)
           ====================================================== */}
        <section id="contact-glass" className="py-24 px-4 sm:px-6">
          <div className="max-w-2xl mx-auto">
            <ShatterGlassPane
              soundEnabled={soundEnabled}
              frostLevel="heavy"
              hintText="Signal Plate — tap glass to reveal transmission specs"
              className="min-h-[300px]"
              surface={
                <div className="text-center space-y-6 py-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-[11px] font-mono text-amber-200">
                    <Radio size={13} />
                    <span>DIRECT TRANSMISSION</span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                    Let&apos;s build together.
                  </h2>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#07080c] text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedEmail ? "Copied!" : PORTFOLIO_EMAIL}</span>
                    </button>

                    <Link
                      href="/"
                      className="px-6 py-3 rounded-full border border-white/20 bg-white/[0.06] hover:bg-white/[0.12] text-xs sm:text-sm font-medium text-white transition-colors"
                    >
                      &larr; Classic Portfolio (/)
                    </Link>
                  </div>

                  <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-300">
                    <a
                      href="https://github.com/Ravindra-builds"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white inline-flex items-center gap-1.5"
                    >
                      <FaGithub size={15} /> GitHub
                    </a>
                    <a
                      href="https://www.linkedin.com/in/ravindra-yadav-778498390/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white inline-flex items-center gap-1.5"
                    >
                      <FaLinkedin size={15} /> LinkedIn
                    </a>
                    <a
                      href="https://x.com/YadavRavin7292"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white inline-flex items-center gap-1.5"
                    >
                      <FaTwitter size={15} /> X
                    </a>
                    <a
                      href="https://rvindra.hashnode.dev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white inline-flex items-center gap-1.5"
                    >
                      <SiHashnode size={13} /> Hashnode
                    </a>
                  </div>
                </div>
              }
              revealed={
                <div className="space-y-4 font-mono text-xs">
                  <div className="text-amber-400 uppercase tracking-widest text-[10.5px]">
                    SIGNAL HANDSHAKE • CHANNELS UNSEALED
                  </div>
                  <div className="space-y-2.5 text-zinc-300">
                    <div className="flex justify-between gap-2 border-b border-white/10 pb-2">
                      <span className="text-zinc-500">DIRECT MAIL</span>
                      <span className="text-white truncate">{PORTFOLIO_EMAIL}</span>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-white/10 pb-2">
                      <span className="text-zinc-500">RESPONSE SLA</span>
                      <span className="text-emerald-300">12–24 Hours (IST)</span>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-white/10 pb-2">
                      <span className="text-zinc-500">ENGAGEMENT</span>
                      <span className="text-white">Full-Time • AI Contracts</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-zinc-500">BASE</span>
                      <span className="text-amber-300">Ranchi, India • Remote</span>
                    </div>
                  </div>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PORTFOLIO_EMAIL}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#07080c] text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                      <Mail size={13} />
                      <span>Open Mail App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 bg-white/[0.08] hover:bg-white/[0.14] text-xs text-white transition-colors cursor-pointer"
                    >
                      {copiedEmail ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                      <span>{copiedEmail ? "Email Copied" : "Copy Address"}</span>
                    </button>
                  </div>
                </div>
              }
            />
          </div>
        </section>
      </main>

      {/* Full-Screen Certificate Zoom Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#0d1016] p-4 rounded-2xl border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-black/70 border border-white/20 text-white z-10 cursor-pointer"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
            <div className="relative w-full h-[60vh] rounded-xl overflow-hidden bg-black">
              <Image
                src={selectedCert.image}
                alt={selectedCert.title}
                fill
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-contain"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="font-bold text-white text-sm sm:text-base">{selectedCert.title}</h4>
                <p className="text-xs text-zinc-400 font-mono">
                  {selectedCert.issuer} • {selectedCert.date}
                </p>
              </div>
              {selectedCert.credentialUrl && (
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-amber-300 hover:underline inline-flex items-center gap-1"
                >
                  Verify <ArrowUpRight size={12} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
