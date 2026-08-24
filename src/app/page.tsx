'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { FeaturedProject } from '@/components/FeaturedProject';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { SkillsMatrix } from '@/components/SkillsMatrix';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { ToastContainer, ToastMessage } from '@/components/ui/Toast';
import { CustomCursor } from '@/components/ui/CustomCursor';

export default function Home() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (
    title: string,
    message?: string,
    type: 'success' | 'info' | 'error' = 'info'
  ) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    const newToast: ToastMessage = { id, type, title, message };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="relative min-h-screen bg-bg-primary bg-editorial-grid text-text-primary selection:bg-accent selection:text-white">
      {/* Interactive Cursor Follower & Ambient Light Glow */}
      <CustomCursor />

      {/* Central Navigation */}
      <Navbar onShowToast={addToast} />

      <main className="flex-1">
        {/* Editorial Hero Section with Portrait */}
        <HeroSection onShowToast={addToast} />

        {/* 01: About & Engineering Philosophy */}
        <AboutSection />

        {/* 02: Centerpiece Featured Project */}
        <FeaturedProject />

        {/* 02.1: Additional Selected Systems (Alternating Layout) */}
        <ProjectsSection onShowToast={addToast} />

        {/* 03: Work Experience Timeline (Numbered Story) */}
        <ExperienceTimeline />

        {/* 04: Technical Skills Matrix */}
        <SkillsMatrix />

        {/* 05: Contact & Let's Build Something Meaningful */}
        <ContactSection onShowToast={addToast} />
      </main>

      {/* Minimal Footer */}
      <Footer />

      {/* Floating Notifications */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
