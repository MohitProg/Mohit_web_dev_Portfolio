'use client';

import React from 'react';
import {
  Briefcase,
  Building2,
  Calendar,
  MapPin,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/Badge';
import { EMPLOYMENT_RECORDS } from '@/data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-border">
      {/* Section Header */}
      <div className="space-y-2 mb-10 text-left">
        <Badge variant="outline" className="text-xs font-mono font-medium text-blue-600 dark:text-blue-400">
          Experience
        </Badge>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Professional Experience
        </h2>
        <p className="text-sm text-muted-foreground max-w-2xl">
          Track record of shipping production features, real-time streaming engines, and enterprise web platforms.
        </p>
      </div>

      {/* Timeline Layout */}
      <div className="relative border-l border-border ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-8 sm:space-y-10">
        {EMPLOYMENT_RECORDS.map((record) => (
          <div key={record.id} className="relative group">
            {/* Timeline Node Dot */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-background border-2 border-blue-600 dark:border-blue-400 shadow-2xs" />

            <Card className="p-6 sm:p-7 space-y-5 hover:border-gray-300 dark:hover:border-gray-700 transition-colors">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-border">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-bold text-foreground m-0">
                      {record.role}
                    </h3>
                    {record.current ? (
                      <Badge variant="emerald" className="text-[11px] font-medium">
                        Current Role
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-[11px] font-mono text-muted-foreground">
                        {record.type}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap font-medium">
                    <span className="text-foreground flex items-center gap-1 font-semibold">
                      <Building2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      {record.company}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {record.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-muted/60 px-3 py-1 rounded-md self-start sm:self-auto shrink-0 border border-border/60">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{record.period}</span>
                </div>
              </div>

              {/* Responsibilities */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                  Key Technical Contributions:
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {record.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0 mt-2" />
                      <span className="text-foreground/90">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies Used */}
              <div className="pt-3 border-t border-border flex flex-wrap gap-1.5 items-center">
                <span className="text-[11px] font-mono text-muted-foreground mr-1">
                  Technologies:
                </span>
                {record.techUsed.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-muted text-muted-foreground border border-border/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
};
