"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { HangingIdentityCard } from "@/components/portfolio/HangingIdentityCard";

interface HomeSectionProps {
  onNavigate: (path: string) => void;
}

const QUICK_STATS = [
  { value: "1+", label: "Year in production engineering" },
  { value: "3", label: "Full-stack products shipped" },
  { value: "10+", label: "Technologies across the stack" },
];

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const HomeSection: React.FC<HomeSectionProps> = ({ onNavigate }) => {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const fadeUp = (delay = 0) => ({
    initial: prefersReducedMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: EASE_OUT },
  });

  return (
    <section
      aria-label="Home"
      className="relative min-h-full bg-canvas text-ink overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-4 pb-16 sm:pt-8 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Column: Summary & Key Actions */}
          <div className="lg:col-span-7 pt-6 lg:pt-12 space-y-7">
            <motion.div
              {...fadeUp(0)}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand/25 bg-surface font-mono text-[11px] uppercase tracking-wider text-brand">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-brand opacity-60 animate-ping" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-brand" />
                </span>
                <span>{PERSONAL_INFO.availabilityBadge}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                <MapPin className="w-3.5 h-3.5 text-clay" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
            </motion.div>

            <motion.div {...fadeUp(0.08)} className="space-y-4">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-brand font-semibold">
                01 · {PERSONAL_INFO.role}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink leading-[1.08]">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-base sm:text-lg text-ink font-medium leading-relaxed max-w-2xl border-l-2 border-clay pl-4">
                &ldquo;{PERSONAL_INFO.tagline}&rdquo;
              </p>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl">
                {PERSONAL_INFO.introSummary}
              </p>
            </motion.div>

            {/* Compact Resume Metrics */}
            <motion.div
              {...fadeUp(0.14)}
              className="grid grid-cols-3 gap-2.5 sm:gap-3 max-w-xl"
            >
              {QUICK_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-3 sm:p-3.5 rounded-lg border border-edge bg-surface/80 hover:border-brand/60 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="font-mono text-lg sm:text-xl font-bold text-brand leading-none">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-[10px] sm:text-[11px] text-ink-muted leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Primary Navigation CTAs */}
            <motion.div
              {...fadeUp(0.2)}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() => onNavigate("/projects")}
                className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-md bg-brand hover:bg-brand-hover text-surface font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-xs hover:shadow-md hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("/contact")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-edge bg-surface hover:border-brand hover:-translate-y-0.5 text-ink font-mono text-xs font-medium uppercase tracking-wider transition-all duration-200"
              >
                <span>Contact Me</span>
              </button>

              <a
                href={PERSONAL_INFO.resumePageRoute}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-edge bg-canvas-alt hover:border-brand hover:-translate-y-0.5 text-ink font-mono text-xs transition-all duration-200"
              >
                <FileText className="w-3.5 h-3.5 text-brand" />
                <span>Resume</span>
              </a>
            </motion.div>

            {/* Key Social & Email Strip */}
            <motion.div
              {...fadeUp(0.28)}
              className="pt-4 border-t border-edge space-y-3"
            >
              <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Direct Contact &amp; Profiles
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-edge bg-surface hover:border-brand hover:text-brand hover:-translate-y-0.5 text-xs font-mono text-ink transition-all duration-200"
                >
                  <Github className="w-3.5 h-3.5 text-brand" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-edge bg-surface hover:border-brand hover:text-brand hover:-translate-y-0.5 text-xs font-mono text-ink transition-all duration-200"
                >
                  <Linkedin className="w-3.5 h-3.5 text-brand" />
                  <span>LinkedIn</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-edge bg-surface hover:border-brand hover:-translate-y-0.5 text-xs font-mono text-ink transition-all duration-200"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-brand" />
                      <span className="text-brand font-semibold">Copied Email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-ink-muted" />
                      <span>{PERSONAL_INFO.email}</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  aria-label="Send Email"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-edge bg-surface hover:border-brand hover:text-brand hover:-translate-y-0.5 text-xs font-mono text-ink transition-all duration-200"
                >
                  <Mail className="w-3.5 h-3.5 text-brand" />
                  <span>Email</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Hanging Lanyard Identity Card */}
          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: -12, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT }}
            className="lg:col-span-5 flex justify-center lg:justify-end -mt-4 lg:-mt-8"
          >
            <HangingIdentityCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
