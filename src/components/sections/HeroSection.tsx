'use client';

import React from 'react';
import {
  ArrowRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { PERSONAL_INFO } from '@/data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  return (
    <section
      id="home"
      className="pt-12 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Introduction, Copy, CTAs, Socials */}
        <div className="lg:col-span-7 space-y-6 text-left">
          {/* Availability Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{PERSONAL_INFO.availability}</span>
          </div>

          {/* Name & Headline */}
          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-lg sm:text-xl font-medium text-blue-600 dark:text-blue-400">
              Full Stack Software Developer
            </p>
          </div>

          {/* User-Specified Authentic Introduction */}
          <div className="space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
            <p>
              Hi, I&apos;m <span className="text-foreground font-semibold">Mohit Sharma</span>.
            </p>
            <p>
              Full Stack Software Developer with approximately 1.5 years of professional experience building web applications using the MERN stack and TypeScript.
            </p>
            <p>
              Currently working as an <span className="text-foreground font-semibold">Assistant Software Developer at Optimize Innovation</span>, contributing to real-time applications, WebRTC-based systems, multi-screen recording solutions and enterprise management platforms.
            </p>
            <p>
              I enjoy solving practical problems and building scalable, maintainable software.
            </p>
          </div>

          {/* Primary & Secondary Call to Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a href="#projects">
              <Button size="lg" className="gap-2 text-xs font-medium">
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </a>

            <Button
              variant="outline"
              size="lg"
              onClick={onOpenResume}
              className="gap-2 text-xs font-medium"
            >
              <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Download Resume</span>
            </Button>
          </div>

          {/* Social Links & Location */}
          <div className="pt-2 border-t border-border flex flex-wrap items-center justify-between gap-4 max-w-xl">
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-muted-foreground">Find me on:</span>
              <TooltipProvider>
                <div className="flex items-center gap-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <a
                        href={PERSONAL_INFO.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-md border border-border bg-background hover:bg-muted text-foreground transition-colors"
                        aria-label="GitHub Profile"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </TooltipTrigger>
                    <TooltipContent>GitHub Profile</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <a
                        href={PERSONAL_INFO.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-md border border-border bg-background hover:bg-muted text-foreground transition-colors"
                        aria-label="LinkedIn Profile"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    </TooltipTrigger>
                    <TooltipContent>LinkedIn Profile</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="p-2 rounded-md border border-border bg-background hover:bg-muted text-foreground transition-colors"
                        aria-label="Send Email"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    </TooltipTrigger>
                    <TooltipContent>{PERSONAL_INFO.email}</TooltipContent>
                  </Tooltip>
                </div>
              </TooltipProvider>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="w-3.5 h-3.5" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Circular Profile Image */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <div className="relative w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] lg:w-[340px] lg:h-[340px] rounded-full p-2 bg-card border border-border shadow-lg shadow-black/5 dark:shadow-black/30 shrink-0 aspect-square">
            <div className="w-full h-full rounded-full overflow-hidden bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PERSONAL_INFO.portraitImage}
                alt={PERSONAL_INFO.name}
                className="w-full h-full object-cover object-top rounded-full"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
