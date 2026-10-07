'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitted(true);
    const mailtoSubject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:mohit.sharma327043@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  return (
    <div className="max-w-3xl mx-auto bg-white border border-[#333333] p-6 sm:p-10 shadow-xs text-[#111111]">
      
      {/* Top Header */}
      <header className="border-b border-[#333333] pb-4 mb-4">
        <h1 className="text-2xl sm:text-3xl font-mono font-bold tracking-tight text-black m-0">
          MOHIT SHARMA
        </h1>
        <p className="font-mono text-sm text-[#444444] mt-1 mb-0 font-bold">
          Full Stack MERN Developer • Assistant Software Developer
        </p>
      </header>

      {/* Navigation Menu */}
      <nav className="retro-nav">
        <a href="#home">[ HOME ]</a>
        <a href="#about">[ ABOUT ]</a>
        <a href="#skills">[ SKILLS ]</a>
        <a href="#projects">[ PROJECTS ]</a>
        <a href="#experience">[ EXPERIENCE ]</a>
        <a href="#journey">[ JOURNEY ]</a>
        <a href="#contact">[ CONTACT ]</a>
        <Link href="/resume">[ RESUME / CV ]</Link>
      </nav>

      {/* HOME / INTRO SECTION */}
      <section id="home" className="mb-8">
        <div className="retro-box-subtle">
          <p className="text-base font-semibold m-0 text-black">
            “I’m a Full Stack Developer focused on building practical web applications using modern JavaScript technologies.”
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm font-mono my-4 p-3 border border-[#cccccc] bg-[#fafaf8]">
          <div>
            <strong>• Location:</strong> Delhi, India
          </div>
          <div>
            <strong>• Experience:</strong> 1.5+ Years (Production)
          </div>
          <div>
            <strong>• Current Role:</strong> Assistant Software Developer
          </div>
          <div>
            <strong>• Company:</strong> Optimize Innovation
          </div>
          <div>
            <strong>• Primary Stack:</strong> MERN + TypeScript
          </div>
          <div>
            <strong>• Education:</strong> BCA, Amity University (2024)
          </div>
          <div className="sm:col-span-2">
            <strong>• Status:</strong> Open to Software Engineering Roles & Opportunities
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono pt-1">
          <a href="#contact" className="retro-btn">[ Get in Touch ]</a>
          <a href="#projects" className="retro-btn">[ View Projects ]</a>
          <Link href="/resume" className="retro-btn">[ Printable Resume ]</Link>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="retro-btn">[ GitHub Profile ]</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="retro-btn">[ LinkedIn Profile ]</a>
        </div>
      </section>

      <hr />

      {/* ABOUT ME */}
      <section id="about" className="mb-8">
        <h2>ABOUT ME</h2>
        <p>
          Hello! My name is <strong>Mohit Sharma</strong>. I am a Full Stack Developer based in Delhi, India. I hold a Bachelor of Computer Applications (BCA) degree from Amity University and have 1.5+ years of professional software engineering experience.
        </p>
        <p>
          Currently, I work as an <strong>Assistant Software Developer at Optimize Innovation</strong>. In my day-to-day work, I build real-time streaming modules, multi-monitor video capture pipelines, and scalable administrative features for an enterprise Employee Management platform. Prior to this, I completed a frontend engineering internship at <strong>iDESIGN.market</strong>, where I optimized React interfaces and helped increase user session engagement by 25%.
        </p>
        <p>
          I enjoy building software from end to end — from designing clean MongoDB schemas and writing robust Node.js/Express APIs to crafting responsive, accessible user interfaces in React and Next.js. I am particularly interested in real-time WebSockets, low-latency streaming, and clean architectural design.
        </p>
        <p>
          <strong>Currently learning & focusing on:</strong> Deepening my understanding of Data Structures & Algorithms, Scalable System Design, Redis caching strategies, and distributed microservices.
        </p>
        <p>
          <strong>My Career Goal:</strong> To work with a collaborative, high-standard engineering team on challenging software problems, building systems that scale and deliver real value.
        </p>
      </section>

      <hr />

      {/* TECHNICAL SKILLS */}
      <section id="skills" className="mb-8">
        <h2>TECHNICAL SKILLS</h2>
        <p className="text-sm text-[#555555] mb-4">
          A categorized inventory of technologies, tools, and languages I use regularly in production:
        </p>

        <div className="space-y-4 text-sm">
          
          <div className="p-3 border border-[#dddddd] bg-[#fafaf8]">
            <h3 className="font-mono text-xs font-bold text-black uppercase m-0 mb-1">
              Frontend Development:
            </h3>
            <p className="m-0">
              JavaScript (ES6+), TypeScript, React.js, Next.js (14/15), HTML5, CSS3, Tailwind CSS, Bootstrap 5, Material UI, Redux Toolkit, Zustand, Responsive Design.
            </p>
          </div>

          <div className="p-3 border border-[#dddddd] bg-[#fafaf8]">
            <h3 className="font-mono text-xs font-bold text-black uppercase m-0 mb-1">
              Backend & Real-Time Logic:
            </h3>
            <p className="m-0">
              Node.js, Express.js, RESTful API Design, WebSockets, Socket.io (Live Multi-Monitor Streaming & Chat), JWT Authentication, RBAC (Role-Based Access Control), Zod Schema Validation.
            </p>
          </div>

          <div className="p-3 border border-[#dddddd] bg-[#fafaf8]">
            <h3 className="font-mono text-xs font-bold text-black uppercase m-0 mb-1">
              Databases & Caching:
            </h3>
            <p className="m-0">
              MongoDB, Mongoose ODM, PostgreSQL, Prisma ORM, Redis (In-Memory Caching & Session Sync), Query Optimization, Compound Indexing.
            </p>
          </div>

          <div className="p-3 border border-[#dddddd] bg-[#fafaf8]">
            <h3 className="font-mono text-xs font-bold text-black uppercase m-0 mb-1">
              DevOps, Tools & Infrastructure:
            </h3>
            <p className="m-0">
              Git, GitHub, Docker, Postman, AWS (S3, EC2 Basics), Vercel, Render, Firebase Hosting & DB, Nginx basics, Linux environment.
            </p>
          </div>

          <div className="p-3 border border-[#dddddd] bg-[#fafaf8]">
            <h3 className="font-mono text-xs font-bold text-black uppercase m-0 mb-1">
              Languages & CS Fundamentals:
            </h3>
            <p className="m-0">
              JavaScript, TypeScript, Java, Python, C, Data Structures & Algorithms, Object-Oriented Programming (OOP), Database Normalization.
            </p>
          </div>

        </div>
      </section>

      <hr />

      {/* PROFESSIONAL EXPERIENCE */}
      <section id="experience" className="mb-8">
        <h2>WORK EXPERIENCE</h2>
        <div className="space-y-6">

          {/* Job 1 */}
          <div className="border-l-2 border-[#333333] pl-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <h3 className="font-mono text-sm font-bold text-black m-0">
                Assistant Software Developer
              </h3>
              <span className="font-mono text-xs text-[#555555]">
                Sep 2025 — Present
              </span>
            </div>
            <p className="font-mono text-xs text-[#444444] mt-0.5 mb-2 font-semibold">
              Optimize Innovation • Delhi, India (Full-time)
            </p>
            <ul className="list-disc list-outside ml-4 space-y-1 text-sm text-[#222222]">
              <li>
                Architected and implemented a low-latency <strong>Live Streaming module</strong> enabling real-time streaming from multiple workstation displays concurrently inside an enterprise Employee Management platform.
              </li>
              <li>
                Engineered an independent <strong>Multi-Screen Video Recording pipeline</strong> to capture, encode, and securely store multi-monitor employee activity without degrading client system performance.
              </li>
              <li>
                Built real-time WebSockets and REST APIs for bi-directional data synchronization, live notifications, and granular employee activity logs.
              </li>
              <li>
                Optimized MongoDB schema indexing strategies to reliably process high-frequency activity event logs.
              </li>
            </ul>
            <p className="font-mono text-xs text-[#555555] mt-2 mb-0">
              <strong>Tech:</strong> React.js, Node.js, Express.js, WebSockets, Socket.io, MongoDB, Redux Toolkit, REST APIs
            </p>
          </div>

          {/* Job 2 */}
          <div className="border-l-2 border-[#888888] pl-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <h3 className="font-mono text-sm font-bold text-black m-0">
                Assistant Software Developer Intern
              </h3>
              <span className="font-mono text-xs text-[#555555]">
                Apr 2025 — Sep 2025
              </span>
            </div>
            <p className="font-mono text-xs text-[#444444] mt-0.5 mb-2 font-semibold">
              Optimize Innovation • Delhi, India (Internship)
            </p>
            <ul className="list-disc list-outside ml-4 space-y-1 text-sm text-[#222222]">
              <li>
                Developed reusable, high-performance UI components and backend REST endpoints for the Employee Management platform.
              </li>
              <li>
                Implemented client-side caching, optimistic state updates, and robust error boundaries across administrative dashboard screens.
              </li>
              <li>
                Collaborated with senior engineers on code reviews, Git workflows, and API specifications.
              </li>
            </ul>
            <p className="font-mono text-xs text-[#555555] mt-2 mb-0">
              <strong>Tech:</strong> React.js, Node.js, Express.js, MongoDB, Tailwind CSS, Git
            </p>
          </div>

          {/* Job 3 */}
          <div className="border-l-2 border-[#888888] pl-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <h3 className="font-mono text-sm font-bold text-black m-0">
                Frontend Developer Intern
              </h3>
              <span className="font-mono text-xs text-[#555555]">
                Apr 2024 — Jul 2024
              </span>
            </div>
            <p className="font-mono text-xs text-[#444444] mt-0.5 mb-2 font-semibold">
              iDESIGN.market • Gurugram, India (Internship)
            </p>
            <ul className="list-disc list-outside ml-4 space-y-1 text-sm text-[#222222]">
              <li>
                Built responsive, interactive React.js interfaces that <strong>increased user session engagement by 25%</strong>.
              </li>
              <li>
                Integrated RESTful API services with client-side caching, optimistic UI updates, and role-based route guards.
              </li>
              <li>
                Contributed to a collaborative social platform with secure JWT-based authentication flows.
              </li>
            </ul>
            <p className="font-mono text-xs text-[#555555] mt-2 mb-0">
              <strong>Tech:</strong> React.js, Tailwind CSS, JavaScript (ES6+), REST APIs, JWT Auth, Redux
            </p>
          </div>

        </div>
      </section>

      <hr />

      {/* SELECTED PROJECTS */}
      <section id="projects" className="mb-8">
        <h2>SELECTED PROJECTS</h2>
        <p className="text-sm text-[#555555] mb-4">
          A list of full-stack projects and production systems I have built:
        </p>

        <div className="space-y-6">

          {/* Project 1 */}
          <div className="p-4 border border-[#cccccc] bg-[#fafaf8]">
            <h3 className="font-mono text-base font-bold text-black m-0">
              1. AI Resume Builder & Application Tracker
            </h3>
            <p className="text-sm text-[#222222] my-2">
              A full-featured SaaS web application that analyzes job descriptions, provides keyword matching suggestions to maximize ATS scores, generates print-ready dynamic PDFs, and tracks job applications via an interactive drag-and-drop Kanban board.
            </p>
            <p className="font-mono text-xs text-[#444444] my-2">
              <strong>Tech:</strong> Next.js (App Router), React.js, TypeScript, Node.js, Tailwind CSS, AI Keyword Evaluation, Vercel
            </p>
            <div className="flex gap-3 text-xs font-mono pt-1">
              <a href="https://ai-resume-builder-omega-ochre.vercel.app" target="_blank" rel="noreferrer" className="retro-btn">
                [ Live Demo ]
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="retro-btn">
                [ GitHub ]
              </a>
            </div>
          </div>

          {/* Project 2 */}
          <div className="p-4 border border-[#cccccc] bg-[#fafaf8]">
            <h3 className="font-mono text-base font-bold text-black m-0">
              2. Real-Time Developer Social Network
            </h3>
            <p className="text-sm text-[#222222] my-2">
              A scalable community web platform featuring real-time feed updates and notifications via Socket.io, direct messaging, stateless JWT authentication with token rotation, optimistic UI state rendering, and nested interactive comment trees.
            </p>
            <p className="font-mono text-xs text-[#444444] my-2">
              <strong>Tech:</strong> React.js, Node.js, Express.js, MongoDB, Socket.io, Tailwind CSS, Firebase
            </p>
            <div className="flex gap-3 text-xs font-mono pt-1">
              <a href="https://socialmedia-cbf5f.web.app" target="_blank" rel="noreferrer" className="retro-btn">
                [ Live Demo ]
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="retro-btn">
                [ GitHub ]
              </a>
            </div>
          </div>

          {/* Project 3 */}
          <div className="p-4 border border-[#cccccc] bg-[#fafaf8]">
            <h3 className="font-mono text-base font-bold text-black m-0">
              3. Enterprise Employee, IT & Live Stream Suite
            </h3>
            <p className="text-sm text-[#222222] my-2">
              An enterprise platform module that performs concurrent multi-monitor desktop live streaming and independent screen video recording. Includes role-based leave approvals, granular activity logging, and administrative oversight dashboards.
            </p>
            <p className="font-mono text-xs text-[#444444] my-2">
              <strong>Tech:</strong> React.js, Node.js, Express.js, WebSockets, Socket.io, MongoDB, Redux Toolkit, REST APIs
            </p>
            <div className="flex gap-3 text-xs font-mono pt-1">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="retro-btn">
                [ GitHub Repository ]
              </a>
            </div>
          </div>

          {/* Project 4 */}
          <div className="p-4 border border-[#cccccc] bg-[#fafaf8]">
            <h3 className="font-mono text-base font-bold text-black m-0">
              4. Enterprise Publication & OTP Auth Portal
            </h3>
            <p className="text-sm text-[#222222] my-2">
              A secure publishing portal featuring passwordless two-factor OTP verification for author logins, a full Markdown content editor, automated subscriber email broadcast queues, and SEO-optimized dynamic metadata.
            </p>
            <p className="font-mono text-xs text-[#444444] my-2">
              <strong>Tech:</strong> React.js, Node.js, Express.js, MongoDB, Mongoose, Nodemailer, Tailwind CSS
            </p>
            <div className="flex gap-3 text-xs font-mono pt-1">
              <a href="https://webtechversion2.web.app" target="_blank" rel="noreferrer" className="retro-btn">
                [ Live Demo ]
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="retro-btn">
                [ GitHub ]
              </a>
            </div>
          </div>

          {/* Project 5 */}
          <div className="p-4 border border-[#cccccc] bg-[#fafaf8]">
            <h3 className="font-mono text-base font-bold text-black m-0">
              5. Productivity & Habit Analytics Engine
            </h3>
            <p className="text-sm text-[#222222] my-2">
              A goal-tracking web application featuring daily streak computation algorithms, interactive completion heatmaps, category tagging, and persistent analytics tracking.
            </p>
            <p className="font-mono text-xs text-[#444444] my-2">
              <strong>Tech:</strong> React.js, Node.js, Express.js, MongoDB, Tailwind CSS, Chart.js
            </p>
            <div className="flex gap-3 text-xs font-mono pt-1">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="retro-btn">
                [ GitHub Repository ]
              </a>
            </div>
          </div>

        </div>
      </section>

      <hr />

      {/* DEVELOPER JOURNEY */}
      <section id="journey" className="mb-8">
        <h2>DEVELOPER JOURNEY</h2>
        <p className="text-sm text-[#555555] mb-4">
          A chronological summary of my programming progression:
        </p>

        <div className="space-y-3 font-mono text-sm">
          <div className="p-2.5 border-b border-[#eeeeee]">
            <strong>2021 — 2024:</strong> BCA Degree at Amity University, Delhi. Built strong computer science fundamentals: Data Structures, OOP, C, Java, Python, and Relational Databases.
          </div>
          <div className="p-2.5 border-b border-[#eeeeee]">
            <strong>2023 — 2024:</strong> Full Stack Web Development mastery. Deep dive into React.js, Node.js, Express, MongoDB, RESTful APIs, and Tailwind CSS.
          </div>
          <div className="p-2.5 border-b border-[#eeeeee]">
            <strong>2024:</strong> Frontend Developer Internship at iDESIGN.market. Built high-traffic React interfaces, integrated JWT auth, and increased user session engagement by +25%.
          </div>
          <div className="p-2.5 border-b border-[#eeeeee]">
            <strong>2025 — Present:</strong> Assistant Software Developer at Optimize Innovation. Built production multi-monitor live streaming engines, multi-screen video recording, and high-concurrency activity logging systems.
          </div>
          <div className="p-2.5">
            <strong>2026 (Current):</strong> Actively learning advanced System Design, distributed architectures, Next.js 15, and competitive problem-solving in DSA.
          </div>
        </div>
      </section>

      <hr />

      {/* CONTACT */}
      <section id="contact" className="mb-8">
        <h2>CONTACT ME</h2>
        <p>
          I am currently open to full-time Software Engineer (Full Stack / MERN / Frontend / Backend) roles and high-impact software projects. Feel free to reach out directly:
        </p>

        <div className="p-3 border border-[#cccccc] bg-[#fafaf8] font-mono text-sm space-y-1.5 my-4">
          <div>
            <strong>• Email:</strong>{' '}
            <a href="mailto:mohit.sharma327043@gmail.com">mohit.sharma327043@gmail.com</a>
          </div>
          <div>
            <strong>• Phone:</strong>{' '}
            <a href="tel:+919625184227">+91-9625184227</a>
          </div>
          <div>
            <strong>• Location:</strong> Delhi, India
          </div>
          <div>
            <strong>• GitHub:</strong>{' '}
            <a href="https://github.com" target="_blank" rel="noreferrer">github.com</a>
          </div>
          <div>
            <strong>• LinkedIn:</strong>{' '}
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">linkedin.com</a>
          </div>
          <div>
            <strong>• Tech Blog:</strong>{' '}
            <a href="https://webtechversion2.web.app" target="_blank" rel="noreferrer">webtechversion2.web.app</a>
          </div>
        </div>

        {/* Contact Form */}
        <fieldset className="retro-fieldset mt-6">
          <legend className="retro-legend">Send a Message</legend>
          
          <form onSubmit={handleSubmit} className="space-y-3 text-sm">
            <div>
              <label className="block font-mono text-xs font-bold mb-1">
                Your Name:
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-2 border border-[#767676] bg-[#ffffff] font-mono text-xs text-black"
                placeholder="e.g. John Doe"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-bold mb-1">
                Your Email:
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-2 border border-[#767676] bg-[#ffffff] font-mono text-xs text-black"
                placeholder="e.g. john@company.com"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-bold mb-1">
                Message:
              </label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full p-2 border border-[#767676] bg-[#ffffff] font-mono text-xs text-black resize-none"
                placeholder="Hi Mohit, I came across your portfolio and would like to discuss..."
              />
            </div>

            <div>
              <button
                type="submit"
                className="retro-btn text-xs font-bold px-4 py-1.5"
              >
                {submitted ? '[ Message Prepared! ]' : '[ Send Message ]'}
              </button>
            </div>
          </form>
        </fieldset>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#333333] pt-4 mt-8 text-center font-mono text-xs text-[#555555]">
        <p className="m-0">
          © 2026 Mohit Sharma • Full Stack MERN Developer
        </p>
        <p className="m-0 mt-1">
          Built with simple HTML, CSS & JavaScript
        </p>
      </footer>

    </div>
  );
}

