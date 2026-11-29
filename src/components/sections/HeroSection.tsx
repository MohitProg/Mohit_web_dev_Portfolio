'use client';

import React, { useState } from 'react';
import {
  ArrowDown,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

export const HeroSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleScrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('work');
    if (target) {
      const topOffset = 70;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative pt-12 pb-20 sm:pt-16 sm:pb-24 border-b border-[#D2CCBE] bg-[#EAE7DE]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Eyebrow & Status Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#D2CCBE]/70">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#355C45]">
              {PERSONAL_INFO.heroEyebrow}
            </span>
          </div>

          {/* Availability Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#355C45]/25 bg-[#F0EDE5] text-[#355C45] text-xs font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#355C45] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#355C45]" />
            </span>
            <span>{PERSONAL_INFO.availabilityBadge}</span>
          </div>
        </div>

        {/* Main Hero Grid: Asymmetrical Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column (7 cols): Editorial Typography & Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#252A25] leading-[1.1] font-sans">
                {PERSONAL_INFO.headline}
              </h1>

              <p className="text-base sm:text-lg text-[#62665E] leading-relaxed max-w-2xl font-sans">
                {PERSONAL_INFO.heroDescription}
              </p>
            </div>

            {/* CTAs and Interaction Controls */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#work"
                onClick={handleScrollToWork}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-md bg-[#355C45] text-[#F0EDE5] hover:bg-[#2A4B37] font-sans text-xs font-semibold tracking-wide uppercase transition-colors duration-150 shadow-xs"
              >
                <span>Explore Selected Work</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-[#D2CCBE] bg-[#F0EDE5] hover:bg-[#E2DED2] text-[#252A25] font-sans text-xs font-medium transition-colors duration-150"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#355C45]" />
                    <span className="font-mono text-xs text-[#355C45] font-medium">
                      Email Copied!
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#62665E]" />
                    <span className="font-mono text-xs">Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* External Links Strip */}
            <div className="pt-4 flex flex-wrap items-center gap-4 text-xs font-mono">
              <span className="text-[#62665E]">Connect:</span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#D2CCBE] bg-[#F0EDE5] text-[#252A25] hover:border-[#355C45] hover:text-[#355C45] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#D2CCBE] bg-[#F0EDE5] text-[#252A25] hover:border-[#355C45] hover:text-[#355C45] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </a>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#D2CCBE] bg-[#F0EDE5] text-[#252A25] hover:border-[#355C45] hover:text-[#355C45] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Direct Mail</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Editorial Architectural Portrait Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[340px] rounded-lg border border-[#D2CCBE] bg-[#F0EDE5] p-3 shadow-xs">
              {/* Photo Frame with Proper Headroom */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md border border-[#D2CCBE] bg-[#E2DED2]/50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/mohit_portrait.jpeg"
                  alt={`${PERSONAL_INFO.name} — Software Developer`}
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />

                {/* Subtle Monogram Watermark Badge */}
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#EAE7DE]/95 backdrop-blur-xs border border-[#D2CCBE] text-[10px] font-mono font-semibold text-[#355C45]">
                  {PERSONAL_INFO.monogram} · ENGINEER
                </div>
              </div>

              {/* Dignified Caption / Metadata below photo */}
              <div className="pt-3 px-1 flex items-center justify-between text-xs">
                <div>
                  <p className="font-sans font-semibold text-[#252A25] text-xs">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="font-mono text-[11px] text-[#62665E]">
                    Software Developer
                  </p>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-mono text-[#62665E]">
                  <MapPin className="w-3 h-3 text-[#355C45]" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Technical Metadata Grid */}
        <div className="mt-14 pt-8 border-t border-[#D2CCBE] grid grid-cols-2 md:grid-cols-4 gap-6">
          {PERSONAL_INFO.metadata.map((item) => (
            <div key={item.label} className="space-y-1">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[#62665E]">
                {item.label}
              </span>
              <span className="block font-sans text-sm font-semibold text-[#252A25]">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Current Focus Note Banner */}
        <div className="mt-6 p-4 rounded-md border border-[#D2CCBE] bg-[#F0EDE5] flex items-start gap-3">
          <Sparkles className="w-4 h-4 text-[#A65F43] shrink-0 mt-0.5" />
          <div className="text-xs space-y-0.5">
            <span className="font-mono font-semibold text-[#252A25] uppercase tracking-wide mr-2">
              Current Engineering Focus:
            </span>
            <span className="text-[#62665E] font-sans">
              {PERSONAL_INFO.currentFocus}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
