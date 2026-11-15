'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/shared/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/shared/Footer';
import { CommandPalette } from '@/components/shared/CommandPalette';
import { ResumeModal } from '@/components/shared/ResumeModal';
import { PERSONAL_INFO } from '@/data/portfolioData';

export default function Home() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  // JSON-LD Schema for SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PERSONAL_INFO.name,
    jobTitle: 'Full Stack Software Developer',
    worksFor: {
      '@type': 'Organization',
      name: PERSONAL_INFO.currentCompany,
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: PERSONAL_INFO.education.institution,
    },
    url: 'https://webtechversion2.web.app',
    image: 'https://webtechversion2.web.app/images/mohit_portrait.jpeg',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Delhi',
      addressCountry: 'India',
    },
    sameAs: [
      PERSONAL_INFO.githubUrl,
      PERSONAL_INFO.linkedinUrl,
      PERSONAL_INFO.blogUrl,
    ],
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans">
      {/* Structured Data Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Sticky Header Navbar */}
      <Navbar
        onOpenCommand={() => setCommandOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="relative">
        {/* 1. Hero */}
        <HeroSection onOpenResume={() => setResumeOpen(true)} />

        {/* 2. About Me */}
        <AboutSection />

        {/* 3. Technical Skills */}
        <SkillsSection />

        {/* 4. Professional Experience */}
        <ExperienceSection />

        {/* 5. Featured Projects */}
        <ProjectsSection />

        {/* 6. Education */}
        <EducationSection />

        {/* 7. Contact */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Quick Command Palette (Cmd+K / Ctrl+K) */}
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Resume Dialog Modal */}
      <ResumeModal
        open={resumeOpen}
        onOpenChange={setResumeOpen}
      />
    </div>
  );
}
