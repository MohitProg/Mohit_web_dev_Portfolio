'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 border-t border-border-subtle relative bg-bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Index Marker */}
        <div className="flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-text-muted">01 //</span>
          <span className="font-mono text-xs uppercase tracking-widest text-accent-light">
            Background & Philosophy
          </span>
        </div>

        {/* Editorial Layout: Large Pull Quote + Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Big Philosophy Statement (6 cols) */}
          <div className="lg:col-span-6 flex flex-col">
            <h2 className="editorial-title text-3xl sm:text-4xl lg:text-5xl text-text-primary leading-[1.2]">
              "Reliable architecture behind the scenes. Intuitive, responsive precision on screen."
            </h2>

            <div className="mt-8 space-y-4 text-text-secondary text-base leading-relaxed">
              <p>
                Based in Delhi, India, I specialize in full-stack JavaScript/TypeScript ecosystems. My day-to-day work centers around designing reliable REST APIs, low-latency WebSockets pipelines, and component-driven frontends that handle real-time concurrency with ease.
              </p>
              <p>
                At <strong className="text-text-primary">Optimize Innovation</strong>, I helped engineer multi-monitor live video streaming and multi-screen session recording modules inside an enterprise Employee Management suite, solving complex data-flow and state synchronization challenges.
              </p>
            </div>
          </div>

          {/* Right Column: Key Metrics & Current Focus (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-10">
            {/* Typographic Stats Grid (Not Dashboard widgets, but editorial typography callouts) */}
            <div className="grid grid-cols-2 gap-8 border-b border-border-subtle pb-10">
              <div className="flex flex-col">
                <span className="font-mono text-4xl sm:text-5xl font-bold text-text-primary tracking-tight">
                  1+ <span className="text-accent text-2xl font-normal">Yr</span>
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-text-muted mt-2">
                  Production Experience
                </span>
                <p className="text-xs text-text-secondary mt-1">
                  Enterprise employee management & live streaming platforms.
                </p>
              </div>

              <div className="flex flex-col">
                <span className="font-mono text-4xl sm:text-5xl font-bold text-text-primary tracking-tight">
                  +25<span className="text-accent text-2xl font-normal">%</span>
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-text-muted mt-2">
                  Engagement Growth
                </span>
                <p className="text-xs text-text-secondary mt-1">
                  Delivered at iDESIGN.market via React & UI optimizations.
                </p>
              </div>

              <div className="flex flex-col">
                <span className="font-mono text-4xl sm:text-5xl font-bold text-text-primary tracking-tight">
                  3+
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-text-muted mt-2">
                  Full-Stack Systems
                </span>
                <p className="text-xs text-text-secondary mt-1">
                  AI SaaS, real-time social networks, and 2FA portals.
                </p>
              </div>

              <div className="flex flex-col">
                <span className="font-mono text-4xl sm:text-5xl font-bold text-accent-emerald tracking-tight">
                  100<span className="text-text-primary text-2xl font-normal">%</span>
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-text-muted mt-2">
                  Production Ready
                </span>
                <p className="text-xs text-text-secondary mt-1">
                  Strict TypeScript, Zod validations, and clean architecture.
                </p>
              </div>
            </div>

            {/* Current Focus Card */}
            <div className="p-6 rounded-2xl bg-bg-surface border border-border-medium flex flex-col gap-3">
              <span className="font-mono text-xs text-accent-light uppercase tracking-wider">
                Current Technical Focus:
              </span>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  'Next.js 14/15 App Router',
                  'Real-Time WebSockets',
                  'Multi-Screen Streaming',
                  'Node.js & Express Architecture',
                  'TypeScript & Zod Validation',
                  'Tailwind CSS & Framer Motion',
                ].map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-md text-xs font-mono bg-white/[0.04] border border-border-subtle text-text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
