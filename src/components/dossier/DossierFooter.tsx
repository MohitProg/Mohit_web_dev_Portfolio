'use client';

import React from 'react';
import Link from 'next/link';
import { DOSSIER_META, PERSONAL_INFO } from '@/data/portfolioData';
import { ArrowUp, FileText, Mail, Github, Linkedin, Globe, ShieldCheck } from 'lucide-react';

interface DossierFooterProps {
  onSelectTab: (tabId: string) => void;
}

export const DossierFooter: React.FC<DossierFooterProps> = ({ onSelectTab }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="pt-10 pb-16 border-t-2 border-slate-900/10 text-slate-700 font-mono text-xs">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-200">
        
        {/* Left: Barcode & Document Seal */}
        <div className="flex items-center gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900">{DOSSIER_META.documentId}</span>
              <span className="text-slate-400">•</span>
              <span className="text-emerald-700 font-bold">{DOSSIER_META.securityStamp}</span>
            </div>
            <p className="text-[11px] text-slate-500 font-sans">
              Mohit Sharma • Full Stack (MERN) Developer • Delhi, India
            </p>
          </div>
        </div>

        {/* Center: Quick File Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
          <Link
            href="/resume"
            target="_blank"
            className="flex items-center gap-1 text-slate-700 hover:text-blue-700 font-bold transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>PDF RESUME</span>
          </Link>

          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-slate-700 hover:text-blue-700 transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LINKEDIN</span>
          </a>

          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-slate-700 hover:text-slate-950 transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GITHUB</span>
          </a>

          <a
            href={PERSONAL_INFO.blogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-slate-700 hover:text-blue-700 transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>BLOG</span>
          </a>
        </div>

        {/* Right: Return to Top button */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-200/80 hover:bg-slate-300 text-slate-800 font-bold transition-colors cursor-pointer"
        >
          <span>TOP OF DOSSIER</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Serial & Timestamp */}
      <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-slate-400">
        <span>AUTHENTIC CANDIDATE RECORD • NEXT.JS 15 • TAILWIND CSS • TYPESCRIPT</span>
        <span>STATUS: LIVE & AVAILABLE FOR HIRE • 2026</span>
      </div>
    </footer>
  );
};
