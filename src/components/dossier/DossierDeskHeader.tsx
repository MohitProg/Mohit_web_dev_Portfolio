'use client';

import React from 'react';
import Link from 'next/link';
import { DOSSIER_META, PERSONAL_INFO } from '@/data/portfolioData';
import { FileText, Send, ShieldCheck, Download, Sparkles } from 'lucide-react';
import { FolderTabsNav } from './FolderTabsNav';

interface DossierDeskHeaderProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  onShowToast?: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;
}

export const DossierDeskHeader: React.FC<DossierDeskHeaderProps> = ({
  activeTab,
  onSelectTab,
  onShowToast,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#12151b]/95 backdrop-blur-md border-b border-[#262d3a] shadow-lg">
      {/* Top Desk Utility Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        {/* Left: Dossier Classification Meta */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
              {DOSSIER_META.statusStamp}
            </span>
          </div>

          <span className="hidden sm:inline text-slate-600 font-mono text-xs">|</span>

          <div className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
            <span className="text-blue-400 font-semibold">{DOSSIER_META.documentId}</span>
            <span>•</span>
            <span>REV: {DOSSIER_META.revision}</span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/resume"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#1e2430] hover:bg-[#283244] border border-[#2e394e] text-slate-200 text-xs font-mono font-medium transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-blue-400" />
            <span>PDF Resume</span>
          </Link>

          <button
            onClick={() => onSelectTab('contact')}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-semibold transition-all shadow-sm cursor-pointer"
          >
            <Send className="w-3 h-3" />
            <span>Dispatch Msg</span>
          </button>
        </div>
      </div>

      {/* Interactive Folder Tabs */}
      <div className="max-w-6xl mx-auto px-2 sm:px-6 lg:px-8 pt-1">
        <FolderTabsNav activeTab={activeTab} onSelectTab={onSelectTab} />
      </div>
    </header>
  );
};
