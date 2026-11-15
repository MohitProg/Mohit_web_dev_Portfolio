'use client';

import React from 'react';
import {
  User,
  Briefcase,
  Layers,
  GraduationCap,
  CheckCircle2,
  Cpu,
  Zap,
  ShieldCheck,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/Badge';
import { PERSONAL_INFO } from '@/data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-border">
      {/* Section Header */}
      <div className="space-y-2 mb-10 text-left">
        <Badge variant="outline" className="text-xs font-mono font-medium text-blue-600 dark:text-blue-400">
          About Me
        </Badge>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Background &amp; Engineering Philosophy
        </h2>
        <p className="text-sm text-muted-foreground max-w-2xl">
          Focused on building scalable web architectures, low-latency streaming modules, and maintainable enterprise software.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Narrative */}
        <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
          <p>
            Hello! My name is <strong className="text-foreground font-semibold">Mohit Sharma</strong>. I am a Full Stack Developer based in Delhi, India. I hold a Bachelor of Computer Applications (BCA) degree from Amity University and bring approximately 1.5 years of hands-on professional engineering experience building production systems.
          </p>

          <p>
            Currently, I work as an <strong className="text-foreground font-semibold">Assistant Software Developer at Optimize Innovation</strong>. In my production role, I architect and deploy real-time desktop-to-admin streaming pipelines using the <span className="text-foreground font-medium">Janus WebRTC Gateway</span> and <span className="text-foreground font-medium">Socket.io</span>, background multi-monitor video capture services, and enterprise platforms including Leave Management, IT Asset Management, and Face-Recognition biometric attendance.
          </p>

          <p>
            Prior to Optimize Innovation, I completed a frontend engineering internship at <strong className="text-foreground font-semibold">iDESIGN.market</strong>, where I optimized React component trees and state caching, improving user session engagement by 25%.
          </p>

          <p>
            My engineering philosophy centers on <strong className="text-foreground font-semibold">practical problem-solving and software reliability</strong>: designing clean database schemas, crafting secure RESTful APIs with schema validation, and building responsive, accessible client interfaces that solve real business needs.
          </p>

          <div className="pt-2 text-xs font-mono text-muted-foreground border-l-2 border-blue-600 dark:border-blue-400 pl-3">
            <span className="text-foreground font-semibold">Continuous Focus:</span> Deepening knowledge in Data Structures &amp; Algorithms, Scalable System Design, and Redis caching architectures.
          </div>
        </div>

        {/* Right Column: Key Engineering Competencies */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="p-5 space-y-4 bg-muted/30">
            <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold">
              Key Engineering Competencies
            </h3>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-foreground">Real-Time &amp; Media Streaming</h4>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-normal">
                    Low-latency live streaming with Janus WebRTC Gateway, WebSockets, and Socket.IO.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-foreground">End-to-End MERN &amp; Next.js</h4>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-normal">
                    TypeScript, React.js, Next.js, Node.js, Express.js, and MongoDB schemas.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-foreground">Enterprise Software Architecture</h4>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-normal">
                    Role-based access control, multi-approval workflows, and audit logging.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-foreground">Clean APIs &amp; Validation</h4>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-normal">
                    RESTful API contracts with Zod schema validation, JWT auth, and error boundaries.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-3.5 text-left">
              <span className="text-[10px] font-mono uppercase text-muted-foreground block">
                Experience
              </span>
              <span className="text-base font-bold text-foreground">
                ~1.5 Years
              </span>
              <span className="text-[11px] text-muted-foreground block">
                Production Web Systems
              </span>
            </Card>

            <Card className="p-3.5 text-left">
              <span className="text-[10px] font-mono uppercase text-muted-foreground block">
                Education
              </span>
              <span className="text-base font-bold text-foreground">
                BCA (2026)
              </span>
              <span className="text-[11px] text-muted-foreground block">
                Amity University
              </span>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
