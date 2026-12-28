'use client';

import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#25392C] bg-[#1A281F] py-12 text-[#F0EDE5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Brand Monogram & Name */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded border border-[#2C4737] bg-[#22382B] text-[#D5C6A5] flex items-center justify-center font-mono text-xs font-bold">
              {PERSONAL_INFO.monogram}
            </div>
            <div>
              <p className="font-sans font-bold text-sm text-[#F0EDE5]">
                {PERSONAL_INFO.name}
              </p>
              <p className="font-mono text-[11px] text-[#D2CCBE]/75">
                {PERSONAL_INFO.title}
              </p>
            </div>
          </div>

          {/* Quick Nav Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#D2CCBE]/80">
            <a href="#work" className="hover:text-[#D5C6A5] transition-colors">
              Work
            </a>
            <a href="#about" className="hover:text-[#D5C6A5] transition-colors">
              About
            </a>
            <a href="#experience" className="hover:text-[#D5C6A5] transition-colors">
              Experience
            </a>
            <a href="#notes" className="hover:text-[#D5C6A5] transition-colors">
              Notes
            </a>
            <a href="#contact" className="hover:text-[#D5C6A5] transition-colors">
              Contact
            </a>
          </nav>

          {/* Socials & Back to Top */}
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded border border-[#2C4737] bg-[#22382B] hover:border-[#D5C6A5] hover:text-[#D5C6A5] text-[#D2CCBE] transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-3.5 h-3.5" />
            </a>

            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded border border-[#2C4737] bg-[#22382B] hover:border-[#D5C6A5] hover:text-[#D5C6A5] text-[#D2CCBE] transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded border border-[#2C4737] bg-[#22382B] hover:border-[#D5C6A5] hover:text-[#D5C6A5] text-[#D2CCBE] transition-colors"
              aria-label="Email Mohit Sharma"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[36px] rounded border border-[#2C4737] bg-[#22382B] hover:border-[#D5C6A5] hover:text-[#D5C6A5] text-xs font-mono text-[#D2CCBE] transition-colors sm:ml-2"
              aria-label="Scroll back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Bottom Editorial Legal / Copyright */}
        <div className="pt-6 border-t border-[#25392C] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#D2CCBE]/65">
          <p>
            © {currentYear} Mohit Sharma. All rights reserved.
          </p>
          <p>
            Built with Next.js &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
};
