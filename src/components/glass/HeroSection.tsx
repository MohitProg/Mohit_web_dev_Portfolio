'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Globe,
  MapPin,
  Clock,
  Sparkles,
  Layers,
  Terminal,
} from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

const ROLES = [
  'Full Stack MERN Developer',
  'Assistant Software Developer @ Optimize Innovation',
  'Real-Time WebRTC & WebSockets Engineer',
  'Next.js 15 & TypeScript Specialist',
];

export const HeroSection: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  // Live IST Clock
  useEffect(() => {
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

  // Typewriter effect
  useEffect(() => {
    const currentFullRole = ROLES[roleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayedRole.length < currentFullRole.length) {
      timeout = setTimeout(() => {
        setDisplayedRole(currentFullRole.slice(0, displayedRole.length + 1));
      }, 70);
    } else if (!isDeleting && displayedRole.length === currentFullRole.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
    } else if (isDeleting && displayedRole.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedRole(currentFullRole.slice(0, displayedRole.length - 1));
      }, 35);
    } else if (isDeleting && displayedRole.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedRole, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Headlines & Call to Actions */}
        <div className="lg:col-span-7 space-y-6 text-left">
          {/* Top Pill: Status & Live Clock */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Open to Roles Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-pill text-xs font-semibold text-slate-800 dark:text-slate-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Open to Software Engineering Roles</span>
            </div>

            {/* Live IST Clock */}
            {currentTime && (
              <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-pill text-xs font-mono text-slate-600 dark:text-slate-300">
                <Clock className="w-3.5 h-3.5 text-cyan-500" />
                <span>{currentTime} IST (Delhi)</span>
              </div>
            )}
          </div>

          {/* Big Name with Gradient */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-cyan-600 dark:text-cyan-400 uppercase">
              <Terminal className="w-3.5 h-3.5" />
              <span>Full Stack Software Engineer</span>
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Hi, I&apos;m{' '}
              <span className="text-gradient-electric drop-shadow-sm">
                Mohit Sharma
              </span>
            </h1>
          </div>

          {/* Animated Typing Role Line */}
          <div className="h-9 sm:h-10 flex items-center">
            <span className="font-mono text-base sm:text-xl font-bold text-slate-700 dark:text-slate-300 flex items-center">
              <span className="text-cyan-500 mr-2 font-mono">&gt;</span>
              <span>{displayedRole}</span>
              <span className="w-2 sm:w-2.5 h-5 sm:h-6 ml-1 bg-cyan-500 animate-pulse" />
            </span>
          </div>

          {/* Pitch & Bio Snippet */}
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {PERSONAL_INFO.bioHeadline} Assistant Software Developer at{' '}
            <strong className="text-slate-900 dark:text-white font-semibold">
              Optimize Innovation
            </strong>{' '}
            with ~1.5 years of production experience building low-latency desktop-to-admin monitoring (Janus WebRTC), multi-screen recording, Leave &amp; IT systems, and scalable MERN applications.
          </p>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            <div className="p-3 rounded-xl glass-card text-center sm:text-left">
              <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 block">
                Experience
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                ~1.5 Years
              </span>
            </div>
            <div className="p-3 rounded-xl glass-card text-center sm:text-left">
              <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 block">
                Location
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                Delhi, India
              </span>
            </div>
            <div className="p-3 rounded-xl glass-card text-center sm:text-left">
              <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 block">
                Primary Stack
              </span>
              <span className="text-sm font-bold text-cyan-600 dark:text-cyan-400">
                MERN + TS
              </span>
            </div>
            <div className="p-3 rounded-xl glass-card text-center sm:text-left">
              <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 block">
                Education
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                BCA (2026)
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white gradient-electric hover:opacity-95 shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-slate-800 dark:text-white bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 border border-slate-200 dark:border-white/15 shadow-sm transition-all transform hover:-translate-y-0.5"
            >
              <FileText className="w-4 h-4 text-cyan-500" />
              <span>View &amp; Print Resume</span>
            </Link>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-white/5 transition-colors"
            >
              <span>Get in Touch</span>
            </a>
          </div>

          {/* Social Icons Row */}
          <div className="flex items-center gap-3 pt-2 text-slate-500 dark:text-slate-400">
            <span className="text-xs font-mono">Connect:</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg glass-card hover:text-white hover:border-cyan-500 transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg glass-card hover:text-white hover:border-cyan-500 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2 rounded-lg glass-card hover:text-white hover:border-cyan-500 transition-colors"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.blogUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg glass-card hover:text-white hover:border-cyan-500 transition-colors"
              aria-label="Live Portfolio"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right Column: Glass Portrait Card with Floating Tech Badges */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-sm sm:max-w-md">
            {/* Ambient Background Aura */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 blur-2xl opacity-70" />

            {/* Glass Card Container */}
            <div className="relative p-5 sm:p-6 rounded-3xl glass-card overflow-hidden">
              {/* Card Header Tag */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 text-xs font-mono">
                <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>CANDIDATE DOSSIER</span>
                </span>
                <span className="text-slate-400">DELHI, IN</span>
              </div>

              {/* Portrait Frame */}
              <div className="relative mt-4 mb-4 rounded-2xl overflow-hidden aspect-square border border-white/15 shadow-inner">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PERSONAL_INFO.portraitImage}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />

                {/* Overlay Gradient on Image */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                {/* Floating Bottom Name on Image */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl glass-card backdrop-blur-md">
                  <p className="text-sm font-bold text-white m-0">Mohit Sharma</p>
                  <p className="text-xs text-cyan-300 font-mono m-0">
                    Assistant Software Developer
                  </p>
                </div>
              </div>

              {/* Floating Stack Pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['React.js', 'Next.js 15', 'Node.js', 'WebSockets', 'MongoDB', 'TypeScript', 'Janus WebRTC'].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-white/5 dark:bg-white/10 text-slate-700 dark:text-slate-200 border border-white/10"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
