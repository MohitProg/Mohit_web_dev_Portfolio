import React from 'react';
import { Navbar } from '@/components/shared/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { NotesSection } from '@/components/sections/NotesSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/shared/Footer';
import { PERSONAL_INFO } from '@/data/portfolioData';

export default function Home() {
  // JSON-LD Schema for Search Engines
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PERSONAL_INFO.name,
    jobTitle: 'Full-Stack Web Developer & Software Developer',
    description: PERSONAL_INFO.heroDescription,
    worksFor: {
      '@type': 'Organization',
      name: 'Optimize Innovation',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Amity University',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Delhi',
      addressCountry: 'India',
    },
    sameAs: [
      PERSONAL_INFO.githubUrl,
      PERSONAL_INFO.linkedinUrl,
    ],
  };

  return (
    <div className="min-h-screen bg-[#EAE7DE] text-[#252A25] font-sans selection:bg-[#355C45] selection:text-[#F0EDE5]">
      {/* Search Engine Structured Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Editorial Single-Row Sticky Header */}
      <Navbar />

      {/* Main Portfolio Sections */}
      <main id="main-content">
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. Selected Work (Projects & Case Studies) */}
        <ProjectsSection />

        {/* 3. About & Philosophy (with Education & Active Learning) */}
        <AboutSection />

        {/* 4. Production Experience & Technical Capabilities */}
        <ExperienceSection />

        {/* 5. Engineering Notes & Architecture Writings */}
        <NotesSection />

        {/* 6. Contact Section & Direct Communication */}
        <ContactSection />
      </main>

      {/* Editorial Footer */}
      <Footer />
    </div>
  );
}
