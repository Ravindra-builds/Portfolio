import React from "react";
import { User, Terminal, Code2, Globe, Heart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 border-t border-border/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="space-y-3 mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground block">
            01 — Background
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Engineering background &amp; approach.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="md:col-span-8 space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            <p>
              I&apos;m <strong className="text-foreground font-semibold">Ravindra Yadav</strong>, a software developer focused on <strong className="text-foreground font-semibold">Generative AI systems and full-stack web engineering</strong>. I work on turning complex product requirements into reliable, well-structured software.
            </p>
            <p>
              Over the past two years, I progressed from fundamental computer science concepts (C/C++, Operating Systems, and networking protocols) to building production applications with <strong className="text-foreground font-semibold">React 19, Next.js 16, Node.js, and PostgreSQL</strong>.
            </p>
            <p>
              Recently, I&apos;ve been building AI-native products — including multi-agent learning workflows with memory persistence (<strong className="text-foreground font-semibold">SkillFarm</strong>), vector RAG research tools (<strong className="text-foreground font-semibold">ChaiBookLM</strong>), and privacy tooling (<strong className="text-foreground font-semibold">P2Shield</strong>, which I led with Team TechKnights to win 1st place at Martinovation 2026).
            </p>
            <p>
              Outside of shipping projects, I write technical articles on Hashnode, study distributed system architectures, and explore open-source codebases.
            </p>
          </div>

          {/* Quick Info Sidebar */}
          <div className="md:col-span-4 space-y-4">
            <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border space-y-4 text-xs">
              <div>
                <span className="text-muted-foreground font-mono uppercase tracking-wider text-[10px] block">Location</span>
                <span className="text-foreground font-semibold mt-0.5 block">Ranchi, India</span>
              </div>
              <div className="pt-3 border-t border-border/60">
                <span className="text-muted-foreground font-mono uppercase tracking-wider text-[10px] block">Degree</span>
                <span className="text-foreground font-semibold mt-0.5 block">BCA (Computer Applications)</span>
              </div>
              <div className="pt-3 border-t border-border/60">
                <span className="text-muted-foreground font-mono uppercase tracking-wider text-[10px] block">Core Stack</span>
                <span className="text-foreground font-semibold mt-0.5 block">Next.js 16, React 19, TypeScript, GenAI, PostgreSQL</span>
              </div>
              <div className="pt-3 border-t border-border/60">
                <span className="text-muted-foreground font-mono uppercase tracking-wider text-[10px] block">Availability</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-semibold mt-0.5 block">
                  Open to Roles &amp; Contracts
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
