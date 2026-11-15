'use client';

import React, { useState } from 'react';
import {
  ExternalLink,
  Github,
  CheckCircle2,
  FolderGit2,
  Layers,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PROJECT_CASE_FILES } from '@/data/portfolioData';

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-border">
      {/* Section Header */}
      <div className="space-y-2 mb-10 text-left">
        <Badge variant="outline" className="text-xs font-mono font-medium text-blue-600 dark:text-blue-400">
          Projects
        </Badge>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Featured Projects
        </h2>
        <p className="text-sm text-muted-foreground max-w-2xl">
          Production-deployed web applications, real-time distributed platforms, and full-stack software systems.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECT_CASE_FILES.map((project) => (
          <Card
            key={project.id}
            className="flex flex-col overflow-hidden hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
          >
            {/* Image Preview */}
            <div className="relative aspect-video w-full overflow-hidden bg-muted border-b border-border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.imagePath}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                loading="lazy"
              />
              <div className="absolute top-2.5 right-2.5">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-background/90 text-foreground border border-border backdrop-blur-xs">
                  {project.status}
                </span>
              </div>
            </div>

            {/* Card Body */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <h3 className="text-base font-bold text-foreground m-0">
                  {project.title}
                </h3>

                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 m-0">
                  {project.solution || project.problem}
                </p>
              </div>

              {/* Key Features */}
              <div className="space-y-1.5 pt-2 border-t border-border">
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold block">
                  Key Features:
                </span>
                <ul className="space-y-1 text-xs text-muted-foreground">
                  {project.architectureHighlights.slice(0, 3).map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 line-clamp-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0 mt-1.5" />
                      <span className="truncate text-foreground/85">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Badges */}
              <div className="pt-2 border-t border-border flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-muted text-muted-foreground border border-border/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-border flex items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1"
                  >
                    <Button size="sm" className="w-full gap-1.5 text-xs font-medium h-8">
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Button>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Button variant="outline" size="sm" className="gap-1.5 text-xs font-medium h-8">
                      <Github className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </Button>
                  </a>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};
