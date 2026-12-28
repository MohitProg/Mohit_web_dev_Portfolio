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
  Youtube,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { HangingIdentityCard } from "@/components/portfolio/HangingIdentityCard";

interface HomeSectionProps {
  onNavigate: (path: string) => void;
}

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

  return (
    <section
      aria-label="Home"
      className="relative min-h-full bg-canvas text-ink"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-4 pb-16 sm:pt-8 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Column: Summary & Key Actions */}
          <div className="lg:col-span-7 pt-6 lg:pt-12 space-y-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand/25 bg-surface font-mono text-[11px] uppercase tracking-wider text-brand">
                <span className="w-2 h-2 rounded-full bg-brand" />
                <span>{PERSONAL_INFO.availabilityBadge}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                <MapPin className="w-3.5 h-3.5 text-clay" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="space-y-4"
            >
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

            {/* Primary Navigation CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() => onNavigate("/projects")}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-md bg-brand hover:bg-brand-hover text-surface font-mono text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs"
              >
                <span>View Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("/contact")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-edge bg-surface hover:border-brand text-ink font-mono text-xs font-medium uppercase tracking-wider transition-colors"
              >
                <span>Contact Me</span>
              </button>

              <a
                href={PERSONAL_INFO.resumePageRoute}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-edge bg-canvas-alt hover:border-brand text-ink font-mono text-xs transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-brand" />
                <span>Resume</span>
              </a>
            </motion.div>

            {/* Key Social & Email Strip */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="pt-4 border-t border-edge space-y-3"
            >
              <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Key Links &amp; Direct Contact
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-edge bg-surface hover:border-brand hover:text-brand text-xs font-mono text-ink transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-brand" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-edge bg-surface hover:border-brand hover:text-brand text-xs font-mono text-ink transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-brand" />
                  <span>LinkedIn</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate("/youtube")}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-edge bg-surface hover:border-clay hover:text-clay text-xs font-mono text-ink transition-colors"
                >
                  <Youtube className="w-3.5 h-3.5 text-clay" />
                  <span>{PERSONAL_INFO.youtubeChannelName}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-edge bg-surface hover:border-brand text-xs font-mono text-ink transition-colors"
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
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-edge bg-surface hover:border-brand text-xs font-mono text-ink transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-brand" />
                  <span>Email</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Hanging Lanyard Identity Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end -mt-4 lg:-mt-8">
            <HangingIdentityCard />
          </div>
        </div>
      </div>
    </section>
  );
};
