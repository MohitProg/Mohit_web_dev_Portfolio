'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';

interface NavbarProps {
  onShowToast?: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;
}

const NAV_ITEMS = [
  { number: '01', label: 'About', href: '#about' },
  { number: '02', label: 'Work', href: '#featured-project' },
  { number: '03', label: 'Experience', href: '#experience' },
  { number: '04', label: 'Skills', href: '#skills' },
  { number: '05', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onShowToast }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);

      const sectionIds = ['about', 'featured-project', 'experience', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 250;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleResumeClick = () => {
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.15 },
      colors: ['#3b82f6', '#60a5fa', '#f8fafc'],
    });

    if (onShowToast) {
      onShowToast('Opening Resume', 'Mohit Sharma’s verified resume preview is loading.', 'info');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Typography */}
        <a href="#about" className="flex items-center gap-3 group focus:outline-none">
          <div className="w-8 h-8 rounded-md bg-white/5 border border-white/10 flex items-center justify-center font-mono text-xs font-semibold text-white group-hover:border-accent group-hover:text-accent-light transition-all">
            MS
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-text-primary group-hover:text-accent-light transition-colors">
              Mohit Sharma
            </span>
            <span className="text-[11px] font-mono text-text-muted tracking-wider">
              FULL-STACK ENGINEER
            </span>
          </div>
        </a>

        {/* Desktop Editorial Navigation */}
        <nav
          className={`hidden md:flex items-center gap-1 px-4 py-2 rounded-full border transition-all duration-300 ${
            isScrolled
              ? 'bg-bg-surface/90 backdrop-blur-xl border-border-medium shadow-elevated'
              : 'bg-bg-surface/50 backdrop-blur-md border-border-subtle'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.label}
                href={item.href}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? 'text-text-primary'
                    : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                }`}
              >
                <span className="font-mono text-[10px] text-text-muted opacity-80">{item.number}</span>
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-white/10 rounded-full border border-white/15 -z-10 shadow-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Status & Resume Action */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-border-subtle text-text-secondary text-xs">
            <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" />
            <span className="font-mono text-[11px]">Delhi, IN</span>
          </div>

          <a
            href="/resume"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleResumeClick}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium text-text-primary bg-white/5 hover:bg-white/10 border border-border-medium hover:border-border-strong rounded-full transition-all active:scale-95"
          >
            <FileText className="w-3.5 h-3.5 text-accent-light" />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            className="flex items-center gap-1 px-4 py-1.5 text-xs font-semibold text-white bg-accent hover:bg-accent-hover rounded-full shadow-accent transition-all active:scale-95"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2.5 rounded-xl bg-bg-surface border border-border-subtle text-text-secondary hover:text-text-primary"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-3 p-6 rounded-2xl bg-bg-surface/98 border border-border-medium shadow-elevated backdrop-blur-2xl flex flex-col gap-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
              <span className="text-xs font-mono text-text-muted">MENU</span>
              <div className="flex items-center gap-2 text-xs text-accent-emerald">
                <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" />
                <span>Open for Opportunities</span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === item.href.replace('#', '')
                      ? 'bg-white/10 text-white font-semibold'
                      : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-text-muted">{item.number}</span>
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-border-subtle flex flex-col gap-2.5">
              <a
                href="/resume"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleResumeClick();
                }}
                className="flex items-center justify-center gap-2 py-2.5 text-xs font-medium text-text-primary bg-bg-surface-elevated border border-border-medium rounded-xl"
              >
                <FileText className="w-3.5 h-3.5 text-accent-light" />
                <span>View Full Resume</span>
              </a>

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-white bg-accent rounded-xl"
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
