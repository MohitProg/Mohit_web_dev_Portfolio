"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Printer,
} from "lucide-react";
import {
  EMPLOYMENT_RECORDS,
  PERSONAL_INFO,
  PROJECT_CASE_FILES,
} from "@/data/portfolioData";

const SKILL_ROWS: { label: string; value: string }[] = [
  {
    label: "Languages",
    value: "JavaScript (ES6+), TypeScript, Python, Java, SQL",
  },
  {
    label: "Frontend",
    value:
      "React.js, Next.js (App Router), Tailwind CSS, shadcn/ui, HTML5, CSS3, responsive UI",
  },
  {
    label: "Backend & APIs",
    value:
      "Node.js, Express.js, REST APIs, FastAPI, Prisma ORM, JWT, OAuth, SMTP workflows",
  },
  {
    label: "Databases & Caching",
    value: "PostgreSQL, MongoDB, MySQL, Redis, BullMQ background queues",
  },
  {
    label: "Real-Time & Cloud",
    value:
      "WebSockets, Socket.IO, Janus WebRTC, AWS S3, Cloudinary, Docker, Firebase, Git, ESLint",
  },
  {
    label: "AI Integration",
    value:
      "Gemini API, prompt design, structured JSON responses, AI-assisted workflows",
  },
];

const PROJECT_BULLETS: Record<string, string[]> = {
  "ai-resume-builder": [
    "Built a MERN + TypeScript application with Gemini API resume generation, ATS scoring, multiple templates, PDF export, and Cloudinary media handling.",
    "Structured Express.js REST endpoints and typed resume state so template switching, live preview, and PDF rendering stay consistent.",
  ],
  "ai-social-media-app": [
    "Engineered a full-stack social platform with PostgreSQL and Prisma for relational graphs, Redis caching for fast reads, and BullMQ for background jobs.",
    "Implemented secure authentication, posts, comments, likes, saved posts, follow relationships, and real-time updates with a responsive TypeScript UI.",
  ],
  "webtech-blog-webapp": [
    "Developed a MERN blogging platform with complete post CRUD, likes, comments, saved posts, search, and category filtering.",
    "Implemented OTP-verified registration and login flows with responsive reading layouts.",
  ],
};

