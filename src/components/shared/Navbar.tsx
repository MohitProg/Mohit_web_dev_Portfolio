'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

const NAV_LINKS = [
  { name: 'Work', href: '#work' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Notes', href: '#notes' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('work');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sectionIds = ['work', 'about', 'experience', 'notes', 'contact'];
      const scrollPosition = window.scrollY + 180;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const topOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled
          ? 'bg-[#EAE7DE]/95 backdrop-blur-md border-b border-[#D2CCBE] shadow-[0_2px_8px_-2px_rgba(37,42,37,0.04)]'
          : 'bg-[#EAE7DE]/85 backdrop-blur-xs border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Monogram + Name */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-8 h-8 rounded border border-[#D2CCBE] bg-[#F0EDE5] group-hover:border-[#355C45] group-hover:bg-[#355C45] group-hover:text-[#F0EDE5] text-[#252A25] flex items-center justify-center font-mono text-xs font-semibold tracking-wider transition-colors duration-200">
            {PERSONAL_INFO.monogram}
          </div>
          <div className="flex flex-col">
            <span className="font-sans text-sm font-semibold tracking-tight text-[#252A25] group-hover:text-[#355C45] transition-colors duration-200">
              {PERSONAL_INFO.name}
            </span>
            <span className="font-mono text-[10px] text-[#62665E] -mt-0.5 tracking-normal">
              {PERSONAL_INFO.role}
            </span>
          </div>
        </a>

        {/* Right: Single-Row Desktop Navigation */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-1 bg-[#F0EDE5] p-1 rounded-md border border-[#D2CCBE]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#355C45] text-[#F0EDE5] font-semibold shadow-xs'
                    : 'text-[#62665E] hover:text-[#252A25] hover:bg-[#EAE7DE]'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          className="md:hidden min-w-[42px] min-h-[42px] flex items-center justify-center rounded-md border border-[#D2CCBE] bg-[#F0EDE5] text-[#252A25] hover:text-[#355C45] hover:border-[#355C45] transition-colors"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#D2CCBE] bg-[#EAE7DE] px-4 py-3 space-y-1.5 animate-in slide-in-from-top-2 duration-150">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block px-3.5 py-2.5 text-xs font-mono uppercase tracking-wider rounded border transition-colors ${
                  isActive
                    ? 'bg-[#355C45] text-[#F0EDE5] border-[#355C45] font-semibold'
                    : 'bg-[#F0EDE5] text-[#62665E] border-[#D2CCBE] hover:text-[#252A25] active:bg-[#E2DED2]'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};
