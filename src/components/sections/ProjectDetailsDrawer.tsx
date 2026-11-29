'use client';

import React, { useEffect } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldAlert,
  Lightbulb,
  FileCode,
} from 'lucide-react';
import { ProjectCaseFile } from '@/data/portfolioData';

interface ProjectDetailsDrawerProps {
  project: ProjectCaseFile | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectDetailsDrawer: React.FC<ProjectDetailsDrawerProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!project) return null;

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogPrimitive.Portal>
        {/* Backdrop Overlay */}
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[#252A25]/60 backdrop-blur-xs transition-opacity duration-200" />

        {/* Modal / Drawer Content */}
        <DialogPrimitive.Content
          className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-[#EAE7DE] border-l border-[#D2CCBE] shadow-2xl flex flex-col focus:outline-none animate-in slide-in-from-right duration-250 ease-out"
          aria-describedby="project-drawer-desc"
        >
          {/* Header Bar */}
          <div className="p-6 border-b border-[#D2CCBE] bg-[#E2DED2] flex items-start justify-between gap-4 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-[#355C45] px-2 py-0.5 rounded border border-[#D2CCBE] bg-[#F0EDE5]">
                  PROJECT {project.projectNumber}
                </span>
                <span className="font-mono text-xs text-[#62665E]">
                  // {project.category}
                </span>
              </div>
              <DialogPrimitive.Title className="text-xl sm:text-2xl font-bold font-sans text-[#252A25] tracking-tight">
                {project.title}
              </DialogPrimitive.Title>
              <p
                id="project-drawer-desc"
                className="text-xs sm:text-sm text-[#62665E] font-sans"
              >
                {project.tagline}
              </p>
            </div>

            <DialogPrimitive.Close
              onClick={onClose}
              className="p-2 rounded-md border border-[#D2CCBE] bg-[#F0EDE5] hover:bg-[#D2CCBE]/60 text-[#252A25] transition-colors shrink-0"
              aria-label="Close case study drawer"
            >
              <X className="w-4 h-4" />
            </DialogPrimitive.Close>
          </div>

          {/* Scrollable Body Content */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 font-sans">
            {/* Quick Action Links */}
            <div className="flex flex-wrap items-center gap-3 pb-6 border-b border-[#D2CCBE]">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#355C45] text-[#F0EDE5] hover:bg-[#2A4B37] text-xs font-mono font-medium transition-colors shadow-xs"
              >
                <Github className="w-3.5 h-3.5" />
                <span>View Source Code</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#D2CCBE] bg-[#F0EDE5] text-[#252A25] hover:border-[#355C45] hover:text-[#355C45] text-xs font-mono font-medium transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#355C45]" />
                  <span>Open Live Application</span>
                </a>
              )}
            </div>

            {/* Live Interface Screenshot Preview */}
            {project.imagePath && (
              <div className="rounded-lg border border-[#D2CCBE] bg-[#EAE7DE] overflow-hidden shadow-xs">
                <div className="px-3.5 py-2 border-b border-[#D2CCBE] bg-[#E2DED2] flex items-center justify-between text-[11px] font-mono text-[#62665E]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#A65F43]/60" />
                    <span className="w-2 h-2 rounded-full bg-[#D5C6A5]" />
                    <span className="w-2 h-2 rounded-full bg-[#355C45]" />
                    <span className="ml-1 text-[10px] text-[#62665E] truncate max-w-[260px]">
                      {project.title} — Verified Production Interface
                    </span>
                  </div>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#355C45] font-semibold hover:underline flex items-center gap-1 text-[10px]"
                    >
                      <span>Open Live Site</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#181A18]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.imagePath}
                    alt={`${project.title} live interface preview`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            )}

            {/* 1. Problem Statement */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#A65F43] uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4" />
                <span>01. The Problem Space</span>
              </div>
              <div className="p-4 rounded-md border border-[#D2CCBE] bg-[#F0EDE5] text-sm leading-relaxed text-[#252A25]">
                {project.problem}
              </div>
            </div>

            {/* 2. System Architecture & High-Level Design */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#355C45] uppercase tracking-wider">
                <Layers className="w-4 h-4" />
                <span>02. System Architecture</span>
              </div>
              <p className="text-sm text-[#62665E] leading-relaxed">
                {project.architectureSummary}
              </p>
              <div className="space-y-2 pt-2">
                {project.architecturePoints.map((point, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#252A25]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#355C45] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Key Engineering Decisions & Tradeoffs */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#355C45] uppercase tracking-wider">
                <Cpu className="w-4 h-4" />
                <span>03. Key Engineering Decisions</span>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {project.engineeringDecisions.map((decision, index) => (
                  <div
                    key={index}
                    className="p-3.5 rounded-md border border-[#D2CCBE] bg-[#F0EDE5] text-xs sm:text-sm text-[#252A25] leading-relaxed"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[#355C45] block mb-1">
                      DECISION #{index + 1}
                    </span>
                    {decision}
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Technical Challenges & Edge Cases */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#A65F43] uppercase tracking-wider">
                <FileCode className="w-4 h-4" />
                <span>04. Challenges & Edge Cases Resolved</span>
              </div>
              <div className="space-y-2">
                {project.technicalChallenges.map((challenge, index) => (
                  <div
                    key={index}
                    className="p-3.5 rounded-md border border-[#D2CCBE] bg-[#F0EDE5] text-xs sm:text-sm text-[#62665E] leading-relaxed"
                  >
                    <span className="font-mono text-[11px] font-bold text-[#A65F43] block mb-1">
                      CHALLENGE & SOLUTION:
                    </span>
                    {challenge}
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Implementation Details */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#355C45] uppercase tracking-wider">
                <FileCode className="w-4 h-4" />
                <span>05. Concrete Implementation Mechanics</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#252A25]">
                {project.implementationDetails.map((detail, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 pl-1"
                  >
                    <span className="font-mono text-xs font-semibold text-[#355C45]">
                      ›
                    </span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 6. Lessons Learned */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#355C45] uppercase tracking-wider">
                <Lightbulb className="w-4 h-4" />
                <span>06. Key Takeaways & Engineering Growth</span>
              </div>
              <div className="p-4 rounded-md border border-[#D2CCBE] bg-[#F0EDE5] text-xs sm:text-sm leading-relaxed text-[#252A25] space-y-2">
                {project.lessonsLearned.map((lesson, idx) => (
                  <p key={idx}>• {lesson}</p>
                ))}
              </div>
            </div>

            {/* Tech Stack Monospace Pills */}
            <div className="space-y-3 pt-2">
              <span className="font-mono text-xs font-bold text-[#62665E] uppercase tracking-wider block">
                Technologies & Tools Employed:
              </span>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded border border-[#D2CCBE] bg-[#F0EDE5] font-mono text-xs text-[#252A25]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Bar */}
          <div className="p-4 border-t border-[#D2CCBE] bg-[#E2DED2] flex items-center justify-between shrink-0">
            <span className="font-mono text-xs text-[#62665E]">
              Mohit Sharma Portfolio · Case Study
            </span>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded border border-[#D2CCBE] bg-[#F0EDE5] hover:bg-[#D2CCBE]/60 text-xs font-mono font-medium text-[#252A25] transition-colors"
            >
              Close Drawer
            </button>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};
