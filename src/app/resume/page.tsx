'use client';

import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO, EMPLOYMENT_RECORDS, PROJECT_CASE_FILES } from '@/data/portfolioData';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function ResumePage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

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

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] py-8 px-4 sm:px-6 lg:px-8 print:bg-white print:text-black print:p-0">
      {/* Top action bar (hidden on print) */}
      <div className="max-w-4xl lg:max-w-5xl mx-auto mb-6 flex items-center justify-between print:hidden font-mono text-xs">
        <Link
          href="/"
          className="retro-btn"
        >
          [ &larr; Back to Home ]
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            type="button"
            aria-label="Toggle Theme"
            className="retro-btn cursor-pointer"
          >
            {mounted ? (isDarkMode ? '☀️ [ Light Mode ]' : '🌙 [ Dark Mode ]') : '[ Theme ]'}
          </button>
          <button
            onClick={handlePrint}
            type="button"
            className="retro-btn cursor-pointer"
          >
            [ Print / Save as PDF ]
          </button>
        </div>
      </div>

      {/* Resume Document Paper */}
      <div className="max-w-4xl lg:max-w-5xl mx-auto bg-white dark:bg-[#161b22] border border-[#333333] dark:border-[#3d444d] p-8 sm:p-10 lg:p-12 shadow-xs print:border-none print:shadow-none print:p-0 print:bg-white print:text-black">

        {/* Header */}
        <header className="border-b border-slate-300 dark:border-slate-700 pb-5 mb-5 print:border-slate-300">
          <h1 className="text-2xl sm:text-3xl font-mono font-bold tracking-tight text-slate-900 dark:text-white print:text-black m-0">
            {PERSONAL_INFO.name}
          </h1>
          <p className="text-sm font-semibold font-mono text-blue-700 dark:text-blue-400 print:text-blue-700 mt-1 mb-0">
            {PERSONAL_INFO.title}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-slate-400 print:text-slate-600 mt-2.5 font-mono">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              {PERSONAL_INFO.location}
            </span>
            <span>•</span>
            <a
              href={`tel:${PERSONAL_INFO.phone.replace(/[^0-9+]/g, '')}`}
              className="flex items-center gap-1 hover:underline text-slate-700 dark:text-slate-300 print:text-slate-700"
            >
              <Phone className="w-3.5 h-3.5 text-slate-500" />
              {PERSONAL_INFO.phone}
            </a>
            <span>•</span>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center gap-1 hover:underline text-slate-700 dark:text-slate-300 print:text-slate-700"
            >
              <Mail className="w-3.5 h-3.5 text-slate-500" />
              {PERSONAL_INFO.email}
            </a>
            <span>•</span>
            <a
              href={PERSONAL_INFO.blogUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 hover:underline text-blue-700 dark:text-blue-400 print:text-slate-700 font-semibold"
            >
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              webtechversion2.web.app ↗
            </a>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="mb-5">
          <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-1 mb-2 print:text-black print:border-slate-200">
            Professional Summary
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed print:text-slate-800 m-0">
            Full Stack (MERN) Developer with 1+ years of hands-on production experience building practical web applications and enterprise systems. Assistant Software Developer at Optimize Innovation — engineered real-time multi-monitor Live Stream and Screen Video Recording modules for an enterprise Employee Management platform. BCA graduate from Amity University.
          </p>
        </section>

        {/* Work Experience */}
        <section className="mb-5">
          <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-1 mb-3 print:text-black print:border-slate-200">
            Work Experience
          </h2>
          <div className="space-y-4">
            {EMPLOYMENT_RECORDS.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 print:text-black">
                  <span>
                    <span className="font-mono">{exp.role}</span> <span className="font-normal text-slate-600 dark:text-slate-400 print:text-slate-600">| {exp.company}, {exp.location}</span>
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 print:text-slate-500 font-medium">{exp.period}</span>
                </div>
                <ul className="list-disc list-inside mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300 leading-relaxed print:text-slate-800">
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Key Projects */}
        <section className="mb-5">
          <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-1 mb-3 print:text-black print:border-slate-200">
            Key Projects
          </h2>
          <div className="space-y-4">
            {PROJECT_CASE_FILES.map((proj) => (
              <div key={proj.id} className="pb-3 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 print:text-black">
                  <div className="flex items-center gap-2 flex-wrap">
                    {proj.liveUrl || proj.githubUrl ? (
                      <a
                        href={proj.liveUrl || proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline hover:text-blue-600 dark:hover:text-blue-400 text-slate-900 dark:text-slate-100 print:text-black font-mono font-bold transition-colors inline-flex items-center gap-1 cursor-pointer"
                        title={`Open ${proj.title}`}
                      >
                        <span>{proj.title}</span>
                        <ExternalLink className="w-3 h-3 text-slate-400 dark:text-slate-500 inline print:hidden" />
                      </a>
                    ) : (
                      <span className="font-mono">{proj.title}</span>
                    )}
                    <span className="font-normal text-xs text-slate-500 dark:text-slate-400 print:text-slate-500 font-mono">
                      ({proj.techStack.slice(0, 4).join(', ')})
                    </span>
                  </div>

                  <div className="flex items-center gap-2 print:hidden">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="retro-btn text-[11px] py-0.5 px-2 font-mono font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-900 inline-flex items-center gap-1"
                      >
                        [ Live Preview ↗ ]
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="retro-btn text-[11px] py-0.5 px-2 font-mono font-semibold inline-flex items-center gap-1"
                      >
                        [ GitHub ↗ ]
                      </a>
                    )}
                  </div>
                </div>
                <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed print:text-slate-800 m-0">
                  {proj.problem}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certification */}
        <section className="mb-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-1 mb-2 print:text-black print:border-slate-200">
              Education
            </h2>
            <p className="text-xs sm:text-sm font-bold font-mono text-slate-900 dark:text-slate-100 print:text-black m-0">
              {PERSONAL_INFO.education.degree}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 print:text-slate-600 mt-0.5 m-0 font-mono">
              {PERSONAL_INFO.education.institution} • {PERSONAL_INFO.education.status}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-1 mb-2 print:text-black print:border-slate-200">
              Certifications
            </h2>
            <p className="text-xs sm:text-sm font-bold font-mono text-slate-900 dark:text-slate-100 print:text-black m-0">
              {PERSONAL_INFO.certification.title}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 print:text-slate-600 mt-0.5 m-0 font-mono">
              {PERSONAL_INFO.certification.issuer}
            </p>
          </div>
        </section>

        {/* Technical Skills */}
        <section>
          <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-1 mb-2 print:text-black print:border-slate-200">
            Technical Proficiencies
          </h2>
          <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed print:text-slate-800">
            <p className="m-0">
              <strong className="text-slate-900 dark:text-white font-mono font-semibold print:text-black">Frontend:</strong> JavaScript (ES6+), TypeScript, React.js, Next.js (14/15), HTML5, CSS3, Tailwind CSS, Bootstrap 5, Material UI, Redux Toolkit, Zustand, Responsive Design
            </p>
            <p className="m-0">
              <strong className="text-slate-900 dark:text-white font-mono font-semibold print:text-black">Backend:</strong> Node.js, Express.js, RESTful API Design, WebSockets, Socket.io (Live Multi-Monitor Streaming & Chat), JWT Authentication, RBAC (Role-Based Access Control), Zod Schema Validation
            </p>
            <p className="m-0">
              <strong className="text-slate-900 dark:text-white font-mono font-semibold print:text-black">Databases & Caching:</strong> MongoDB, Mongoose ODM, PostgreSQL, Prisma ORM, Redis (In-Memory Caching & Session Sync), Query Optimization, Compound Indexing
            </p>
            <p className="m-0">
              <strong className="text-slate-900 dark:text-white font-mono font-semibold print:text-black">DevOps & Cloud:</strong> Git, GitHub, Docker, Postman, AWS (S3, EC2 Basics), Vercel, Render, Firebase Hosting & DB, Linux environment
            </p>
            <p className="m-0">
              <strong className="text-slate-900 dark:text-white font-mono font-semibold print:text-black">Languages & CS:</strong> JavaScript, TypeScript, Java, Data Structures & Algorithms, Object-Oriented Programming (OOP), Database Normalization
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}
