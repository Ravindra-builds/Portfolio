"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  Download,
  Copy,
  Check,
  Trophy,
  Sparkles,
  ArrowUpRight,
  MapPin,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { SiHashnode } from "react-icons/si";

export default function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const email = "yadavravindra7292@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Top Identity & Availability Row */}
        <div className="flex items-center gap-4 mb-9">
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border border-border bg-muted shrink-0">
            <Image
              src="/ravindra-img.png"
              alt="Ravindra Yadav"
              fill
              sizes="(max-width: 640px) 56px, 64px"
              className="object-cover"
              priority
            />
          </div>

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="text-sm sm:text-base font-semibold tracking-tight text-foreground">
                Ravindra Yadav
              </span>
              <span className="text-border hidden sm:inline">/</span>
              <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Available for roles &amp; contracts
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
              <MapPin size={11} className="shrink-0" />
              <span>Ranchi, India • Open to Remote Worldwide</span>
            </div>
          </div>
        </div>

        {/* Punchy Editorial Headline */}
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-5xl md:text-[3.5rem] font-bold tracking-tight text-foreground leading-[1.12]">
            I engineer{" "}
            <span className="font-serif italic font-normal text-amber-700 dark:text-amber-400 text-[1.1em] inline-block pr-1.5">
              practical AI
            </span>
            <br className="hidden sm:block" /> and full-stack web systems.
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Founder of{" "}
            <strong className="text-foreground font-medium">SkillFarm</strong> and
            1st-place winner at Martinovation 2026. I build RAG pipelines,
            multi-LLM workflows, and real-time backends with{" "}
            <span className="text-foreground font-medium">
              Next.js, TypeScript, Node.js, and PostgreSQL
            </span>
            .
          </p>

          {/* Hairline Proof Strip: Keeps Both SkillFarm Founder & Martinovation Winner Prominent */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl pt-1">
            <a
              href="https://skillfarm.in"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-card border border-amber-500/35 hover:border-amber-500/65 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="p-2 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-400 shrink-0">
                  <Sparkles size={14} />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-foreground truncate">
                    Founder @ SkillFarm
                  </div>
                  <div className="text-[11px] font-mono text-muted-foreground truncate">
                    skillfarm.in • Live AI Workspace
                  </div>
                </div>
              </div>
              <ArrowUpRight
                size={14}
                className="text-amber-700 dark:text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
              />
            </a>

            <a
              href="#achievements"
              className="group flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-card border border-border hover:border-foreground/25 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="p-2 rounded-lg bg-muted text-amber-700 dark:text-amber-400 shrink-0">
                  <Trophy size={14} />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-foreground truncate">
                    1st Place @ Martinovation 2026
                  </div>
                  <div className="text-[11px] font-mono text-muted-foreground truncate">
                    P2Shield • 52 Competing Teams
                  </div>
                </div>
              </div>
              <ArrowUpRight
                size={14}
                className="text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
              />
            </a>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <span>View Projects</span>
              <ArrowDown size={14} />
            </a>

            <a
              href="/Resume.pdf"
              download="Ravindra_Yadav_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-card hover:bg-muted text-foreground text-xs sm:text-sm font-medium transition-colors"
            >
              <Download size={14} className="text-amber-700 dark:text-amber-400" />
              <span>Resume</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer font-mono"
              title={`Copy ${email}`}
            >
              {copiedEmail ? (
                <Check size={14} className="text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy size={14} />
              )}
              <span>{copiedEmail ? "Email copied" : email}</span>
            </button>
          </div>

          {/* Social Links & Glass Edition Link */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 text-muted-foreground border-t border-border/50">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="https://github.com/Ravindra-builds"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors flex items-center gap-1.5 text-xs font-medium"
              >
                <FaGithub size={14} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/ravindra-yadav-778498390/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors flex items-center gap-1.5 text-xs font-medium"
              >
                <FaLinkedin size={14} />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://x.com/YadavRavin7292"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors flex items-center gap-1.5 text-xs font-medium"
              >
                <FaTwitter size={14} />
                <span>X / Twitter</span>
              </a>
              <a
                href="https://rvindra.hashnode.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors flex items-center gap-1.5 text-xs font-medium"
              >
                <SiHashnode size={12} />
                <span>Hashnode</span>
              </a>
            </div>

            <Link
              href="/glass"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
            >
              <Sparkles size={13} className="text-amber-700 dark:text-amber-400" />
              <span>Glass Edition</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
