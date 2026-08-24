'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PROJECTS } from '@/data/portfolioData';
import {
  ArrowUpRight,
  Github,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

export const FeaturedProject: React.FC = () => {
  const project = PROJECTS[0]; // AI Resume Builder

  return (
    <section id="featured-project" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-text-muted">02 //</span>
              <span className="font-mono text-xs uppercase tracking-widest text-accent-light">
                Centerpiece Showcase
              </span>
            </div>
            <h2 className="editorial-title text-3xl sm:text-5xl text-text-primary">
              Featured Work
            </h2>
          </div>
          <span className="font-mono text-xs text-text-muted hidden sm:block">
            SaaS • Real-Time AI Platform
          </span>
        </div>

        {/* Centerpiece Showcase Container */}
        <div className="editorial-card p-6 sm:p-10 lg:p-12 relative overflow-hidden group">
          {/* Subtle accent light */}
          <div className="pointer-events-none absolute -top-40 -right-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Large UI Application Preview (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative rounded-xl overflow-hidden border border-border-medium shadow-elevated bg-bg-primary group/img">
                {/* Browser Top Chrome */}
                <div className="px-4 py-3 bg-bg-surface-elevated border-b border-border-subtle flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  </div>
                  <span className="font-mono text-[11px] text-text-muted">
                    ai-resume-builder-omega-ochre.vercel.app
                  </span>
                  <div className="w-8" />
                </div>

                {/* Main Screenshot Visual */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={project.imagePath}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover/img:scale-[1.03]"
                  />
                </div>
              </div>
            </div>

            {/* Right: Project Narrative, Problem Solved & Actions (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex items-center gap-2 font-mono text-xs text-accent-light mb-2">
                <span>PROJECT {project.number}</span>
                <span>•</span>
                <span>AI OPTIMIZATION</span>
              </div>

              <h3 className="editorial-title text-2xl sm:text-3xl text-text-primary">
                {project.title}
              </h3>

              <p className="text-sm font-mono text-text-muted mt-1 mb-5">
                {project.tagline}
              </p>

              {/* The Problem Solved */}
              <div className="mb-6 p-4 rounded-xl bg-white/[0.03] border border-border-subtle">
                <span className="font-mono text-[11px] text-accent-light uppercase tracking-wider block mb-1">
                  The Problem Solved:
                </span>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {project.problemSolved}
                </p>
              </div>

              {/* Key Highlights */}
              <div className="space-y-2.5 mb-6">
                {project.description.map((desc, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-text-secondary leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent-light shrink-0 mt-0.5" />
                    <span>{desc}</span>
                  </div>
                ))}
              </div>

              {/* Architecture Tags */}
              <div className="flex flex-wrap gap-1.5 mb-8">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-bg-surface-elevated border border-border-subtle text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-accent hover:bg-accent-hover shadow-accent transition-all active:scale-95"
                  >
                    <span>Launch Live SaaS</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium text-text-primary bg-bg-surface-elevated hover:bg-white/10 border border-border-medium transition-all"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Source Repository</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
