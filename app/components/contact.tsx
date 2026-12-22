"use client";

import React, { useState } from "react";
import { Mail, MapPin, Copy, Check, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { SiHashnode } from "react-icons/si";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "yadavravindra7292@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 border-t border-border/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="space-y-3 mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground block">
            08 — Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight">
            Let&apos;s work together.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
            Open to full-time software engineering roles, AI product contracts, and technical collaborations.
          </p>
        </div>

        {/* Contact Plinth Card */}
        <div className="p-5 sm:p-8 rounded-2xl bg-card border border-border hover:border-foreground/20 transition-colors space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1 min-w-0">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Direct Email
              </span>
              <a
                href={`mailto:${email}`}
                className="text-[13px] xs:text-base sm:text-xl md:text-2xl font-bold font-mono text-foreground hover:text-amber-700 dark:hover:text-amber-400 transition-colors block truncate sm:overflow-visible"
                title={email}
              >
                {email}
              </a>
              <span className="text-xs font-mono text-muted-foreground block pt-1">
                Ranchi, Jharkhand, India • Open to Remote Worldwide
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`mailto:${email}`}
                className="px-6 py-2.5 rounded-full bg-foreground text-background text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Send Email
              </a>

              <button
                onClick={handleCopy}
                className="px-5 py-2.5 rounded-full border border-border bg-card hover:bg-muted text-foreground text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                {copied ? "Copied!" : "Copy Address"}
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
            <div className="shrink-0">
              <span className="text-emerald-700 dark:text-emerald-400 font-medium">Available for Hire</span>
              <span> • Notice: Immediate</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-4">
              <a
                href="https://github.com/Ravindra-builds"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors flex items-center gap-1"
              >
                <FaGithub size={14} />
                <span>GitHub</span>
              </a>
              <span>•</span>
              <a
                href="https://www.linkedin.com/in/ravindra-yadav-778498390/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors flex items-center gap-1"
              >
                <FaLinkedin size={14} />
                <span>LinkedIn</span>
              </a>
              <span>•</span>
              <a
                href="https://x.com/YadavRavin7292"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors flex items-center gap-1"
              >
                <FaTwitter size={14} />
                <span>Twitter</span>
              </a>
              <span>•</span>
              <a
                href="https://rvindra.hashnode.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors flex items-center gap-1"
              >
                <SiHashnode size={13} />
                <span>Articles</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
