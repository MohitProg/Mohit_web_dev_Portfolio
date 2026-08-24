'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PROJECTS } from '@/data/portfolioData';
import { ArrowUpRight, Github, CheckCircle2 } from 'lucide-react';

interface ProjectsSectionProps {
  onShowToast?: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = () => {
  // Show Project 02 and 03 (Project 01 is in Featured Centerpiece)
  const additionalProjects = PROJECTS.slice(1);

  return (
    <section className="py-20 border-t border-border-subtle relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-16">
          <div>
            <span className="font-mono text-xs text-text-muted">02.1 //</span>
            <h3 className="editorial-title text-2xl sm:text-4xl text-text-primary mt-2">
              Selected Systems & Applications
            </h3>
          </div>
          <span className="font-mono text-xs text-text-muted hidden sm:block">
            MERN • WebSockets • 2FA
          </span>
        </div>

        {/* Alternating Projects List */}
        <div className="space-y-24">
          {additionalProjects.map((project, idx) => {
            const isReversed = idx % 2 !== 0; // Alternates layout

            return (
              <div
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Image Showcase Column */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="editorial-card p-2 sm:p-3 overflow-hidden group">
                    <div className="relative rounded-lg overflow-hidden aspect-[16/10] bg-bg-primary">
                      <Image
                        src={project.imagePath}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 700px"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </div>

                {/* Narrative & Details Column */}
                <div
                  className={`lg:col-span-5 flex flex-col ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center gap-2 font-mono text-xs text-accent-light mb-2">
                    <span>PROJECT {project.number}</span>
                    <span>•</span>
                    <span className="uppercase">{project.category}</span>
                  </div>

                  <h4 className="editorial-title text-2xl sm:text-3xl text-text-primary">
                    {project.title}
                  </h4>

                  <p className="text-xs sm:text-sm font-mono text-text-muted mt-1 mb-5">
                    {project.tagline}
                  </p>

                  {/* Problem Statement */}
                  <div className="mb-5 p-4 rounded-xl bg-white/[0.02] border border-border-subtle">
                    <span className="font-mono text-[11px] text-accent-light uppercase tracking-wider block mb-1">
                      Problem Solved:
                    </span>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {project.problemSolved}
                    </p>
                  </div>

                  {/* Key Highlights */}
                  <div className="space-y-2 mb-6">
                    {project.description.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-text-secondary leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent-light shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-bg-surface border border-border-subtle text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-accent hover:bg-accent-hover transition-all active:scale-95"
                      >
                        <span>Live Preview</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-text-secondary hover:text-text-primary bg-bg-surface hover:bg-bg-surface-elevated border border-border-medium transition-all"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
