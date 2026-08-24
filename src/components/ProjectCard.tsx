'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '@/types';
import { SpotlightCard } from './ui/SpotlightCard';
import { Badge } from './ui/Badge';
import {
  ExternalLink,
  Github,
  CheckCircle2,
  Cpu,
  Layers,
  ArrowUpRight,
} from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onShowToast?: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onShowToast }) => {
  return (
    <SpotlightCard className="h-full flex flex-col justify-between p-6 sm:p-7 bg-surface/80 hover:bg-surface/95 border-surface-border transition-all duration-300 group">
      <div>
        {/* Card Header & Category */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <Badge
            variant={
              project.category === 'Real-Time / AI'
                ? 'cyan'
                : project.category === 'Full Stack'
                ? 'primary'
                : 'violet'
            }
            size="sm"
          >
            {project.category}
          </Badge>

          {project.metrics && (
            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
              {project.metrics}
            </span>
          )}
        </div>

        {/* Project Title */}
        <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
          {project.title}
        </h3>

        {/* Tagline */}
        <p className="text-xs font-mono text-primary-300/90 mt-1 mb-4">
          {project.tagline}
        </p>

        {/* Description Points */}
        <div className="space-y-2.5 mb-6">
          {project.description.map((point, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
              <span>{point}</span>
            </div>
          ))}
        </div>

        {/* Architecture Highlights */}
        {project.architectureHighlights.length > 0 && (
          <div className="mb-6 p-3 rounded-xl bg-surface-light/50 border border-white/5">
            <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              Architecture Highlights
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.architectureHighlights.map((arch, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface-border/60 text-slate-300"
                >
                  {arch}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer: Tech Stack & Links */}
      <div className="pt-4 border-t border-surface-border mt-auto">
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-surface-light text-slate-300 border border-white/5"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-md shadow-blue-500/20 transition-all active:scale-95"
            >
              <span>Live Application</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ) : (
            <div className="flex-1 text-center py-2 text-xs font-mono text-slate-500 bg-surface-light rounded-xl border border-white/5">
              Enterprise Internal
            </div>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl text-slate-300 hover:text-white bg-surface-light hover:bg-surface-border border border-surface-border transition-colors shrink-0"
              title="View Source Code"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
};
