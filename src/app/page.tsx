'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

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

    // Live Clock for IST (Delhi, India)
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setCurrentTime(new Intl.DateTimeFormat('en-US', options).format(new Date()));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('mohit.sharma327043@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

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
    <div className="relative min-h-screen">

      {/* ==========================================================================
          LEFT SIDE AMBIENT DEV GUTTER (Visible on Wide Displays)
          ========================================================================== */}
      <aside
        aria-hidden="true"
        className="hidden 2xl:flex fixed left-6 top-1/2 -translate-y-1/2 flex-col gap-5 font-mono text-[11px] text-[#666666] dark:text-[#8b949e] select-none pointer-events-none z-10"
      >
        <div className="flex items-center gap-1.5 opacity-60">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-bold text-emerald-600 dark:text-emerald-400">DEV.RUNNING</span>
        </div>

        <div className="space-y-1.5 border-l border-[#cccccc] dark:border-[#30363d] pl-3">
          <div className="opacity-70">/* ENV_VARS */</div>
          <div><span className="opacity-50">STACK:</span> MERN + TS</div>
          <div><span className="opacity-50">SOCKETS:</span> LIVE_WS</div>
          <div><span className="opacity-50">LOC:</span> DELHI_IN</div>
          <div><span className="opacity-50">STATUS:</span> OPEN_2026</div>
        </div>

        <div className="space-y-2 opacity-35 text-xs">
          <div>&#123; const developer = &quot;Mohit&quot;; &#125;</div>
          <div>&lt;StreamPipeline /&gt;</div>
          <div>async () =&gt; await ship();</div>
          <div>git(main)* 0 errors</div>
        </div>
      </aside>

      {/* ==========================================================================
          RIGHT SIDE QUICK ACTIONS & METRICS (Visible on Wide Displays)
          ========================================================================== */}
      <aside
        aria-hidden="true"
        className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 flex-col gap-4 font-mono text-[11px] select-none z-20"
      >
        <div className="p-3 border border-[#cccccc] dark:border-[#30363d] bg-white dark:bg-[#161b22] shadow-xs space-y-2 text-[#333333] dark:text-[#c9d1d9] w-48">
          <div className="text-[10px] uppercase font-bold tracking-wider text-[#777777] dark:text-[#8b949e] border-b border-[#eeeeee] dark:border-[#30363d] pb-1">
            Local Delhi Time
          </div>
          <div className="text-xs font-bold text-black dark:text-white">
            {currentTime || 'IST TIME'}
          </div>
          <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Available for Hiring
          </div>
        </div>

        <div className="p-3 border border-[#cccccc] dark:border-[#30363d] bg-white dark:bg-[#161b22] shadow-xs space-y-1.5 w-48">
          <div className="text-[10px] uppercase font-bold tracking-wider text-[#777777] dark:text-[#8b949e] mb-1">
            Quick Index
          </div>
          <div className="flex flex-col gap-1 text-[11px]">
            <a href="#about" className="hover:underline text-blue-600 dark:text-blue-400">• About</a>
            <a href="#skills" className="hover:underline text-blue-600 dark:text-blue-400">• Skills</a>
            <a href="#projects" className="hover:underline text-blue-600 dark:text-blue-400">• Projects</a>
            <a href="#experience" className="hover:underline text-blue-600 dark:text-blue-400">• Experience</a>
            <a href="#journey" className="hover:underline text-blue-600 dark:text-blue-400">• Journey</a>
            <a href="#contact" className="hover:underline text-blue-600 dark:text-blue-400">• Contact</a>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <button
            onClick={handleCopyEmail}
            className="retro-btn text-[11px] justify-center py-1 cursor-pointer"
          >
            {copiedEmail ? '[ Copied! ✓ ]' : '[ Copy Email ]'}
          </button>
          <a
            href="#home"
            className="retro-btn text-[11px] justify-center py-1 cursor-pointer"
          >
            [ ▲ Back to Top ]
          </a>
        </div>
      </aside>

      {/* ==========================================================================
          MAIN PORTFOLIO DOCUMENT CONTAINER
          ========================================================================== */}
      <main className="max-w-4xl lg:max-w-5xl mx-auto bg-white border border-[#333333] p-6 sm:p-10 lg:p-12 shadow-xs text-[#111111]">

        {/* Terminal Top Window Bar */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#dddddd] dark:border-[#30363d] text-[11px] font-mono text-[#666666] dark:text-[#8b949e]">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            <span className="ml-2 font-bold text-black dark:text-white">mohit-sharma.dev</span>
            <span className="hidden sm:inline opacity-60">— bash — 80×24</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">OPEN TO ROLES</span>
            </span>
            {currentTime && (
              <span className="text-[11px] opacity-75 font-mono">{currentTime} IST</span>
            )}
          </div>
        </div>

        {/* Top Header */}
        <header className="border-b border-[#333333] pb-4 mb-4 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-mono font-bold tracking-tight text-black m-0">
              MOHIT SHARMA
            </h1>
            <p className="font-mono text-sm text-[#444444] mt-1 mb-0 font-bold">
              Full Stack MERN Developer • Assistant Software Developer
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={handleCopyEmail}
              type="button"
              className="retro-btn text-xs font-mono font-bold whitespace-nowrap cursor-pointer"
              title="Copy Email Address"
            >
              {copiedEmail ? '[ Copied! ✓ ]' : '[ Copy Email ]'}
            </button>
            <button
              onClick={toggleTheme}
              type="button"
              aria-label="Toggle Dark and Light Theme"
              className="retro-btn text-xs font-mono font-bold whitespace-nowrap cursor-pointer"
            >
              {mounted ? (isDarkMode ? '☀️ [ LIGHT MODE ]' : '🌙 [ DARK MODE ]') : '[ THEME ]'}
            </button>
          </div>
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
              “I’m a Full Stack Developer focused on building practical web applications using modern web technologies.”
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm font-mono my-4 p-3 border border-[#cccccc] bg-[#fafaf8]">
            <div>
              <strong>• Location:</strong> Delhi, India
            </div>
            <div>
              <strong>• Experience:</strong> 1 Years (Production)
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
              <strong>• Education:</strong> BCA, Amity University (2026)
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
          <h2>
            <span className="text-xs font-mono font-normal opacity-60 mr-1.5">// 01.</span>
            ABOUT ME
          </h2>
          <p>
            Hello! My name is <strong>Mohit Sharma</strong>. I am a Full Stack Developer based in Delhi, India. I hold a Bachelor of Computer Applications (BCA) degree from Amity University and have 1 years of professional software engineering experience.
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
          <h2>
            <span className="text-xs font-mono font-normal opacity-60 mr-1.5">// 02.</span>
            TECHNICAL SKILLS
          </h2>
          <p className="text-sm text-[#555555] mb-4">
            A categorized inventory of technologies, tools, and languages I use regularly in production:
          </p>

          <div className="space-y-4 text-sm">

            <div className="p-3 border border-[#dddddd] bg-[#fafaf8]">
              <h3 className="font-mono text-xs font-bold text-black uppercase m-0 mb-1 flex items-center gap-1.5">
                <span className="opacity-60 font-normal">&lt;&gt;</span> Frontend Development:
              </h3>
              <p className="m-0">
                JavaScript (ES6+), TypeScript, React.js, Next.js (14/15), HTML5, CSS3, Tailwind CSS, Bootstrap 5, Material UI, Redux Toolkit, Zustand, Responsive Design.
              </p>
            </div>

            <div className="p-3 border border-[#dddddd] bg-[#fafaf8]">
              <h3 className="font-mono text-xs font-bold text-black uppercase m-0 mb-1 flex items-center gap-1.5">
                <span className="opacity-60 font-normal">$_</span> Backend & Real-Time Logic:
              </h3>
              <p className="m-0">
                Node.js, Express.js, RESTful API Design, WebSockets, Socket.io (Live Multi-Monitor Streaming & Chat), JWT Authentication, RBAC (Role-Based Access Control), Zod Schema Validation.
              </p>
            </div>

            <div className="p-3 border border-[#dddddd] bg-[#fafaf8]">
              <h3 className="font-mono text-xs font-bold text-black uppercase m-0 mb-1 flex items-center gap-1.5">
                <span className="opacity-60 font-normal">[db]</span> Databases & Caching:
              </h3>
              <p className="m-0">
                MongoDB, Mongoose ODM, PostgreSQL, Prisma ORM, Redis (In-Memory Caching & Session Sync), Query Optimization, Compound Indexing.
              </p>
            </div>

            <div className="p-3 border border-[#dddddd] bg-[#fafaf8]">
              <h3 className="font-mono text-xs font-bold text-black uppercase m-0 mb-1 flex items-center gap-1.5">
                <span className="opacity-60 font-normal">[ops]</span> DevOps, Tools & Infrastructure:
              </h3>
              <p className="m-0">
                Git, GitHub, Docker, Postman, AWS (S3, EC2 Basics), Vercel, Render, Firebase Hosting & DB, Linux environment.
              </p>
            </div>

            <div className="p-3 border border-[#dddddd] bg-[#fafaf8]">
              <h3 className="font-mono text-xs font-bold text-black uppercase m-0 mb-1 flex items-center gap-1.5">
                <span className="opacity-60 font-normal">&#123;;&#125;</span> Languages & CS Fundamentals:
              </h3>
              <p className="m-0">
                JavaScript, TypeScript, Java, Data Structures & Algorithms, Object-Oriented Programming (OOP), Database Normalization.
              </p>
            </div>

          </div>
        </section>

        <hr />

        {/* PROFESSIONAL EXPERIENCE */}
        <section id="experience" className="mb-8">
          <h2>
            <span className="text-xs font-mono font-normal opacity-60 mr-1.5">// 03.</span>
            WORK EXPERIENCE
          </h2>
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
                  Built real-time WebSockets and REST APIs for bi-directional data synchronization,live connections
                </li>
              </ul>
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
            </div>

          </div>
        </section>

        <hr />

        {/* SELECTED PROJECTS */}
        <section id="projects" className="mb-8">
          <h2>
            <span className="text-xs font-mono font-normal opacity-60 mr-1.5">// 04.</span>
            SELECTED PROJECTS
          </h2>
          <p className="text-sm text-[#555555] mb-4">
            A list of full-stack projects and production systems I have built:
          </p>

          <div className="space-y-6">

            {/* Project 1 */}
            <div className="p-4 border border-[#cccccc] bg-[#fafaf8]">
              <h3 className="font-mono text-base font-bold text-black m-0">
                1. AI Resume Builder & Resume Tracker
              </h3>
              <p className="text-sm text-[#222222] my-2">
                A Fully function Resume Tracker in which users can create their own resume by filling Resume details and generate their Resume with the Help of AI and store in Database and also track their Resume Changes and Updates as well
              </p>
              <p className="font-mono text-xs text-[#444444] my-2">
                <strong>Tech:</strong> Next.js (App Router), React.js, TypeScript, Node.js, Tailwind CSS, Gemini API, Vercel, MongoDB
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
                2. Real-Time Social Media Application
              </h3>
              <p className="text-sm text-[#222222] my-2">
                Modern Fullstack Social Media Application with all the features of social media and also have Proper Archeture and code Structure as well also used Redis, Socket.io for Real-Time Communication and Many More Features also use AWS S3 for storing images and Videos
              </p>
              <p className="font-mono text-xs text-[#444444] my-2">
                <strong>Tech:</strong> React.js, Node.js, Express.js, MongoDB, Socket.io, Tailwind CSS, Firebase, Redis, AWS S3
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

            {/* Project 5 */}
            <div className="p-4 border border-[#cccccc] bg-[#fafaf8]">
              <h3 className="font-mono text-base font-bold text-black m-0">
                WebTech Blog WebApp
              </h3>
              <p className="text-sm text-[#222222] my-2">
                A Modern Web Application for Blogs in which user can perform CURD for blog creation and also build a Like ,comment and Save feature for blog creation and also build a proper login andsignup feature using OTP Verification
              </p>
              <p className="font-mono text-xs text-[#444444] my-2">
                <strong>Tech:</strong> React.js, Node.js, Express.js, MongoDB, Tailwind CSS, Chart.js
              </p>
              <div className="flex gap-3 text-xs font-mono pt-1">
                <a href="https://webtechversion2.web.app/" target="_blank" rel="noreferrer" className="retro-btn">
                  [ Live Demo ]
                </a>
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
          <h2>
            <span className="text-xs font-mono font-normal opacity-60 mr-1.5">// 05.</span>
            DEVELOPER JOURNEY
          </h2>
          <p className="text-sm text-[#555555] mb-4">
            A chronological summary of my programming progression:
          </p>

          <div className="space-y-3 font-mono text-sm">
            <div className="p-2.5 border-b border-[#eeeeee]">
              <strong>2023 — 2024:</strong> Get Familier With Full stack web development Through a 6 months Certification cource
            </div>
            <div className="p-2.5 border-b border-[#eeeeee]">
              <strong>2023 — 2026:</strong> Graduation with BCA Degree and also Full Stack Web Development mastery. Deep dive into React.js, Node.js, Express, MongoDB, RESTful APIs, and Tailwind CSS.
            </div>

            <div className="p-2.5">
              <strong>2026 (Current):</strong> Actively learning advanced System Design, distributed architectures, Next.js 15, and competitive problem-solving in DSA.and Also Doing a Job as well
            </div>
          </div>
        </section>

        <hr />

        {/* CONTACT */}
        <section id="contact" className="mb-8">
          <h2>
            <span className="text-xs font-mono font-normal opacity-60 mr-1.5">// 06.</span>
            CONTACT ME
          </h2>
          <p>
            I am currently open to full-time Software Engineer (Full Stack / MERN / Frontend / Backend) roles and high-impact software projects. Feel free to reach out directly:
          </p>

          <div className="p-3 border border-[#cccccc] bg-[#fafaf8] font-mono text-sm space-y-1.5 my-4">
            <div className="flex flex-wrap items-center gap-2">
              <span><strong>• Email:</strong>{' '}
              <a href="mailto:mohit.sharma327043@gmail.com">mohit.sharma327043@gmail.com</a></span>
              <button
                onClick={handleCopyEmail}
                className="retro-btn text-[10px] py-0 px-1.5 cursor-pointer ml-1"
              >
                {copiedEmail ? '✓ Copied' : 'Copy'}
              </button>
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

      </main>
    </div>
  );
}
