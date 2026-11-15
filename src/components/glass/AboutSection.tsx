'use client';

import React from 'react';
import {
  User,
  Briefcase,
  TrendingUp,
  GraduationCap,
  FolderKanban,
  CheckCircle2,
  Code2,
  Terminal,
} from 'lucide-react';
import { PERSONAL_INFO, DOSSIER_STATS } from '@/data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      {/* Section Header */}
      <div className="space-y-2 mb-10 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
          <User className="w-3.5 h-3.5" />
          <span>// 01. PROFILE OVERVIEW</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          About Me &amp; Background
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl font-mono">
          Engineering scalable web applications with a focus on real-time systems, clean architecture, and performance.
        </p>
      </div>

      {/* Main Glass Card */}
      <div className="p-6 sm:p-10 rounded-3xl glass-card space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Bio Narrative */}
          <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            <p className="m-0">
              Hello! I&apos;m <strong className="text-slate-900 dark:text-white font-semibold">Mohit Sharma</strong>, a Full Stack Developer based in Delhi, India. I hold a Bachelor of Computer Applications (BCA) degree from Amity University and have approximately 1.5 years of professional engineering experience.
            </p>

            <p className="m-0">
              Currently, I work as an <strong className="text-slate-900 dark:text-white font-semibold">Assistant Software Developer at Optimize Innovation</strong>. In my production role, I architect and deploy real-time desktop-to-admin streaming pipelines using the <strong className="text-cyan-600 dark:text-cyan-400 font-semibold">Janus WebRTC Gateway</strong> and Socket.io, multi-monitor video capture pipelines, and core enterprise systems including Leave Management, IT Asset Management, and Face-Recognition attendance modules.
            </p>

            <p className="m-0">
              Previously, I completed a frontend engineering internship at <strong className="text-slate-900 dark:text-white font-semibold">iDESIGN.market</strong>, where I optimized React interfaces, implemented client-side state caching, and helped increase user session engagement by 25%.
            </p>

            <p className="m-0 text-xs sm:text-sm font-mono text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200/60 dark:border-white/10">
              <strong className="text-slate-800 dark:text-slate-200">Current Focus:</strong> Scalable distributed system design, Redis caching patterns, Next.js 15 App Router server actions, and Data Structures &amp; Algorithms.
            </p>
          </div>

          {/* Right Column: Key Focus Badges */}
          <div className="lg:col-span-4 p-5 rounded-2xl bg-slate-50/50 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/10 space-y-3">
            <h3 className="text-xs font-mono font-bold tracking-wider uppercase text-cyan-600 dark:text-cyan-400 m-0">
              Core Engineering Focus
            </h3>
            <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Low-latency streaming &amp; WebSockets (Janus, Socket.io)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Modern React / Next.js component architecture</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Robust Node.js RESTful APIs with Zod &amp; JWT auth</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>MongoDB &amp; PostgreSQL query optimization</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Enterprise Leave &amp; IT Management workflows</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Stats Row */}
        <div className="pt-6 border-t border-slate-200/60 dark:border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl glass-card text-center group hover:border-cyan-500/50 transition-colors">
            <Briefcase className="w-5 h-5 text-cyan-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
              1.5+
            </div>
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
              Years Experience
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
              Production Software
            </div>
          </div>

          <div className="p-4 rounded-2xl glass-card text-center group hover:border-cyan-500/50 transition-colors">
            <TrendingUp className="w-5 h-5 text-emerald-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
              +25%
            </div>
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
              Engagement Uplift
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
              Delivered at iDESIGN
            </div>
          </div>

          <div className="p-4 rounded-2xl glass-card text-center group hover:border-cyan-500/50 transition-colors">
            <FolderKanban className="w-5 h-5 text-indigo-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-2xl sm:text-3xl font-extrabold text-cyan-600 dark:text-cyan-400 font-mono">
              MERN
            </div>
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
              Primary Stack
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
              React, Next, Node, Mongo
            </div>
          </div>

          <div className="p-4 rounded-2xl glass-card text-center group hover:border-cyan-500/50 transition-colors">
            <GraduationCap className="w-5 h-5 text-purple-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
              BCA
            </div>
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
              Amity University
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
              Graduation 2026
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
