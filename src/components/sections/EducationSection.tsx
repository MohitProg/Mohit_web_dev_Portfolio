'use client';

import React from 'react';
import {
  GraduationCap,
  Award,
  Calendar,
  MapPin,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { EDUCATION_RECORDS } from '@/data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-border">
      {/* Section Header */}
      <div className="space-y-2 mb-10 text-left">
        <Badge variant="outline" className="text-xs font-mono font-medium text-blue-600 dark:text-blue-400">
          Education
        </Badge>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Education &amp; Credentials
        </h2>
        <p className="text-sm text-muted-foreground max-w-2xl">
          Academic foundation in computer science and specialized full-stack engineering certification.
        </p>
      </div>

      {/* Grid of Education Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {EDUCATION_RECORDS.map((item, idx) => (
          <Card
            key={idx}
            className="p-6 sm:p-7 flex flex-col justify-between space-y-5 hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
          >
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                    {idx === 0 ? (
                      <GraduationCap className="w-5 h-5" />
                    ) : (
                      <Award className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground m-0">
                      {item.degree}
                    </h3>
                    <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 m-0 mt-0.5">
                      {item.institution}
                    </p>
                  </div>
                </div>

                <Badge variant="outline" className="text-[11px] font-mono shrink-0">
                  {item.status}
                </Badge>
              </div>

              {/* Metadata */}
              <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.period}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {item.location}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed m-0">
                {item.description}
              </p>
            </div>

            {/* Core Coursework / Highlights */}
            <div className="pt-3 border-t border-border space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold block">
                Focus Areas &amp; Coursework:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {item.highlights.map((highlight, hIdx) => (
                  <span
                    key={hIdx}
                    className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-muted text-muted-foreground border border-border/60"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};
