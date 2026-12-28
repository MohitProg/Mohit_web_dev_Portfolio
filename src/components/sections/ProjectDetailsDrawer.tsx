"use client";

import React, { useEffect } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { motion, useReducedMotion } from "framer-motion";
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
  Sparkles,
} from "lucide-react";
import { ProjectCaseFile } from "@/data/portfolioData";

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
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!project) return null;

  return (
    <DialogPrimitive.Root
      open={isOpen}
      onOpenChange={(open) => !open && onClose()}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-xs transition-opacity duration-200" />

        <DialogPrimitive.Content
          data-no-swipe="true"
          className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-canvas text-ink border-l border-edge shadow-2xl flex flex-col focus:outline-none"
          aria-describedby="project-drawer-desc"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col h-full min-h-0"
          >
            {/* Header Bar */}
            <div className="p-4 sm:p-6 border-b border-edge bg-canvas-alt flex items-start justify-between gap-3 shrink-0">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-xs font-bold text-brand px-2 py-0.5 rounded border border-edge bg-surface">
                    PROJECT {project.projectNumber}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    · {project.category}
                  </span>
                </div>
                <DialogPrimitive.Title className="text-lg sm:text-2xl font-bold text-ink tracking-tight break-words">
                  {project.title}
                </DialogPrimitive.Title>
                <p
                  id="project-drawer-desc"
                  className="text-xs sm:text-sm text-ink-muted break-words"
                >
                  {project.tagline}
                </p>
              </div>

              <DialogPrimitive.Close
                onClick={onClose}
                className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md border border-edge bg-surface hover:border-brand text-ink transition-colors shrink-0"
                aria-label="Close case study drawer"
              >
                <X className="w-4 h-4" />
              </DialogPrimitive.Close>
            </div>

            {/* Scrollable Body Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-7">
              {/* Action Links */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 pb-6 border-b border-edge">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-edge bg-surface hover:border-brand text-xs font-mono font-medium text-ink transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-brand" />
                  <span>GitHub Profile</span>
                  {project.githubRepoPlaceholder && (
                    <span className="text-[10px] text-ink-muted">
                      ({project.githubRepoPlaceholder})
                    </span>
                  )}
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-brand hover:bg-brand-hover text-surface text-xs font-mono font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Live Demo</span>
                  </a>
                )}
              </div>

              {/* Live Interface Screenshot */}
              {project.imagePath && (
                <div className="rounded-lg border border-edge bg-canvas overflow-hidden shadow-xs">
                  <div className="px-3.5 py-2 border-b border-edge bg-canvas-alt flex items-center justify-between text-[11px] font-mono text-ink-muted">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-clay/70" />
                      <span className="w-2 h-2 rounded-full bg-sandgold" />
                      <span className="w-2 h-2 rounded-full bg-brand" />
                      <span className="ml-1 text-[10px] truncate max-w-[200px] sm:max-w-[280px]">
                        {project.title} — Live Interface Preview
                      </span>
                    </div>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand font-semibold hover:underline flex items-center gap-1 text-[10px]"
                      >
                        <span>Live Site</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    )}
                  </div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-ink">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.imagePath}
                      alt={`${project.title} interface preview`}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              )}

              {/* 1. Problem */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-clay uppercase tracking-wider">
                  <ShieldAlert className="w-4 h-4" />
                  <span>01. The Problem</span>
                </div>
                <div className="p-4 rounded-md border border-edge bg-surface text-sm leading-relaxed text-ink">
                  {project.problem}
                </div>
              </div>

              {/* 2. Key Features */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-brand uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" />
                  <span>02. Key Features</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((feat, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-md border border-edge bg-surface text-xs text-ink flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Architecture */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-brand uppercase tracking-wider">
                  <Layers className="w-4 h-4" />
                  <span>03. Architecture &amp; Design</span>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {project.architectureSummary}
                </p>
                <div className="space-y-2 pt-1">
                  {project.architecturePoints.map((point, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-ink"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Engineering Decisions */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-brand uppercase tracking-wider">
                  <Cpu className="w-4 h-4" />
                  <span>04. Key Technical Decisions</span>
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {project.engineeringDecisions.map((decision, index) => (
                    <div
                      key={index}
                      className="p-3.5 rounded-md border border-edge bg-surface text-xs sm:text-sm text-ink leading-relaxed"
                    >
                      <span className="font-mono text-[11px] font-semibold text-brand block mb-1">
                        DECISION #{index + 1}
                      </span>
                      {decision}
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. Engineering Challenges */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-clay uppercase tracking-wider">
                  <FileCode className="w-4 h-4" />
                  <span>05. Challenges &amp; Solutions</span>
                </div>
                <div className="space-y-2">
                  {project.technicalChallenges.map((challenge, index) => (
                    <div
                      key={index}
                      className="p-3.5 rounded-md border border-edge bg-surface text-xs sm:text-sm text-ink-muted leading-relaxed"
                    >
                      <span className="font-mono text-[11px] font-bold text-clay block mb-1">
                        CHALLENGE #{index + 1}
                      </span>
                      {challenge}
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. Takeaways */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-brand uppercase tracking-wider">
                  <Lightbulb className="w-4 h-4" />
                  <span>06. Key Takeaways</span>
                </div>
                <div className="p-4 rounded-md border border-edge bg-surface text-xs sm:text-sm leading-relaxed text-ink space-y-2">
                  {project.lessonsLearned.map((lesson, idx) => (
                    <p key={idx}>• {lesson}</p>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="space-y-3 pt-2">
                <span className="font-mono text-xs font-bold text-ink-muted uppercase tracking-wider block">
                  Technologies Used:
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded border border-edge bg-surface font-mono text-xs text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-edge bg-canvas-alt flex items-center justify-between gap-2 shrink-0">
              <span className="font-mono text-xs text-ink-muted truncate">
                Mohit Sharma · Case Study
              </span>
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 min-h-[36px] rounded border border-edge bg-surface hover:border-brand text-xs font-mono font-medium text-ink transition-colors shrink-0"
              >
                Close Case Study
              </button>
            </div>
          </motion.div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};
