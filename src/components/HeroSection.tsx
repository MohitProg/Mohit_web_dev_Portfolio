'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { PERSONAL_INFO } from '@/data/portfolioData';
import {
  ArrowDownRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Globe,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface HeroSectionProps {
  onShowToast?: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onShowToast }) => {
  const handleResumeClick = () => {
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.3 },
      colors: ['#3b82f6', '#60a5fa', '#f8fafc', '#10b981'],
    });

    if (onShowToast) {
      onShowToast('Resume Preview', 'Opening Mohit Sharma’s verified resume.', 'success');
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    if (onShowToast) {
      onShowToast('Email Copied', `${PERSONAL_INFO.email} copied to clipboard!`, 'success');
    }
  };

  return (
    <section id="about" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      {/* Background Subtle Ambience */}
      <div className="pointer-events-none absolute top-10 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[140px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Hero Column: Typographic Presentation (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Status / Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-border-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" />
              <span className="font-mono text-xs text-text-secondary">
                {PERSONAL_INFO.availability}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="editorial-title text-4xl sm:text-6xl lg:text-7xl tracking-tight text-text-primary">
              Full-Stack Developer crafting scalable systems & real-time apps.
            </h1>

            {/* Subtext Manifesto */}
            <p className="mt-6 text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl">
              I’m <strong className="text-text-primary font-semibold">Mohit Sharma</strong>, an Assistant Software Developer at Optimize Innovation. I engineer high-performance web applications, multi-monitor live streaming engines, and enterprise software using <span className="text-text-primary">React, Next.js, Node.js, WebSockets, and MongoDB</span>.
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#featured-project"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-accent hover:bg-accent-hover shadow-accent transition-all active:scale-95 group"
              >
                <span>View Selected Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="/resume"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-text-primary bg-bg-surface hover:bg-bg-surface-elevated border border-border-medium hover:border-border-strong transition-all active:scale-95"
              >
                <FileText className="w-4 h-4 text-accent-light" />
                <span>Resume / CV</span>
              </a>
            </div>

            {/* Editorial Social Connections */}
            <div className="mt-12 pt-8 border-t border-border-subtle w-full flex flex-wrap items-center gap-6 text-xs text-text-secondary">
              <span className="font-mono text-[11px] text-text-muted uppercase tracking-wider">
                Direct Channels:
              </span>

              <button
                onClick={handleCopyEmail}
                className="hover:text-text-primary transition-colors flex items-center gap-1.5 cursor-pointer"
                title="Click to copy email"
              >
                <Mail className="w-3.5 h-3.5 text-accent-light" />
                <span>{PERSONAL_INFO.email}</span>
              </button>

              <a
                href={PERSONAL_INFO.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-text-primary transition-colors flex items-center gap-1"
              >
                <Globe className="w-3.5 h-3.5 text-accent-light" />
                <span>Blog (webtechversion2)</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-text-primary transition-colors flex items-center gap-1"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-text-primary transition-colors flex items-center gap-1"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Hero Column: Editorial Portrait Composition (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex justify-center"
          >
            {/* Editorial Outer Frame */}
            <div className="relative w-full max-w-md">
              {/* Asymmetric Offset Decorative Border */}
              <div className="absolute -inset-3 rounded-2xl border border-white/[0.08] pointer-events-none -rotate-1 transition-transform group-hover:rotate-0 duration-500" />
              <div className="absolute -inset-1 rounded-2xl border border-border-subtle pointer-events-none rotate-1" />

              {/* Main Image Container */}
              <div className="relative rounded-2xl overflow-hidden bg-bg-surface border border-border-medium shadow-elevated group">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={PERSONAL_INFO.portraitImage}
                    alt="Mohit Sharma - Full Stack Developer"
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    priority
                    className="object-cover object-center grayscale-[20%] contrast-[1.05] group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-700 ease-out"
                  />
                  {/* Subtle gradient overlay at bottom for text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent opacity-80" />
                </div>

                {/* Editorial Metadata Card / Label at Bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-5 bg-bg-surface/90 backdrop-blur-md border-t border-border-subtle flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-text-primary tracking-wider uppercase">
                      Mohit Sharma
                    </span>
                    <span className="font-mono text-[10px] text-accent-light px-2 py-0.5 rounded bg-accent-badge border border-accent/20">
                      BCA • Amity Univ
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-text-secondary">
                    <span>Assistant Software Developer</span>
                    <span className="font-mono text-[11px] text-text-muted">Optimize Innovation</span>
                  </div>
                </div>
              </div>

              {/* Minimal Decorative Floating Tag */}
              <div className="absolute -top-4 -left-4 px-3.5 py-1.5 rounded-lg bg-bg-surface border border-border-strong shadow-subtle flex items-center gap-2 hidden sm:flex">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="font-mono text-[11px] text-text-primary">1+ Year Production Exp</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
