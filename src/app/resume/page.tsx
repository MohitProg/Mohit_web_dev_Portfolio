'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  PERSONAL_INFO,
  EMPLOYMENT_RECORDS,
  PROJECT_CASE_FILES,
} from '@/data/portfolioData';
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ExternalLink,
  Printer,
  ArrowLeft,
  Camera,
  Eye,
  EyeOff,
  Sliders,
  CheckCircle2,
  Building2,
  Calendar,
  Layers,
  Sparkles,
  Sun,
  Moon,
  Github,
  Linkedin,
} from 'lucide-react';
import { ResumePhotoModal } from '@/components/resume/ResumePhotoModal';

export default function ResumePage() {
  const [mounted, setMounted] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Resume Customization State
  const [showPhoto, setShowPhoto] = useState(true);
  const [photoUrl, setPhotoUrl] = useState<string | null>(PERSONAL_INFO.portraitImage);
  const [photoShape, setPhotoShape] = useState<'circle' | 'rounded'>('circle');
  const [photoZoom, setPhotoZoom] = useState<number>(1);
  const [photoPosition, setPhotoPosition] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  // Format mode: 'modern' (Executive Recruiter) vs 'ats' (Strict Linear ATS)
  const [viewMode, setViewMode] = useState<'modern' | 'ats'>('modern');

  // Load preferences from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const hasDarkClass = document.documentElement.classList.contains('dark');
    const storedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const activeDark = storedTheme === 'dark' || (!storedTheme && systemPrefersDark) || hasDarkClass;

    setIsDarkMode(activeDark);
    if (activeDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Load photo preferences
    try {
      const storedPhoto = localStorage.getItem('resume_user_photo');
      const storedShowPhoto = localStorage.getItem('resume_show_photo');
      const storedShape = localStorage.getItem('resume_photo_shape');
      const storedZoom = localStorage.getItem('resume_photo_zoom');
      const storedPos = localStorage.getItem('resume_photo_pos');

      if (storedPhoto !== null) {
        setPhotoUrl(storedPhoto || null);
      }
      if (storedShowPhoto !== null) {
        setShowPhoto(storedShowPhoto === 'true');
      }
      if (storedShape === 'circle' || storedShape === 'rounded') {
        setPhotoShape(storedShape);
      }
      if (storedZoom) {
        setPhotoZoom(parseFloat(storedZoom));
      }
      if (storedPos) {
        setPhotoPosition(JSON.parse(storedPos));
      }
    } catch (e) {
      // ignore storage errors
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSavePhotoSettings = (data: {
    photoUrl: string | null;
    shape: 'circle' | 'rounded';
    zoom: number;
    position: { x: number; y: number };
  }) => {
    setPhotoUrl(data.photoUrl);
    setPhotoShape(data.shape);
    setPhotoZoom(data.zoom);
    setPhotoPosition(data.position);
    setShowPhoto(Boolean(data.photoUrl));

    try {
      if (data.photoUrl) {
        localStorage.setItem('resume_user_photo', data.photoUrl);
      } else {
        localStorage.removeItem('resume_user_photo');
      }
      localStorage.setItem('resume_show_photo', data.photoUrl ? 'true' : 'false');
      localStorage.setItem('resume_photo_shape', data.shape);
      localStorage.setItem('resume_photo_zoom', data.zoom.toString());
      localStorage.setItem('resume_photo_pos', JSON.stringify(data.position));
    } catch (e) {
      // ignore
    }
  };

  const handleRemovePhoto = () => {
    setPhotoUrl(null);
    setShowPhoto(false);
    try {
      localStorage.removeItem('resume_user_photo');
      localStorage.setItem('resume_show_photo', 'false');
    } catch (e) {
      // ignore
    }
  };

  const toggleShowPhoto = () => {
    const next = !showPhoto;
    setShowPhoto(next);
    try {
      localStorage.setItem('resume_show_photo', next ? 'true' : 'false');
    } catch (e) {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#0b0f15] text-slate-800 dark:text-slate-200 py-6 px-3 sm:px-6 lg:px-8 font-sans print:bg-white print:text-black print:p-0 print:m-0">
      {/* =========================================================================
          TOP ACTION BAR (Control Center - Hidden on Print)
          ========================================================================= */}
      <nav
        aria-label="Resume toolbar"
        className="max-w-4xl lg:max-w-5xl mx-auto mb-6 bg-white dark:bg-[#161b22] border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs p-3.5 print:hidden transition-all"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5">
          {/* Left: Navigation and Mode Switcher */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Portfolio</span>
            </Link>

            {/* View Mode Toggle: Executive vs ATS Strict */}
            <div className="inline-flex p-0.5 bg-slate-100 dark:bg-slate-800/80 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium">
              <button
                type="button"
                onClick={() => setViewMode('modern')}
                className={`px-3 py-1 rounded-md transition-all ${
                  viewMode === 'modern'
                    ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 font-semibold shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Executive Layout
              </button>
              <button
                type="button"
                onClick={() => setViewMode('ats')}
                className={`px-3 py-1 rounded-md transition-all ${
                  viewMode === 'ats'
                    ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 font-semibold shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                ATS Strict Format
              </button>
            </div>
          </div>

          {/* Right: Photo Controls, Theme, and PDF Print */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Photo Customizer */}
            <button
              type="button"
              onClick={() => setIsPhotoModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors"
              title="Upload, zoom or position photo"
            >
              <Camera className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Photo Options</span>
            </button>

            {/* Photo Visibility Toggle */}
            {photoUrl && (
              <button
                type="button"
                onClick={toggleShowPhoto}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                  showPhoto
                    ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
                }`}
                title={showPhoto ? 'Hide photo from resume' : 'Show photo on resume'}
              >
                {showPhoto ? (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Photo: Visible</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Photo: Hidden</span>
                  </>
                )}
              </button>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              type="button"
              aria-label="Toggle Theme"
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors"
            >
              {mounted && isDarkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>

            {/* Print / Save PDF Button */}
            <button
              onClick={handlePrint}
              type="button"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs hover:shadow-sm transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* ATS & PDF Helper Info Note */}
        <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Recruiter-ready typography & standard ATS semantic headings
          </span>
          <span className="hidden sm:inline font-mono text-[10px] text-slate-400">
            Tip: Select &quot;Save as PDF&quot; in Print Dialog (Ctrl+P)
          </span>
        </div>
      </nav>

      {/* =========================================================================
          RESUME DOCUMENT PAPER
          Clean white paper, charcoal typography, subtle navy accents
          ========================================================================= */}
      <main
        id="resume-document"
        className="max-w-4xl lg:max-w-5xl mx-auto bg-white text-[#0f172a] shadow-lg rounded-xl border border-slate-200/80 p-8 sm:p-12 lg:p-14 mb-12 print:shadow-none print:border-none print:p-0 print:m-0 print:rounded-none print:max-w-none print:w-full transition-all"
        style={{
          color: '#0f172a',
          backgroundColor: '#ffffff',
        }}
      >
        {/* =====================================================================
            1. PROFESSIONAL HEADER SECTION
            ===================================================================== */}
        <header className="border-b-2 border-slate-200 pb-5 mb-5 print:pb-4 print:mb-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Name, Target Titles, and Contact Bar */}
            <div className="flex-1 space-y-1.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 m-0">
                {PERSONAL_INFO.name}
              </h1>

              <p className="text-xs sm:text-sm font-semibold tracking-wide text-blue-700 uppercase m-0">
                Full Stack Developer <span className="text-slate-400 font-normal">|</span> MERN Stack Developer <span className="text-slate-400 font-normal">|</span> Software Engineer
              </p>

              {/* Neatly aligned contact information */}
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs text-slate-600 pt-1 font-medium">
                <span className="inline-flex items-center gap-1 text-slate-700">
                  <MapPin className="w-3.5 h-3.5 text-blue-600 print:text-slate-700" />
                  <span>{PERSONAL_INFO.location}</span>
                </span>

                <span className="text-slate-300">•</span>

                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/[^0-9+]/g, '')}`}
                  className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-600 hover:underline print:no-underline"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-600 print:text-slate-700" />
                  <span>{PERSONAL_INFO.phone}</span>
                </a>

                <span className="text-slate-300">•</span>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-600 hover:underline print:no-underline"
                >
                  <Mail className="w-3.5 h-3.5 text-blue-600 print:text-slate-700" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>

                <span className="text-slate-300">•</span>

                <a
                  href={PERSONAL_INFO.blogUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-blue-700 font-semibold hover:underline print:text-slate-800 print:no-underline"
                >
                  <Globe className="w-3.5 h-3.5 text-blue-600 print:text-slate-700" />
                  <span>Portfolio ↗</span>
                </a>

                <span className="text-slate-300">•</span>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-600 hover:underline print:no-underline"
                >
                  <Linkedin className="w-3.5 h-3.5 text-blue-600 print:text-slate-700" />
                  <span>LinkedIn</span>
                </a>

                <span className="text-slate-300">•</span>

                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-600 hover:underline print:no-underline"
                >
                  <Github className="w-3.5 h-3.5 text-slate-700" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Profile Photo (Optional, Frame styled, zoom/pos supported, ATS safe) */}
            {showPhoto && photoUrl && viewMode === 'modern' && (
              <div className="shrink-0 relative group print:block">
                <div
                  className={`w-20 h-20 sm:w-22 sm:h-22 overflow-hidden border-2 border-slate-200 shadow-xs bg-slate-100 ${
                    photoShape === 'circle' ? 'rounded-full' : 'rounded-xl'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photoUrl}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover"
                    style={{
                      transform: `scale(${photoZoom})`,
                      objectPosition: `${photoPosition.x}% ${photoPosition.y}%`,
                    }}
                  />
                </div>

                {/* Quick Edit Overlay button (hidden on print) */}
                <button
                  type="button"
                  onClick={() => setIsPhotoModalOpen(true)}
                  className="absolute inset-0 bg-slate-900/60 text-white text-[10px] font-semibold flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-full print:hidden"
                  title="Change photo"
                >
                  <Sliders className="w-3.5 h-3.5 mb-0.5" />
                  <span>Adjust</span>
                </button>
              </div>
            )}
          </div>
        </header>

        {/* =====================================================================
            2. PROFESSIONAL SUMMARY
            ===================================================================== */}
        <section className="mb-5 print:mb-4">
          <h2 className="text-xs sm:text-sm font-bold tracking-wider uppercase text-slate-900 border-b border-slate-200 pb-1 mb-2 flex items-center justify-between">
            <span>Professional Summary</span>
            <span className="text-[11px] font-medium text-slate-500 font-mono hidden sm:inline">
              ~1.5 Years Production Experience
            </span>
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed m-0 text-justify sm:text-left">
            Full Stack Developer with approximately <strong>1.5 years of professional engineering experience</strong> specializing in the MERN stack (React.js, Next.js, Node.js, Express.js, MongoDB) and real-time distributed web systems. Proven track record at <strong>Optimize Innovation</strong> architecting enterprise modules including low-latency desktop-to-admin monitoring &amp; live streaming using the <strong>Janus WebRTC Gateway</strong> and Socket.io, multi-screen video recording pipelines, and face-recognition attendance integrations. Skilled in designing scalable RESTful APIs, implementing Redis caching, database indexing, and engineering production-oriented applications from architecture to deployment.
          </p>
        </section>

        {/* =====================================================================
            3. TECHNICAL SKILLS (Categorized, Recruiter & ATS friendly)
            ===================================================================== */}
        <section className="mb-5 print:mb-4">
          <h2 className="text-xs sm:text-sm font-bold tracking-wider uppercase text-slate-900 border-b border-slate-200 pb-1 mb-2.5">
            Technical Skills
          </h2>

          <div className="space-y-1.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1">
              <span className="font-bold text-slate-900 sm:w-44 shrink-0">
                Programming Languages:
              </span>
              <span>JavaScript (ES6+), TypeScript, Java, HTML5, CSS3</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1">
              <span className="font-bold text-slate-900 sm:w-44 shrink-0">
                Frontend Technologies:
              </span>
              <span>
                React.js, Next.js (14/15 App Router), Tailwind CSS, Redux Toolkit, Zustand, Material UI, Bootstrap 5, Responsive Design
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1">
              <span className="font-bold text-slate-900 sm:w-44 shrink-0">
                Backend &amp; Real-Time:
              </span>
              <span>
                Node.js, Express.js, RESTful API Architecture, WebSockets, Socket.io, Janus WebRTC Gateway (Live Streaming), JWT Auth, RBAC, Zod Validation
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1">
              <span className="font-bold text-slate-900 sm:w-44 shrink-0">
                Databases &amp; Caching:
              </span>
              <span>
                MongoDB (Mongoose ODM), PostgreSQL, Prisma ORM, Redis (Session Sync &amp; In-Memory Caching), Compound Indexing, Query Optimization
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1">
              <span className="font-bold text-slate-900 sm:w-44 shrink-0">
                Developer Tools &amp; Cloud:
              </span>
              <span>
                Git, GitHub, Docker, Postman, AWS (S3, EC2 Basics), Vercel, Render, Firebase Hosting &amp; DB, Linux CLI
              </span>
            </div>
          </div>
        </section>

        {/* =====================================================================
            4. PROFESSIONAL EXPERIENCE
            Highlight real work at Optimize Innovation (Janus, Leave, IT, Productivity, Face Recognition)
            ===================================================================== */}
        <section className="mb-5 print:mb-4">
          <h2 className="text-xs sm:text-sm font-bold tracking-wider uppercase text-slate-900 border-b border-slate-200 pb-1 mb-3">
            Professional Experience
          </h2>

          <div className="space-y-4 print:space-y-3.5">
            {/* Record 1: Optimize Innovation (Full-time) */}
            <article className="print:break-inside-avoid">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 text-xs sm:text-sm font-bold text-slate-900">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-blue-900 font-extrabold">Assistant Software Developer</span>
                  <span className="text-slate-400 font-normal">|</span>
                  <span className="text-slate-800 font-semibold">Optimize Innovation</span>
                  <span className="text-slate-500 font-normal text-xs">({EMPLOYMENT_RECORDS[0]?.location || 'Delhi, India'})</span>
                </div>
                <span className="text-xs text-slate-600 font-medium font-mono shrink-0">
                  {EMPLOYMENT_RECORDS[0]?.period || 'Sep 2025 — Present'}
                </span>
              </div>

              <div className="text-[11px] font-semibold text-blue-700 mt-0.5 mb-1.5">
                Core Systems: Desktop-to-Admin Streaming (Janus WebRTC), Multi-Screen Video Recording, Leave Management, IT &amp; Productivity Systems
              </div>

              <ul className="list-disc list-outside ml-4 space-y-1 text-xs sm:text-[12.5px] text-slate-700 leading-relaxed">
                <li>
                  <strong>Desktop-to-Admin Monitoring &amp; Streaming (Janus Gateway):</strong> Architected and deployed low-latency real-time video streaming pipelines using Janus WebRTC Gateway and Socket.io, enabling enterprise administrators to monitor multiple employee workstation displays concurrently with sub-second latency.
                </li>
                <li>
                  <strong>Multi-Screen Video Recording Pipeline:</strong> Engineered an independent background video recording service to capture, compress, and securely archive multi-monitor employee activity to cloud storage without degrading client system performance.
                </li>
                <li>
                  <strong>Leave Management System:</strong> Built full-stack features for the enterprise Leave Management System, implementing multi-tier approval workflows, automated leave balance computations, and role-based notification triggers.
                </li>
                <li>
                  <strong>IT Management &amp; Productivity Systems:</strong> Developed administrative modules for device hardware inventory tracking, application usage analytics, productivity metrics, and policy management controls.
                </li>
                <li>
                  <strong>Face-Recognition Feature Development:</strong> Integrated camera-based facial recognition attendance and identity verification workflows against registered employee databases.
                </li>
                <li>
                  <strong>API &amp; Database Architecture:</strong> Built modular RESTful APIs using Node.js/Express with Zod validation, JWT authentication, and compound MongoDB indexing for fast analytical query execution.
                </li>
              </ul>
            </article>

            {/* Record 2: Optimize Innovation (Internship) */}
            <article className="print:break-inside-avoid">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 text-xs sm:text-sm font-bold text-slate-900">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-slate-800 font-bold">Assistant Software Developer Intern</span>
                  <span className="text-slate-400 font-normal">|</span>
                  <span className="text-slate-700 font-semibold">Optimize Innovation</span>
                  <span className="text-slate-500 font-normal text-xs">(Delhi, India)</span>
                </div>
                <span className="text-xs text-slate-600 font-medium font-mono shrink-0">
                  Apr 2025 — Sep 2025
                </span>
              </div>

              <ul className="list-disc list-outside ml-4 mt-1.5 space-y-1 text-xs sm:text-[12.5px] text-slate-700 leading-relaxed">
                <li>
                  Developed reusable, high-performance UI components using React.js and Tailwind CSS across internal administrative dashboards, improving codebase modularity.
                </li>
                <li>
                  Created backend REST endpoints in Node.js/Express for employee data retrieval and activity log indexing.
                </li>
                <li>
                  Implemented client-side caching and optimistic UI updates, reducing perceived dashboard loading times.
                </li>
              </ul>
            </article>

            {/* Record 3: iDESIGN.market (Internship) */}
            <article className="print:break-inside-avoid">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 text-xs sm:text-sm font-bold text-slate-900">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-slate-800 font-bold">Frontend Developer Intern</span>
                  <span className="text-slate-400 font-normal">|</span>
                  <span className="text-slate-700 font-semibold">iDESIGN.market</span>
                  <span className="text-slate-500 font-normal text-xs">(Gurugram, India)</span>
                </div>
                <span className="text-xs text-slate-600 font-medium font-mono shrink-0">
                  Apr 2024 — Jul 2024
                </span>
              </div>

              <ul className="list-disc list-outside ml-4 mt-1.5 space-y-1 text-xs sm:text-[12.5px] text-slate-700 leading-relaxed">
                <li>
                  Engineered responsive, accessible React.js interfaces for collaborative design platform, contributing to a <strong>25% uplift in user session engagement</strong>.
                </li>
                <li>
                  Integrated RESTful API services with Redux state management, client-side caching, and role-based route guards.
                </li>
                <li>
                  Implemented secure JWT-based authentication flows and client-side input validations across user sign-up and onboarding journeys.
                </li>
              </ul>
            </article>
          </div>
        </section>

        {/* =====================================================================
            5. FEATURED PROJECTS
            Strongest existing verified projects with stack and links
            ===================================================================== */}
        <section className="mb-5 print:mb-4">
          <h2 className="text-xs sm:text-sm font-bold tracking-wider uppercase text-slate-900 border-b border-slate-200 pb-1 mb-3">
            Key Engineering Projects
          </h2>

          <div className="space-y-3.5 print:space-y-3">
            {PROJECT_CASE_FILES.map((proj) => (
              <article key={proj.id} className="print:break-inside-avoid">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs sm:text-sm font-bold text-slate-900">
                  <div className="flex items-center gap-2 flex-wrap">
                    {proj.liveUrl || proj.githubUrl ? (
                      <a
                        href={proj.liveUrl || proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-700 hover:underline font-bold inline-flex items-center gap-1 print:text-slate-900 print:no-underline"
                      >
                        <span>{proj.title}</span>
                        <ExternalLink className="w-3 h-3 text-blue-600 print:hidden" />
                      </a>
                    ) : (
                      <span className="text-slate-900">{proj.title}</span>
                    )}

                    <span className="text-xs font-normal text-slate-500 font-mono">
                      | {proj.techStack.slice(0, 5).join(', ')}
                    </span>
                  </div>

                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] font-mono text-slate-500 hover:text-blue-600 font-normal print:hidden"
                    >
                      {proj.liveUrl.replace('https://', '')}
                    </a>
                  )}
                </div>

                <p className="mt-1 text-xs sm:text-[12.5px] text-slate-700 leading-relaxed m-0">
                  {proj.solution || proj.problem}
                </p>

                {proj.architectureHighlights && proj.architectureHighlights.length > 0 && (
                  <ul className="list-disc list-outside ml-4 mt-1 space-y-0.5 text-xs text-slate-600">
                    {proj.architectureHighlights.slice(0, 2).map((highlight, idx) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* =====================================================================
            6. EDUCATION & CERTIFICATIONS
            ===================================================================== */}
        <section className="print:break-inside-avoid">
          <h2 className="text-xs sm:text-sm font-bold tracking-wider uppercase text-slate-900 border-b border-slate-200 pb-1 mb-2.5">
            Education &amp; Certifications
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-[12.5px]">
            {/* Degree */}
            <div className="space-y-0.5">
              <div className="flex items-baseline justify-between">
                <span className="font-bold text-slate-900">
                  {PERSONAL_INFO.education.degree}
                </span>
                <span className="font-mono text-slate-500 text-xs">
                  {PERSONAL_INFO.education.year}
                </span>
              </div>
              <p className="text-slate-600 m-0">
                {PERSONAL_INFO.education.institution} • Graduation Year {PERSONAL_INFO.education.year}
              </p>
              <p className="text-[11px] text-slate-500 m-0">
                Coursework: Data Structures &amp; Algorithms, OOP (Java), Database Management (SQL/NoSQL)
              </p>
            </div>

            {/* Certification */}
            <div className="space-y-0.5">
              <div className="flex items-baseline justify-between">
                <span className="font-bold text-slate-900">
                  {PERSONAL_INFO.certification.title}
                </span>
                <span className="font-mono text-emerald-700 text-xs font-semibold">
                  {PERSONAL_INFO.certification.status}
                </span>
              </div>
              <p className="text-slate-600 m-0">
                {PERSONAL_INFO.certification.issuer}
              </p>
              <p className="text-[11px] text-slate-500 m-0">
                Hands-on training in Full Stack MERN Development, REST APIs, and production deployment
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================================
          PROFILE PHOTO MODAL
          ========================================================================= */}
      <ResumePhotoModal
        isOpen={isPhotoModalOpen}
        onClose={() => setIsPhotoModalOpen(false)}
        currentPhoto={photoUrl}
        currentShape={photoShape}
        currentZoom={photoZoom}
        currentPosition={photoPosition}
        onSave={handleSavePhotoSettings}
        onRemove={handleRemovePhoto}
      />
    </div>
  );
}
