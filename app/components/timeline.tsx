"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";
import { Sparkles, Layers, Terminal } from "lucide-react";

interface JourneyItem {
  year: string;
  stageNumber: string;
  badge: string;
  title: string;
  summary: string;
  highlights: string[];
  icon: React.ReactNode;
}

// In ASCENDING order: 2024 -> 2025 -> 2026
const journeyStages: JourneyItem[] = [
  {
    year: "2024",
    stageNumber: "Stage 01",
    badge: "The Foundation",
    title: "Computer Science Foundations & First Principles",
    summary:
      "Started my BCA journey at DSPMU and built my programming foundations. Focused on understanding how code works, solving problems with C and C++, and developing a stronger grasp of core computer science concepts.",
    highlights: [
      "Built programming fundamentals through C, C++, pointers, memory management, and problem-solving",
      "Developed an understanding of object-oriented programming and data structures",
      "Studied core concepts in operating systems, computer networks, and HTTP",
      "Started connecting academic concepts with practical software development",
    ],
    icon: <Terminal size={14} className="text-amber-500" />,
  },
  {
    year: "2025",
    stageNumber: "Stage 02",
    badge: "Full-Stack Engineering",
    title: "From Web Development to Building Complete Systems",
    summary:
      "Moved beyond individual technologies and started building applications with real backend logic, databases, authentication, and real-time communication. Gained practical development experience through my full-stack internship and projects.",
    highlights: [
      "Completed a Full-Stack Web Development Internship at G TEC Computer Education",
      "Built ConvoX, a real-time chat application using WebSockets and Redis Pub/Sub",
      "Developed Rentique, a full-stack house rental platform with booking and availability workflows",
      "Explored API design, database modeling, caching, authentication, and system design fundamentals",
    ],
    icon: <Layers size={14} className="text-amber-500" />,
  },
  {
    year: "2026",
    stageNumber: "Stage 03",
    badge: "Applied AI & Product Engineering",
    title: "Building AI Systems, Competing & Shipping Products",
    summary:
      "Shifted from building conventional web applications to engineering AI-powered products. Worked with LLM integrations, agent orchestration, conversational memory, retrieval, and streaming while learning to balance technical complexity with actual user needs.",
    highlights: [
      "Shipped SkillFarm v1, a free AI-powered learning workspace with specialized mentors and contextual learning workflows",
      "Started my hackathon journey as a team leader with Team TechKnights, winning 1st place and ₹20,000 at Martinovation 2026 with P2Shield, an LLM privacy firewall, among 52 competing teams",
      "Built ChatMate, a multi-LLM chat platform with streaming, conversation branching, and tool calling",
      "Led team development of PRAGATI for SIH 2026, focused on predictive infrastructure monitoring and project-delay analysis",
      "Explored retrieval-based AI applications through ChaiBookLM and RAG workflows for contextual AI responses",
    ],
    icon: <Sparkles size={14} className="text-amber-500" />,
  },
];

// Interactive Joint Circle Beacon that illuminates in golden color as the scroll reaches it
function MilestoneBeacon({
  index,
  smoothProgress,
}: {
  index: number;
  smoothProgress: MotionValue<number>;
}) {
  const threshold = index === 0 ? 0.05 : index === 1 ? 0.5 : 0.9;

  const isReached = useTransform(
    smoothProgress,
    [threshold - 0.06, threshold],
    [0, 1]
  );

  const scale = useTransform(
    smoothProgress,
    [threshold - 0.08, threshold, threshold + 0.08],
    [1, 1.12, 1]
  );

  const borderColor = useTransform(
    isReached,
    [0, 1],
    ["rgba(160, 160, 160, 0.35)", "rgba(217, 119, 6, 0.9)"]
  );

  const dotBg = useTransform(
    isReached,
    [0, 1],
    ["rgba(160, 160, 160, 0.35)", "#d97706"]
  );

  const dotScale = useTransform(isReached, [0, 1], [0.75, 1.1]);

  return (
    <motion.div
      style={{
        scale,
        borderColor,
      }}
      className="absolute left-4 sm:left-6 -translate-x-1/2 top-6 w-5 h-5 rounded-full bg-card border-2 flex items-center justify-center z-20 shrink-0 transition-colors"
    >
      <motion.span
        style={{
          backgroundColor: dotBg,
          scale: dotScale,
        }}
        className="w-2 h-2 rounded-full"
      />
    </motion.div>
  );
}

// Stage card with scroll-linked subtle border highlight
function StageCard({
  stage,
  index,
  smoothProgress,
}: {
  stage: JourneyItem;
  index: number;
  smoothProgress: MotionValue<number>;
}) {
  const threshold = index === 0 ? 0.05 : index === 1 ? 0.5 : 0.9;
  const isReached = useTransform(
    smoothProgress,
    [threshold - 0.06, threshold],
    [0, 1]
  );

  const cardBorder = useTransform(
    isReached,
    [0, 1],
    ["rgba(160, 160, 160, 0.2)", "rgba(217, 119, 6, 0.4)"]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="w-full pl-10 sm:pl-14"
    >
      <motion.div
        style={{
          borderColor: cardBorder,
        }}
        className="p-6 sm:p-7 rounded-2xl bg-card border transition-colors duration-200"
      >
        {/* Year & Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono font-semibold text-amber-800 dark:text-amber-300 px-2.5 py-0.5 rounded-full bg-amber-500/12 border border-amber-500/25">
            {stage.year} • {stage.stageNumber}
          </span>
          <span className="text-[11px] font-mono text-muted-foreground">
            {stage.badge}
          </span>
        </div>

        <h3 className="text-lg font-bold text-foreground mb-2.5 flex items-center gap-2">
          <span>{stage.title}</span>
        </h3>

        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {stage.summary}
        </p>

        <ul className="space-y-1.5 text-sm text-foreground/85">
          {stage.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="text-amber-700 dark:text-amber-400 font-bold select-none">•</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 75%"],
  });

  // Fluid spring physics for scroll progress line
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <section
      id="journey"
      className="py-20 md:py-28 border-t border-border/50 relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="space-y-3 mb-14 text-left">
          <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground block">
            04 — Trajectory
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Engineering Journey.
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
            From learning computer science fundamentals to building products, leading teams,
            and shipping AI-powered applications.
          </p>
        </div>

        {/* Timeline Container with Crisp Scroll Spine */}
        <div ref={containerRef} className="relative">
          {/* Vertical Spine Wrapper (runs from top circle to bottom circle) */}
          <div className="absolute left-4 sm:left-6 -translate-x-1/2 top-6 bottom-6 w-px pointer-events-none">
            {/* Background static neutral spine */}
            <div className="w-full h-full bg-border" />

            {/* Clean Progress Fill */}
            <motion.div
              style={{ scaleY: smoothProgress, originY: 0 }}
              className="absolute inset-0 w-full bg-amber-600/80 dark:bg-amber-400/80 z-10"
            />
          </div>

          {/* Timeline Stages */}
          <div className="space-y-8 sm:space-y-10">
            {journeyStages.map((stage, index) => (
              <div key={stage.year} className="relative flex items-start">
                {/* Joint Circle Beacon — Highlights in golden color as the scroll beam touches it */}
                <MilestoneBeacon
                  index={index}
                  smoothProgress={smoothProgress}
                />

                {/* Stage Card Consistent on the Right Side */}
                <StageCard
                  stage={stage}
                  index={index}
                  smoothProgress={smoothProgress}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
