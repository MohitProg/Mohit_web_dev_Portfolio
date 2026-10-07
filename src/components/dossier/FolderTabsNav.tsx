'use client';

import React from 'react';
import {
  FileText,
  Briefcase,
  Layers,
  FolderKanban,
  Cpu,
  Compass,
  Send,
} from 'lucide-react';

export interface TabItem {
  id: string;
  label: string;
  shortLabel: string;
  code: string;
  icon: React.ReactNode;
}

export const DOSSIER_TABS: TabItem[] = [
  { id: 'profile', label: 'PROFILE', shortLabel: 'PROFILE', code: '01', icon: <FileText className="w-3.5 h-3.5" /> },
  { id: 'experience', label: 'EXPERIENCE', shortLabel: 'EXPERIENCE', code: '02', icon: <Briefcase className="w-3.5 h-3.5" /> },
  { id: 'skills', label: 'SKILLS', shortLabel: 'SKILLS', code: '03', icon: <Layers className="w-3.5 h-3.5" /> },
  { id: 'projects', label: 'PROJECTS', shortLabel: 'PROJECTS', code: '04', icon: <FolderKanban className="w-3.5 h-3.5" /> },
  { id: 'blueprint', label: 'BLUEPRINT', shortLabel: 'BLUEPRINT', code: '05', icon: <Cpu className="w-3.5 h-3.5" /> },
  { id: 'journey', label: 'JOURNEY', shortLabel: 'JOURNEY', code: '06', icon: <Compass className="w-3.5 h-3.5" /> },
  { id: 'contact', label: 'CONTACT', shortLabel: 'CONTACT', code: '07', icon: <Send className="w-3.5 h-3.5" /> },
];

interface FolderTabsNavProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
}

export const FolderTabsNav: React.FC<FolderTabsNavProps> = ({ activeTab, onSelectTab }) => {
  return (
    <div className="w-full overflow-x-auto pb-1 scrollbar-none">
      <div className="flex items-end gap-1.5 min-w-max px-2 sm:px-4">
        {DOSSIER_TABS.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`group relative flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-t-lg transition-all cursor-pointer select-none font-mono text-xs ${
                isActive
                  ? 'bg-[#fbf9f4] text-slate-900 font-bold border-t-2 border-blue-600 border-x border-[#e2ddd3] shadow-sm z-20 translate-y-[1px]'
                  : 'bg-[#1e2430] text-slate-400 hover:text-slate-200 hover:bg-[#252d3d] border-t border-x border-[#2b3547] z-10'
              }`}
            >
              {/* Tab Index Stamp */}
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                  isActive ? 'bg-blue-100 text-blue-700 font-bold' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {tab.code}
              </span>

              {/* Icon & Label */}
              <span className={`shrink-0 ${isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-300'}`}>
                {tab.icon}
              </span>

              <span className="tracking-wider uppercase">{tab.label}</span>

              {/* Active Tab Accent Line */}
              {isActive && (
                <div className="absolute -bottom-[2px] left-0 right-0 h-[3px] bg-[#fbf9f4]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
