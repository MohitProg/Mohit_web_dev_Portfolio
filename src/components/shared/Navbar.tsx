'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FileText,
  Menu,
  Search,
  ExternalLink,
  Download,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { cn } from '@/lib/utils';
import { PERSONAL_INFO } from '@/data/portfolioData';

interface NavbarProps {
  onOpenCommand: () => void;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCommand,
  onOpenResume,
}) => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);

      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && scrollPos >= el.offsetTop) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 left-0 right-0 z-40 transition-all duration-200',
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-2xs'
          : 'bg-background/80 backdrop-blur-sm border-b border-transparent'
      )}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors group"
        >
          <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm tracking-tight shadow-2xs">
            MS
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm tracking-tight text-foreground">
              Mohit Sharma
            </span>
            <span className="text-[11px] text-muted-foreground font-mono -mt-0.5 hidden sm:inline">
              Software Engineer
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-1 bg-muted/40 p-1 rounded-lg border border-border/60"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.name}
                href={item.href}
                className={cn(
                  'px-3 py-1.5 text-xs font-medium rounded-md transition-colors',
                  isActive
                    ? 'bg-background text-blue-600 dark:text-blue-400 shadow-2xs font-semibold'
                    : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
                )}
              >
                {item.name}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Quick Search */}
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenCommand}
            className="hidden sm:inline-flex items-center gap-2 text-xs font-normal text-muted-foreground hover:text-foreground h-8 px-2.5"
            title="Search portfolio (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search...</span>
            <kbd className="pointer-events-none inline-flex h-4 items-center gap-0.5 rounded border border-border bg-muted px-1 font-mono text-[9px] text-muted-foreground">
              ⌘K
            </kbd>
          </Button>

          {/* Resume Download / View Button */}
          <Button
            variant="default"
            size="sm"
            onClick={onOpenResume}
            className="gap-1.5 text-xs h-8 px-3 font-medium"
            title="View & Download Resume"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Resume</span>
            <span className="sm:hidden">CV</span>
          </Button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Mobile Menu Trigger */}
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="md:hidden h-8 w-8"
                aria-label="Open navigation menu"
              >
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[320px] p-6">
              <SheetHeader className="pb-4 border-b border-border text-left">
                <SheetTitle className="flex items-center gap-2.5 text-sm font-semibold">
                  <div className="w-7 h-7 rounded-md bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                    MS
                  </div>
                  <div>
                    <div className="text-foreground">Mohit Sharma</div>
                    <div className="text-[11px] text-muted-foreground font-mono font-normal">
                      Full Stack Developer
                    </div>
                  </div>
                </SheetTitle>
              </SheetHeader>

              <div className="flex flex-col gap-1 py-4">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.href.substring(1);
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setSheetOpen(false)}
                      className={cn(
                        'flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-colors',
                        isActive
                          ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 font-semibold'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      )}
                    >
                      <span>{item.name}</span>
                    </a>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-border space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-between text-xs h-9"
                  onClick={() => {
                    setSheetOpen(false);
                    onOpenCommand();
                  }}
                >
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Search className="w-3.5 h-3.5" />
                    <span>Search</span>
                  </span>
                  <kbd className="text-[10px] font-mono text-muted-foreground">⌘K</kbd>
                </Button>

                <Button
                  variant="default"
                  className="w-full gap-2 text-xs h-9"
                  onClick={() => {
                    setSheetOpen(false);
                    onOpenResume();
                  }}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>View / Download Resume</span>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
