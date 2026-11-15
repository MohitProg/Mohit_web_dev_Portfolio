'use client';

import React from 'react';
import {
  Layout,
  Server,
  Database,
  Radio,
  Wrench,
  Code2,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/Badge';
import { TECH_SKILLS_CATEGORIES } from '@/data/portfolioData';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-border">
      {/* Section Header */}
      <div className="space-y-2 mb-10 text-left">
        <Badge variant="outline" className="text-xs font-mono font-medium text-blue-600 dark:text-blue-400">
          Skills
        </Badge>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Technical Skills &amp; Stack
        </h2>
        <p className="text-sm text-muted-foreground max-w-2xl">
          Core technologies and developer tools used across production web applications and real-time systems.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TECH_SKILLS_CATEGORIES.map((categoryGroup) => {
          let CategoryIcon = Code2;
          if (categoryGroup.iconName === 'Layout') CategoryIcon = Layout;
          if (categoryGroup.iconName === 'Server') CategoryIcon = Server;
          if (categoryGroup.iconName === 'Database') CategoryIcon = Database;
          if (categoryGroup.iconName === 'Radio') CategoryIcon = Radio;
          if (categoryGroup.iconName === 'Wrench') CategoryIcon = Wrench;

          return (
            <Card
              key={categoryGroup.category}
              className="p-5 flex flex-col justify-between space-y-4 hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                    <CategoryIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground m-0">
                      {categoryGroup.category}
                    </h3>
                    <span className="text-[11px] text-muted-foreground font-mono">
                      {categoryGroup.skills.length} Technologies
                    </span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-normal m-0">
                  {categoryGroup.description}
                </p>
              </div>

              {/* Technologies Badges */}
              <div className="pt-2 border-t border-border flex flex-wrap gap-2">
                {categoryGroup.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-secondary text-secondary-foreground border border-border/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
};
