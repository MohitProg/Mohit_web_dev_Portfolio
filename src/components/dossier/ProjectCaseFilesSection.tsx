'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { PROJECT_CASE_FILES } from '@/data/portfolioData';
import { ProjectCaseFile } from '@/types';
import {
  ExternalLink,
  Github,
  CheckCircle2,
  FolderOpen,
  FolderKanban,
  FileSearch,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { CaseFileModal } from './CaseFileModal';

export const ProjectCaseFilesSection: React.FC = () => {
  const [selectedCaseFile, setSelectedCaseFile] = useState<ProjectCaseFile | null>(null);

  return (
    <div id="projects" className="space-y-6">
      {/* Section Sub-Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b-2 border-slate-900/10">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            DOCUMENT SECTION // 04
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            PROJECT CASE FILES & ARCHIVE
          </h2>
        </div>
        <div className="stamp-green">
          <FolderKanban className="w-3.5 h-3.5" />
          <span>PRODUCTION ARTIFACTS</span>
        </div>
      </div>

      {/* Case Files Stack */}
      <div className="space-y-6">
        {PROJECT_CASE_FILES.map((project, idx) => (
          <div
            key={project.id}
            className="p-5 sm:p-7 rounded-xl bg-white border border-[#e2ddd3] shadow-xs hover:border-blue-300 transition-all group relative"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              {/* Left Column: Visual Image Artifact (5 cols) */}
              <div className="lg:col-span-5">
                <div className="relative rounded-lg overflow-hidden border border-slate-300 bg-slate-100 aspect-[16/10] shadow-2xs group-hover:border-blue-400 transition-colors">
                  <Image
                    src={project.imagePath}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 500px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  {/* Status Overlay Stamp */}
                  <div className="absolute top-2.5 left-2.5">
                    <span className="px-2 py-0.5 rounded font-mono text-[9px] font-bold bg-slate-900/90 text-white backdrop-blur-xs border border-white/20">
                      {project.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Case File Details & Actions (7 cols) */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  {/* Case Ref & Category */}
                  <div className="flex items-center gap-2 font-mono text-xs text-blue-700 font-bold mb-1.5 flex-wrap">
                    <span>{project.fileRefNumber}</span>
                    <span>•</span>
                    <span className="text-slate-500 uppercase">{project.category}</span>
                    {project.metrics && (
                      <span className="ml-auto text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {project.metrics}
                      </span>
                    )}
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-xs font-mono text-slate-500 font-medium mt-0.5 mb-3">
                    {project.tagline}
                  </p>

                  {/* Problem & Solution Brief */}
                  <div className="p-3 rounded-md bg-slate-50 border border-slate-200/80 mb-3 space-y-1">
                    <p className="text-xs text-slate-700 leading-relaxed">
                      <strong className="font-mono text-[10px] uppercase text-slate-900 block mb-0.5">
                        PROBLEM & SOLUTION SUMMARY:
                      </strong>
                      {project.problem}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-1 mb-4">
                    {project.architectureHighlights.slice(0, 2).map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded font-mono text-[10px] font-medium bg-slate-100 text-slate-800 border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Case File Actions */}
                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => setSelectedCaseFile(project)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
                  >
                    <FileSearch className="w-3.5 h-3.5" />
                    <span>INSPECT CASE FILE</span>
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-mono text-xs font-semibold border border-slate-300 transition-colors"
                    >
                      <span>LIVE DEMO</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 font-mono text-xs font-semibold border border-slate-300 transition-colors"
                    >
                      <Github className="w-3 h-3" />
                      <span>SOURCE CODE</span>
                    </a>
                  )}
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Case File Inspection Modal */}
      <CaseFileModal
        project={selectedCaseFile}
        onClose={() => setSelectedCaseFile(null)}
      />
    </div>
  );
};