const SECTION_TITLE_CLASS =
  "text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-[#2B4E3A] border-b border-[#d7d8d0] pb-1.5 mb-3 flex items-center gap-2";

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  const portfolioHost = PERSONAL_INFO.liveSiteUrl
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");

  return (
    <div className="min-h-screen bg-canvas text-ink py-6 px-3 sm:px-6 lg:px-8 font-sans print:bg-white print:p-0 print:text-black">
      {/* =========================================================================
          TOP ACTION BAR (Hidden on Print)
          ========================================================================= */}
      <nav
        aria-label="Resume toolbar"
        className="max-w-4xl mx-auto mb-6 bg-surface border border-edge rounded-xl shadow-xs p-3.5 print:hidden"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-ink-muted hover:text-ink bg-canvas border border-edge hover:border-brand rounded-lg transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Portfolio</span>
            </Link>
            <span className="font-mono text-[11px] uppercase tracking-wider text-brand font-semibold">
              Resume · {PERSONAL_INFO.name}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-ink bg-canvas border border-edge hover:border-brand rounded-lg transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-brand" />
              <span>Email</span>
            </a>
            <button
              onClick={handlePrint}
              type="button"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-mono font-semibold text-surface bg-brand hover:bg-brand-hover rounded-lg shadow-xs transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        <div className="mt-2.5 pt-2 border-t border-edge flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] text-ink-muted font-mono">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            ATS-friendly headings · Print-ready A4 layout
          </span>
          <span className="hidden sm:inline text-[10px] opacity-75">
            Tip: Choose &ldquo;Save as PDF&rdquo; in the print dialog
          </span>
        </div>
      </nav>

      {/* =========================================================================
          RESUME DOCUMENT
          ========================================================================= */}
      <main
        id="resume-document"
        className="max-w-4xl mx-auto bg-white text-[#17201a] shadow-xl rounded-xl border border-[#cfcabb] p-8 sm:p-11 lg:p-14 mb-12 print:shadow-none print:border-0 print:p-0 print:m-0 print:rounded-none print:max-w-none print:w-full"
        style={{ color: "#17201a", backgroundColor: "#ffffff" }}
      >
        {/* 1. HEADER */}
        <header className="border-b-2 border-[#2B4E3A] pb-5 mb-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="flex-1 space-y-1.5">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#142019] leading-none">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-[#2B4E3A]">
                Full Stack Developer
              </p>
              <p className="text-[11px] sm:text-xs text-[#5a625b] font-medium">
                React.js · Next.js · Node.js · PostgreSQL · Prisma
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs text-[#424a43] pt-1.5 font-medium">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#2B4E3A]" />
                  <span>{PERSONAL_INFO.location}</span>
                </span>
                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/[^0-9+]/g, "")}`}
                  className="inline-flex items-center gap-1 hover:text-[#2B4E3A] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#2B4E3A]" />
                  <span>{PERSONAL_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-1 hover:text-[#2B4E3A] transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-[#2B4E3A]" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#2B4E3A] transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-[#2B4E3A]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#2B4E3A] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#2B4E3A]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PERSONAL_INFO.liveSiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#2B4E3A] font-semibold hover:underline"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{portfolioHost}</span>
                </a>
              </div>
            </div>

            {/* Profile Portrait */}
            <div className="shrink-0 print:block">
              <div className="w-20 h-20 sm:w-24 sm:h-24 overflow-hidden rounded-xl border-2 border-[#d8ddd8] bg-[#f2f4f1] shadow-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PERSONAL_INFO.portraitImage}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </header>

        {/* 2. PROFESSIONAL SUMMARY */}
        <section className="mb-5 print:break-inside-avoid">
          <h2 className={SECTION_TITLE_CLASS}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2B4E3A]" />
            <span>Professional Summary</span>
          </h2>
          <p className="text-xs sm:text-[13px] text-[#343b35] leading-relaxed">
            {PERSONAL_INFO.professionalSummary}
          </p>
        </section>

        {/* 3. TECHNICAL SKILLS */}
        <section className="mb-5 print:break-inside-avoid">
          <h2 className={SECTION_TITLE_CLASS}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2B4E3A]" />
            <span>Technical Skills</span>
          </h2>
          <div className="space-y-1.5 text-xs sm:text-[12.5px] text-[#343b35] leading-relaxed">
            {SKILL_ROWS.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-0.5 sm:gap-3"
              >
                <span className="font-bold text-[#142019]">{row.label}</span>
                <span>{row.value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 4. PROFESSIONAL EXPERIENCE */}
        <section className="mb-5">
          <h2 className={SECTION_TITLE_CLASS}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2B4E3A]" />
            <span>Professional Experience</span>
          </h2>

          <div className="space-y-4">
            {EMPLOYMENT_RECORDS.map((exp) => (
              <article key={exp.id} className="print:break-inside-avoid">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <h3 className="text-[13px] sm:text-sm font-bold text-[#142019]">
                      {exp.role}
                    </h3>
                    <span className="text-[#a3a8a0]">|</span>
                    <span className="text-[13px] sm:text-sm font-semibold text-[#2B4E3A]">
                      {exp.company}
                    </span>
                    <span className="text-[11px] text-[#5a625b]">
                      ({exp.location})
                    </span>
                  </div>
                  <span className="text-[11px] sm:text-xs text-[#4c544d] font-mono whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                <ul className="list-disc list-outside ml-4 mt-1.5 space-y-1 text-xs sm:text-[12.5px] text-[#343b35] leading-relaxed">
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>

                <p className="mt-1.5 text-[11px] text-[#5a625b]">
                  <span className="font-semibold text-[#2B4E3A]">
                    Technologies:{" "}
                  </span>
                  {exp.techUsed.join(", ")}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 5. PROJECTS */}
        <section className="mb-5">
          <h2 className={SECTION_TITLE_CLASS}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2B4E3A]" />
            <span>Selected Projects</span>
          </h2>

          <div className="space-y-3.5">
            {PROJECT_CASE_FILES.map((project) => {
              const bullets =
                PROJECT_BULLETS[project.id] || project.features.slice(0, 2);
              return (
                <article
                  key={project.id}
                  className="print:break-inside-avoid"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="text-[13px] sm:text-sm font-bold text-[#142019]">
                      {project.title}
                    </h3>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-[#2B4E3A] font-semibold hover:underline"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3 h-3 print:hidden" />
                      </a>
                    )}
                  </div>
                  <p className="text-[11px] text-[#5a625b] font-medium">
                    {project.techStack.join(" · ")}
                  </p>
                  <ul className="list-disc list-outside ml-4 mt-1 space-y-0.5 text-xs sm:text-[12.5px] text-[#343b35] leading-relaxed">
                    {bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* 6. EDUCATION & CERTIFICATIONS */}
        <section className="print:break-inside-avoid">
          <h2 className={SECTION_TITLE_CLASS}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2B4E3A]" />
            <span>Education &amp; Certifications</span>
          </h2>

          <div className="space-y-2 text-xs sm:text-[12.5px]">
            {PERSONAL_INFO.education.map((edu) => (
              <div
                key={edu.degree}
                className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5"
              >
                <div>
                  <span className="font-bold text-[#142019]">
                    {edu.degree}
                  </span>
                  <span className="text-[#5a625b]">
                    {" "}
                    — {edu.institution}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#4c544d] whitespace-nowrap">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
