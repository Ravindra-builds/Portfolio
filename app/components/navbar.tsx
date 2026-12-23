"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  FileText,
  Search,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ModeToggle } from "./mode-toggle";
import { CommandMenu } from "./command-menu";
import { ResumeModal } from "./resume-modal";

const navLinks = [
  { name: "Projects", href: "#projects" },
  { name: "Honors", href: "#achievements" },
  { name: "Stack", href: "#stack" },
  { name: "Writing", href: "#blog" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const handleToggleCommand = () => {
      setIsCommandOpen((prev) => !prev);
    };
    window.addEventListener("toggle-command-menu", handleToggleCommand);
    return () => window.removeEventListener("toggle-command-menu", handleToggleCommand);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Update active section based on scroll position
      const sections = ["about", "projects", "achievements", "journey", "stack", "blog", "faq", "contact"];
      const scrollPosition = window.scrollY + 220;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Clean Top Header -> Floating Pill on Scroll */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-300 ease-out pointer-events-none ${
          isScrolled ? "pt-2.5 sm:pt-3.5" : "pt-3 sm:pt-4"
        }`}
      >
        <nav
          className={`pointer-events-auto transition-all duration-300 ease-out flex items-center justify-between w-[95%] sm:w-[92%] max-w-5xl ${
            isScrolled
              ? "px-4 sm:px-5 py-2 rounded-full bg-background/90 dark:bg-[#0E0F12]/90 backdrop-blur-xl border border-border shadow-md shadow-black/5 dark:shadow-black/30"
              : "px-2 sm:px-4 py-2.5 rounded-full bg-transparent border border-transparent"
          }`}
          aria-label="Main Navigation"
        >
          {/* Brand Mark */}
          <a
            href="#hero"
            className="flex items-center gap-2 sm:gap-2.5 group mr-2 sm:mr-4 shrink-0 select-none"
          >
            <div className="relative w-6 h-6 sm:w-7 sm:h-7 rounded-full overflow-hidden shrink-0 group-hover:scale-105 transition-transform">
              <Image
                src="/ry-logo.png"
                alt="Ravindra Yadav Logo"
                fill
                sizes="28px"
                className="object-contain"
                priority
              />
            </div>
            <span className="font-semibold text-xs sm:text-sm tracking-tight text-foreground whitespace-nowrap group-hover:opacity-80 transition-opacity">
              Ravindra Yadav
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Right Actions: Glass Mode, Resume, Command Palette (⌘K), Theme */}
          <div className="flex items-center gap-1 sm:gap-2 ml-auto sm:ml-4 shrink-0">
            <Link
              href="/glass"
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-medium text-foreground bg-card hover:bg-muted border border-border transition-colors"
              title="Explore interactive Glassmorphism edition"
            >
              <Sparkles size={12} className="sm:w-[13px] sm:h-[13px] text-amber-700 dark:text-amber-400 shrink-0" />
              <span>Glass</span>
            </Link>

            <button
              onClick={() => setIsResumeOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-foreground bg-card hover:bg-muted border border-border transition-colors cursor-pointer"
              title="Read official resume"
            >
              <FileText size={13} className="text-amber-700 dark:text-amber-400" />
              <span>Resume</span>
            </button>

            <button
              onClick={() => setIsCommandOpen(true)}
              className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 text-muted-foreground hover:text-foreground rounded-full border border-border/70 bg-card/60 hover:bg-muted transition-colors cursor-pointer"
              aria-label="Open command palette"
              title="Search & quick jump (⌘K)"
            >
              <Search size={13} />
              <kbd className="hidden sm:inline text-[10px] font-mono text-muted-foreground">
                ⌘K
              </kbd>
            </button>

            <ModeToggle />

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 sm:p-2 md:hidden text-muted-foreground hover:text-foreground rounded-full"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-50 md:hidden p-4 rounded-2xl bg-card/95 backdrop-blur-2xl border border-border shadow-2xl space-y-3"
          >
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-border flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsResumeOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 cursor-pointer"
                >
                  <FileText size={13} />
                  <span>Read Resume</span>
                </button>
                <Link
                  href="/glass"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-amber-700 dark:hover:text-amber-400"
                >
                  <Sparkles size={13} className="text-amber-700 dark:text-amber-400" />
                  <span>Glass View</span>
                </Link>
              </div>

              <div className="flex items-center gap-3 text-muted-foreground">
                <a
                  href="https://github.com/Ravindra-builds"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub size={16} />
                </a>
                <a
                  href="https://www.linkedin.com/in/ravindra-yadav-778498390/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Command Palette */}
      <CommandMenu isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />

      {/* Interactive Resume Reader Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
}
