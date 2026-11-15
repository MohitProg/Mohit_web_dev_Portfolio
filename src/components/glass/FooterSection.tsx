'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowUp,
  FileText,
  Github,
  Linkedin,
  Mail,
  Heart,
  Code2,
} from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

export const FooterSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-20 border-t border-slate-200/60 dark:border-white/10 z-10 glass-panel rounded-t-3xl backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Title */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl gradient-electric flex items-center justify-center text-white shadow-md shadow-cyan-500/20">
              <Code2 className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white m-0">
                Mohit Sharma
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono m-0">
                Full Stack MERN Developer • Delhi, India
              </p>
            </div>
          </div>

          {/* Center Links */}
          <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <a href="#about" className="hover:text-cyan-500 transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-cyan-500 transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-cyan-500 transition-colors">
              Projects
            </a>
            <a href="#experience" className="hover:text-cyan-500 transition-colors">
              Experience
            </a>
            <Link href="/resume" className="hover:text-cyan-500 transition-colors">
              Resume
            </Link>
          </div>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl glass-card hover:text-cyan-500 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl glass-card hover:text-cyan-500 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2 rounded-xl glass-card hover:text-cyan-500 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-800 dark:text-white glass-card hover:border-cyan-500 transition-colors"
              title="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5 text-cyan-500" />
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="mt-8 pt-6 border-t border-slate-200/60 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono gap-2">
          <span>&copy; {new Date().getFullYear()} Mohit Sharma. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Built with Next.js, TypeScript &amp; Tailwind CSS
          </span>
        </div>
      </div>
    </footer>
  );
};
