'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import {
  FileText,
  Github,
  Linkedin,
  Mail,
  Home,
  User,
  Code2,
  FolderKanban,
  Briefcase,
  GraduationCap,
  MessageSquare,
  Sun,
  Moon,
  Laptop,
  Copy,
  Printer,
  ExternalLink,
} from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import { toast } from 'sonner';
import { PERSONAL_INFO } from '@/data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenResume: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onOpenResume,
}: CommandPaletteProps) {
  const router = useRouter();
  const { setTheme } = useTheme();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [open, onOpenChange]);

  const scrollTo = (id: string) => {
    onOpenChange(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    toast.success('Email copied to clipboard!', {
      description: PERSONAL_INFO.email,
    });
    onOpenChange(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search sections..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        {/* Navigation Sections */}
        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => scrollTo('home')}>
            <Home className="mr-2 h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>Home</span>
          </CommandItem>
          <CommandItem onSelect={() => scrollTo('about')}>
            <User className="mr-2 h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>About Me</span>
          </CommandItem>
          <CommandItem onSelect={() => scrollTo('skills')}>
            <Code2 className="mr-2 h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>Technical Skills</span>
          </CommandItem>
          <CommandItem onSelect={() => scrollTo('experience')}>
            <Briefcase className="mr-2 h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>Professional Experience</span>
          </CommandItem>
          <CommandItem onSelect={() => scrollTo('projects')}>
            <FolderKanban className="mr-2 h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>Featured Projects</span>
          </CommandItem>
          <CommandItem onSelect={() => scrollTo('education')}>
            <GraduationCap className="mr-2 h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>Education &amp; Credentials</span>
          </CommandItem>
          <CommandItem onSelect={() => scrollTo('contact')}>
            <MessageSquare className="mr-2 h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>Contact</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        {/* Quick Actions */}
        <CommandGroup heading="Actions">
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              onOpenResume();
            }}
          >
            <FileText className="mr-2 h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>View &amp; Print Resume</span>
            <CommandShortcut>PDF</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={copyEmail}>
            <Copy className="mr-2 h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>Copy Email Address</span>
            <CommandShortcut>Email</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              window.open(PERSONAL_INFO.githubUrl, '_blank');
              onOpenChange(false);
            }}
          >
            <Github className="mr-2 h-4 w-4" />
            <span>Open GitHub Profile</span>
            <CommandShortcut>↗</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              window.open(PERSONAL_INFO.linkedinUrl, '_blank');
              onOpenChange(false);
            }}
          >
            <Linkedin className="mr-2 h-4 w-4 text-blue-500" />
            <span>Open LinkedIn Profile</span>
            <CommandShortcut>↗</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        {/* Theme Settings */}
        <CommandGroup heading="Theme">
          <CommandItem
            onSelect={() => {
              setTheme('light');
              onOpenChange(false);
            }}
          >
            <Sun className="mr-2 h-4 w-4 text-amber-500" />
            <span>Light Mode</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              setTheme('dark');
              onOpenChange(false);
            }}
          >
            <Moon className="mr-2 h-4 w-4 text-cyan-400" />
            <span>Dark Mode</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              setTheme('system');
              onOpenChange(false);
            }}
          >
            <Laptop className="mr-2 h-4 w-4 text-slate-400" />
            <span>System Default</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
