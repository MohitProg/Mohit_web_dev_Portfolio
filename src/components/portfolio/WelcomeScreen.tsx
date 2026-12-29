"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { PORTFOLIO_SECTION_COUNT } from "@/lib/sections";

interface WelcomeScreenProps {
  onEnter: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onEnter }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      key="welcome-screen"
      initial={{ opacity: 1 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0, transition: { duration: 0.2 } }
          : {
              opacity: 0,
              y: -28,
              scale: 0.99,
              transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
            }
      }
      className="fixed inset-0 z-50 bg-canvas text-ink overflow-y-auto flex flex-col justify-between"
    >
      {/* Subtle Warm Architectural Dot Texture */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{
            backgroundPosition: ["0px 0px", "36px 36px"],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "linear",
          }}
          className="pointer-events-none fixed inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, var(--pattern-dot) 1px, transparent 0)",
            backgroundSize: "36px 36px",
          }}
        />
      )}

      {/* Subtle Structural Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-16 h-px bg-edge"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-14 h-px bg-edge"
      />

      {/* Top Meta Bar */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded border border-edge bg-surface text-brand flex items-center justify-center font-mono text-xs font-bold">
            {PERSONAL_INFO.monogram}
          </div>
          <span className="font-mono text-xs tracking-wider uppercase text-ink font-semibold">
            Mohit Sharma · Portfolio
          </span>
        </div>
        <div className="font-mono text-[11px] text-ink-muted flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-brand" />
          <span>{PERSONAL_INFO.location}</span>
        </div>
      </header>

      {/* Center Stage */}
      <main className="relative z-10 flex-1 flex items-center w-full max-w-6xl mx-auto px-5 sm:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* Left Narrative */}
          <div className="lg:col-span-8 space-y-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand/25 bg-surface font-mono text-[11px] uppercase tracking-wider text-brand"
            >
              <span className="w-2 h-2 rounded-full bg-clay" />
              <span>
                Full-Stack Engineering Portfolio · 01 —{" "}
                {String(PORTFOLIO_SECTION_COUNT).padStart(2, "0")}
              </span>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="space-y-3"
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-ink leading-[1.05]">
                MOHIT SHARMA
              </h1>
              <p className="font-mono text-sm sm:text-base text-brand font-semibold tracking-wide">
                {PERSONAL_INFO.role}
              </p>
            </motion.div>

            <motion.blockquote
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="border-l-2 border-clay pl-4 sm:pl-5 text-base sm:text-xl text-ink font-medium leading-relaxed max-w-2xl"
            >
              &ldquo;{PERSONAL_INFO.tagline}&rdquo;
            </motion.blockquote>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl"
            >
              {PERSONAL_INFO.introSummary}
            </motion.p>

            {/* Primary Action + Quick Links */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <button
                type="button"
                onClick={onEnter}
                className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-md bg-brand hover:bg-brand-hover text-surface font-mono text-xs sm:text-sm font-bold uppercase tracking-widest transition-colors focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 focus:ring-offset-canvas shadow-xs"
              >
                <span>EXPLORE PORTFOLIO</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-md border border-edge bg-surface hover:border-brand hover:text-brand text-xs font-mono text-ink transition-colors"
                >
                  <Github className="w-4 h-4 text-brand" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-md border border-edge bg-surface hover:border-brand hover:text-brand text-xs font-mono text-ink transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-brand" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  aria-label="Send email to Mohit Sharma"
                  className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-md border border-edge bg-surface hover:border-clay hover:text-clay text-xs font-mono text-ink transition-colors"
                >
                  <Mail className="w-4 h-4 text-clay" />
                  <span>Email</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Editorial Photo Frame */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="lg:col-span-4 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[260px] sm:max-w-[300px] border border-edge bg-surface p-3 rounded-lg shadow-xs">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded border border-edge bg-canvas-alt">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PERSONAL_INFO.portraitImage}
                  alt={`${PERSONAL_INFO.name} portrait`}
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 px-2.5 py-1.5 rounded bg-canvas/95 border border-edge flex items-center justify-between font-mono text-[10px] text-ink">
                  <span className="font-semibold">{PERSONAL_INFO.name}</span>
                  <span className="text-brand font-semibold">FULL STACK</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Bottom Keyboard / Swipe Hint */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between font-mono text-[11px] text-ink-muted">
        <span>Press Enter or click above to continue</span>
        <span className="hidden sm:inline">
          Navigate with ← → keys, swipe gestures, or the sections menu
        </span>
      </footer>
    </motion.div>
  );
};
