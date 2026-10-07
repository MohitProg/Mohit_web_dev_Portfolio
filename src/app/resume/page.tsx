'use client';

import React from 'react';
import { PERSONAL_INFO, EMPLOYMENT_RECORDS, PROJECT_CASE_FILES } from '@/data/portfolioData';
import { Mail, Phone, MapPin, Globe, ArrowLeft, Printer, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#f8f8f6] text-[#111111] py-8 px-4 sm:px-6 lg:px-8 print:bg-white print:p-0">
      {/* Top action bar (hidden on print) */}
      <div className="max-w-3xl mx-auto mb-6 flex items-center justify-between print:hidden font-mono text-xs">
        <Link
          href="/"
          className="retro-btn"
        >
          [ &larr; Back to Home ]
        </Link>

        <button
          onClick={handlePrint}
          className="retro-btn"
        >
          [ Print / Save as PDF ]
        </button>
      </div>

      {/* Resume Document Paper */}
      <div className="max-w-3xl mx-auto bg-white border border-[#333333] p-8 sm:p-10 shadow-xs print:border-none print:shadow-none print:p-0">

        
        {/* Header */}
        <header className="border-b border-slate-300 pb-5 mb-5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {PERSONAL_INFO.name}
          </h1>
          <p className="text-sm font-semibold text-blue-700 mt-0.5">
            {PERSONAL_INFO.title}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 mt-2.5 font-mono">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              {PERSONAL_INFO.location}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-slate-500" />
              {PERSONAL_INFO.phone}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-slate-500" />
              {PERSONAL_INFO.email}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              webtechversion2.web.app
            </span>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="mb-5">
          <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2">
            Professional Summary
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Full Stack (MERN) Developer with 1.5+ years of hands-on production experience building scalable web applications and enterprise systems. Assistant Software Developer at Optimize Innovation — engineered real-time multi-monitor Live Stream and Screen Video Recording modules for an enterprise Employee Management platform. BCA graduate from Amity University.
          </p>
        </section>

        {/* Work Experience */}
        <section className="mb-5">
          <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-3">
            Work Experience
          </h2>
          <div className="space-y-4">
            {EMPLOYMENT_RECORDS.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-sm font-bold text-slate-900">
                  <span>
                    {exp.role} <span className="font-normal text-slate-600">| {exp.company}, {exp.location}</span>
                  </span>
                  <span className="font-mono text-xs text-slate-500 font-medium">{exp.period}</span>
                </div>
                <ul className="list-disc list-inside mt-1.5 space-y-1 text-xs text-slate-700 leading-relaxed">
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="mb-5">
          <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-3">
            Key Projects
          </h2>
          <div className="space-y-3.5">
            {PROJECT_CASE_FILES.map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-sm font-bold text-slate-900">
                  <span>
                    {proj.title} <span className="font-normal text-xs text-slate-500 font-mono">({proj.techStack.slice(0, 4).join(', ')})</span>
                  </span>
                  {proj.liveUrl && (
                    <span className="font-mono text-xs text-blue-700">
                      {proj.liveUrl.replace('https://', '')}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-700 leading-relaxed">
                  {proj.problem}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certification */}
        <section className="mb-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2">
              Education
            </h2>
            <p className="text-xs sm:text-sm font-bold text-slate-900">
              {PERSONAL_INFO.education.degree}
            </p>
            <p className="text-xs text-slate-600">
              {PERSONAL_INFO.education.institution} • {PERSONAL_INFO.education.status}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2">
              Certifications
            </h2>
            <p className="text-xs sm:text-sm font-bold text-slate-900">
              {PERSONAL_INFO.certification.title} ({PERSONAL_INFO.certification.issuer})
            </p>
          </div>
        </section>

        {/* Technical Skills */}
        <section>
          <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2">
            Technical Proficiencies
          </h2>
          <div className="space-y-1 text-xs text-slate-700 leading-relaxed">
            <p>
              <strong className="text-slate-900 font-semibold">Frontend:</strong> React.js, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS, Bootstrap, Material UI, HTML5, CSS3
            </p>
            <p>
              <strong className="text-slate-900 font-semibold">Backend:</strong> Node.js, Express.js, MongoDB, Mongoose ODM, PostgreSQL, RESTful API Design, WebSockets, Socket.io
            </p>
            <p>
              <strong className="text-slate-900 font-semibold">State & Data:</strong> Redux Toolkit, Zustand, TanStack Query, Zod Validation, React Hook Form
            </p>
            <p>
              <strong className="text-slate-900 font-semibold">DevOps & Cloud:</strong> Git, GitHub, Docker, AWS, Postman, Vercel, Firebase Hosting
            </p>
            <p>
              <strong className="text-slate-900 font-semibold">Programming Languages:</strong> JavaScript, TypeScript, Java, Python, C
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}
