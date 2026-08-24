'use client';

import React from 'react';
import { PERSONAL_INFO, EXPERIENCES, PROJECTS, SKILL_CATEGORIES } from '@/data/portfolioData';
import { Mail, Phone, MapPin, Globe, ArrowLeft, Printer, Download } from 'lucide-react';
import Link from 'next/link';

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8 print:bg-white print:text-black print:p-0">
      {/* Top action bar (hidden on print) */}
      <div className="max-w-4xl mx-auto mb-6 flex items-center justify-between print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-medium shadow-md hover:from-blue-500 hover:to-cyan-400 cursor-pointer transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / Save as PDF
          </button>
        </div>
      </div>

      {/* Resume Document Paper */}
      <div className="max-w-4xl mx-auto bg-[#0d1322] border border-surface-border rounded-2xl p-8 sm:p-12 shadow-2xl print:bg-white print:text-black print:border-none print:shadow-none print:p-6 print:rounded-none">
        {/* Header */}
        <header className="border-b border-surface-border print:border-slate-300 pb-6 mb-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white print:text-black">
            {PERSONAL_INFO.name.toUpperCase()}
          </h1>
          <p className="text-base font-semibold text-cyan-400 print:text-blue-700 mt-1">
            {PERSONAL_INFO.title}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-300 print:text-slate-700 mt-3 font-mono">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-cyan-400 print:text-slate-800" />
              {PERSONAL_INFO.location}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-cyan-400 print:text-slate-800" />
              {PERSONAL_INFO.phone}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-cyan-400 print:text-slate-800" />
              {PERSONAL_INFO.email}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-cyan-400 print:text-slate-800" />
              webtechversion2.web.app (Blog)
            </span>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="mb-6">
          <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 print:text-blue-800 font-bold mb-2">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 print:text-slate-800 leading-relaxed">
            Certified Full Stack (MERN) Developer with 1+ year of professional experience building scalable web applications and enterprise-grade software. Assistant Software Developer at Optimize Innovation — built a multi-monitor Live Stream and Video Recording system for an advanced Employee Management platform. BCA graduate from Amity University.
          </p>
        </section>

        {/* Work Experience */}
        <section className="mb-6">
          <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 print:text-blue-800 font-bold mb-3">
            WORK EXPERIENCE
          </h2>
          <div className="space-y-4">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm font-semibold text-white print:text-black">
                  <span>
                    {exp.role} — <span className="text-cyan-300 print:text-slate-800 font-normal">{exp.company}, {exp.location}</span>
                  </span>
                  <span className="font-mono text-xs text-slate-400 print:text-slate-600">{exp.period}</span>
                </div>
                <ul className="list-disc list-inside mt-2 space-y-1 text-xs text-slate-300 print:text-slate-800 leading-relaxed">
                  {exp.description.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mb-6">
          <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 print:text-blue-800 font-bold mb-3">
            PROJECTS
          </h2>
          <div className="space-y-4">
            {PROJECTS.map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm font-semibold text-white print:text-black">
                  <span>
                    {proj.title} <span className="font-normal text-xs text-slate-400 print:text-slate-600">| {proj.techStack.slice(0, 4).join(', ')}</span>
                  </span>
                  {proj.liveUrl && (
                    <span className="font-mono text-xs text-cyan-400 print:text-blue-700">
                      {proj.liveUrl.replace('https://', '')}
                    </span>
                  )}
                </div>
                <ul className="list-disc list-inside mt-1.5 space-y-1 text-xs text-slate-300 print:text-slate-800 leading-relaxed">
                  {proj.description.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <section className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 print:text-blue-800 font-bold mb-2">
              EDUCATION
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-white print:text-black">
              {PERSONAL_INFO.education.degree}
            </p>
            <p className="text-xs text-slate-400 print:text-slate-600">
              {PERSONAL_INFO.education.institution} | {PERSONAL_INFO.education.status}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 print:text-blue-800 font-bold mb-2">
              CERTIFICATIONS
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-white print:text-black">
              • {PERSONAL_INFO.certification}
            </p>
          </div>
        </section>

        {/* Technical Skills */}
        <section>
          <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 print:text-blue-800 font-bold mb-2">
            TECHNICAL SKILLS
          </h2>
          <div className="space-y-1.5 text-xs text-slate-300 print:text-slate-800 leading-relaxed">
            <p>
              <strong className="text-white print:text-black font-semibold">Frontend:</strong> React.js, Next.js, TypeScript, Tailwind CSS, Bootstrap, Material UI, HTML5, CSS3
            </p>
            <p>
              <strong className="text-white print:text-black font-semibold">Backend:</strong> Node.js, Express.js, MongoDB, Mongoose, PostgreSQL
            </p>
            <p>
              <strong className="text-white print:text-black font-semibold">State Mgmt:</strong> Redux Toolkit, Zustand, TanStack Query
            </p>
            <p>
              <strong className="text-white print:text-black font-semibold">Validation:</strong> Zod, React Hook Form
            </p>
            <p>
              <strong className="text-white print:text-black font-semibold">Real-Time / APIs:</strong> Socket.io, WebSockets, RESTful APIs, OAuth, Postman, Firebase
            </p>
            <p>
              <strong className="text-white print:text-black font-semibold">Version Control:</strong> Git, GitHub, CI/CD
            </p>
            <p>
              <strong className="text-white print:text-black font-semibold">Cloud & Deployment:</strong> AWS, Docker, Render, Vercel, Firebase Hosting
            </p>
            <p>
              <strong className="text-white print:text-black font-semibold">Languages:</strong> JavaScript, Java, C, Python
            </p>
            <p>
              <strong className="text-white print:text-black font-semibold">Soft Skills:</strong> Communication, Team Collaboration, Problem Solving
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
