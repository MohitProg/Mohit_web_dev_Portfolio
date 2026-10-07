'use client';

import React from 'react';
import Image from 'next/image';
import { ProjectCaseFile } from '@/types';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Zap,
  Tag,
  ArrowUpRight,
} from 'lucide-react';

interface CaseFileModalProps {
  project: ProjectCaseFile | null;
  onClose: () => void;
}

export const CaseFileModal: React.FC<CaseFileModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#fbf9f4] border-2 border-slate-400 rounded-xl shadow-2xl overflow-y-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal File Header */}
        <div className="sticky top-0 z-20 bg-[#fbf9f4] px-6 py-4 border-b-2 border-slate-300 flex items-center justify-between">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-mono text-xs font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded border border-blue-200">
              {project.fileRefNumber}
            </span>
            <span className="font-mono text-xs font-bold text-slate-700 uppercase">
              // CASE FILE INSPECTION
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
              {project.status}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-200/80 hover:bg-slate-300 text-slate-700 hover:text-slate-950 transition-colors cursor-pointer"
            aria-label="Close Case File"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Title & Tagline */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {project.title}
            </h2>
            <p className="text-sm font-mono text-slate-600 font-semibold mt-1">
              {project.tagline}
            </p>
          </div>

          {/* Screenshot Preview */}
          <div className="relative rounded-lg overflow-hidden border border-slate-300 bg-white aspect-[16/9] max-h-[360px]">
            <Image
              src={project.imagePath}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 800px"
              className="object-cover object-top"
            />
          </div>

          {/* Structured Dossier Breakdown Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* 1. Problem Statement */}
            <div className="p-4 rounded-lg bg-white border border-[#e2ddd3] shadow-xs">
              <span className="font-mono text-[11px] font-bold text-red-700 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                01. THE ENGINEERING CHALLENGE & PROBLEM:
              </span>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {project.problem}
              </p>
            </div>

            {/* 2. Solution & Implementation */}
            <div className="p-4 rounded-lg bg-white border border-[#e2ddd3] shadow-xs">
              <span className="font-mono text-[11px] font-bold text-blue-700 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                02. SOLUTION & IMPLEMENTATION:
              </span>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {project.solution}
              </p>
            </div>

            {/* 3. System Architecture */}
            <div className="p-4 rounded-lg bg-white border border-[#e2ddd3] shadow-xs">
              <span className="font-mono text-[11px] font-bold text-purple-700 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                03. SYSTEM ARCHITECTURE:
              </span>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {project.architecture}
              </p>
            </div>

            {/* 4. My Specific Contribution & Result */}
            <div className="p-4 rounded-lg bg-white border border-[#e2ddd3] shadow-xs">
              <span className="font-mono text-[11px] font-bold text-emerald-700 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                04. MY CONTRIBUTION & RESULT:
              </span>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {project.contribution}
              </p>
              <div className="mt-2 pt-2 border-t border-slate-100 font-mono text-xs font-bold text-emerald-800">
                RESULT: {project.result}
              </div>
            </div>

          </div>

          {/* Architecture Highlights */}
          <div className="p-4 rounded-lg bg-slate-100/80 border border-slate-200">
            <span className="font-mono text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-2">
              KEY ARCHITECTURAL HIGHLIGHTS:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
              {project.architectureHighlights.map((item, i) => (
                <div key={i} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded border border-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Badges */}
          <div>
            <span className="font-mono text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
              TECHNOLOGIES UTILIZED:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded font-mono text-xs font-semibold bg-white text-slate-800 border border-slate-300 shadow-2xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t-2 border-slate-300 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-mono text-xs font-bold transition-all shadow-sm"
                >
                  <span>LAUNCH LIVE SAAS</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-semibold transition-all shadow-sm"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>VIEW REPOSITORY</span>
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 font-mono text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
            >
              CLOSE FILE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
