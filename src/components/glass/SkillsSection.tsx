'use client';

import React, { useState } from 'react';
import {
  Code2,
  Server,
  Database,
  Cloud,
  Cpu,
  Layers,
  Sparkles,
  Check,
} from 'lucide-react';
import { SKILL_INVENTORY } from '@/data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | 'all'>('all');

  const filteredCategories =
    selectedCategory === 'all'
      ? SKILL_INVENTORY
      : SKILL_INVENTORY.filter((cat) => cat.code === selectedCategory);

  return (
    <section id="skills" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
            <Code2 className="w-3.5 h-3.5" />
            <span>// 02. TECHNICAL PROFICIENCIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Technical Skills &amp; Stack
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl font-mono">
            Categorized technical stack based on real production systems and hands-on software development.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 self-center sm:self-auto p-1 rounded-xl bg-slate-100/60 dark:bg-white/[0.04] border border-slate-200/60 dark:border-white/[0.08]">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              selectedCategory === 'all'
                ? 'gradient-electric text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All Skills
          </button>
          {SKILL_INVENTORY.map((cat) => (
            <button
              key={cat.code}
              type="button"
              onClick={() => setSelectedCategory(cat.code)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                selectedCategory === cat.code
                  ? 'gradient-electric text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCategories.map((group) => {
          let IconComponent = Layers;
          if (group.iconName === 'Layout') IconComponent = Code2;
          if (group.iconName === 'Server') IconComponent = Server;
          if (group.iconName === 'Database') IconComponent = Database;
          if (group.iconName === 'Cloud') IconComponent = Cloud;
          if (group.iconName === 'Code2') IconComponent = Cpu;

          return (
            <div
              key={group.code}
              className="p-6 rounded-3xl glass-card relative overflow-hidden group space-y-4"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-200/60 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl gradient-electric flex items-center justify-center text-white shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform">
                    <IconComponent className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white m-0">
                      {group.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 m-0 font-mono">
                      {group.skills.length} core competencies
                    </p>
                  </div>
                </div>

                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-white/10">
                  {group.code}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed m-0">
                {group.description}
              </p>

              {/* Skills Chips */}
              <div className="flex flex-wrap gap-2 pt-2">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      skill.highlight
                        ? 'bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 shadow-2xs'
                        : 'bg-slate-100/70 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20'
                    }`}
                  >
                    {skill.highlight && (
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" />
                    )}
                    <span>{skill.name}</span>
                    <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                      • {skill.categoryTag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
