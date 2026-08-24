'use client';

import React from 'react';
import { SKILL_CATEGORIES } from '@/data/portfolioData';
import {
  Layout,
  Server,
  Radio,
  Database,
  Cloud,
  Code2,
  CheckCircle2,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-4 h-4 text-accent-light" />,
  Server: <Server className="w-4 h-4 text-accent-light" />,
  Radio: <Radio className="w-4 h-4 text-accent-light" />,
  Database: <Database className="w-4 h-4 text-accent-light" />,
  Cloud: <Cloud className="w-4 h-4 text-accent-light" />,
  Code2: <Code2 className="w-4 h-4 text-accent-light" />,
};

export const SkillsMatrix: React.FC = () => {
  return (
    <section id="skills" className="py-24 border-t border-border-subtle relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-16">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs text-text-muted">04 //</span>
              <span className="font-mono text-xs uppercase tracking-widest text-accent-light">
                Capabilities & Stack
              </span>
            </div>
            <h2 className="editorial-title text-3xl sm:text-5xl text-text-primary">
              Technical Proficiencies
            </h2>
          </div>
          <span className="font-mono text-xs text-text-muted hidden sm:block">
            Production-Proven Tooling
          </span>
        </div>

        {/* Editorial Clean Categorized Grid (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.name}
              className="editorial-card p-6 sm:p-7 flex flex-col justify-between hover:border-border-medium transition-all group"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-2.5 pb-4 border-b border-border-subtle mb-4">
                  {ICON_MAP[category.iconName]}
                  <div>
                    <h3 className="text-base font-bold text-text-primary">
                      {category.name}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-text-muted mb-5 leading-relaxed">
                  {category.description}
                </p>

                {/* Skills List with Clean Typography */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                        skill.highlight
                          ? 'bg-white/[0.06] text-text-primary border border-border-medium font-medium'
                          : 'bg-bg-primary text-text-secondary border border-border-subtle'
                      }`}
                    >
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border-subtle flex items-center justify-between font-mono text-[11px] text-text-muted">
                <span>{category.skills.length} core items</span>
                <span className="text-accent-emerald flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Verified
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
