'use client';

import React from 'react';
import { SKILL_INVENTORY } from '@/data/portfolioData';
import {
  Layout,
  Server,
  Radio,
  Database,
  Cloud,
  Code2,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
} from 'lucide-react';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-4 h-4 text-blue-700" />,
  Server: <Server className="w-4 h-4 text-emerald-700" />,
  Radio: <Radio className="w-4 h-4 text-purple-700" />,
  Database: <Database className="w-4 h-4 text-amber-700" />,
  Cloud: <Cloud className="w-4 h-4 text-sky-700" />,
  Code2: <Code2 className="w-4 h-4 text-indigo-700" />,
};

export const SkillsInventorySection: React.FC = () => {
  return (
    <div id="skills" className="space-y-6">
      {/* Section Sub-Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b-2 border-slate-900/10">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            DOCUMENT SECTION // 03
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            TECHNICAL SKILLS & TOOLING INVENTORY
          </h2>
        </div>
        <div className="stamp-blue">
          <Cpu className="w-3.5 h-3.5" />
          <span>PRODUCTION VALIDATED</span>
        </div>
      </div>

      {/* Categorized Visual Inventory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SKILL_INVENTORY.map((category) => (
          <div
            key={category.code}
            className="p-4 rounded-xl bg-white border border-[#e2ddd3] shadow-xs flex flex-col justify-between hover:border-blue-300 transition-colors"
          >
            <div>
              {/* Category Header */}
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 mb-2.5">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-md bg-slate-100 border border-slate-200">
                    {CATEGORY_ICONS[category.iconName]}
                  </div>
                  <div>
                    <span className="font-mono text-[9px] font-bold text-slate-400 block">
                      {category.code}
                    </span>
                    <h3 className="text-xs font-bold text-slate-900 leading-tight">
                      {category.name}
                    </h3>
                  </div>
                </div>

                <span className="font-mono text-[10px] font-semibold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                  {category.skills.length} items
                </span>
              </div>

              {/* Skills Tags Grid */}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono transition-all ${
                      skill.highlight
                        ? 'bg-blue-50 text-blue-900 border border-blue-200 font-bold shadow-2xs'
                        : 'bg-slate-50 text-slate-700 border border-slate-200 font-medium'
                    }`}
                  >
                    {skill.highlight && <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />}
                    <span>{skill.name}</span>
                    <span className="text-[9px] text-slate-400 font-normal">
                      [{skill.categoryTag}]
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Inventory Footer */}
            <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>STATUS: PRODUCTION-READY</span>
              <span className="text-emerald-700 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> VERIFIED
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
