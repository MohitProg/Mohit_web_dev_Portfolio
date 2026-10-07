'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PERSONAL_INFO, DOSSIER_META, DOSSIER_STATS } from '@/data/portfolioData';
import {
  FileText,
  Mail,
  Phone,
  MapPin,
  Globe,
  Github,
  Linkedin,
  Copy,
  Check,
  Briefcase,
  TrendingUp,
  FolderKanban,
  GraduationCap,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  Award,
} from 'lucide-react';

const STAT_ICONS: Record<string, React.ReactNode> = {
  Briefcase: <Briefcase className="w-5 h-5 text-blue-700" />,
  TrendingUp: <TrendingUp className="w-5 h-5 text-emerald-700" />,
  FolderKanban: <FolderKanban className="w-5 h-5 text-amber-700" />,
  GraduationCap: <GraduationCap className="w-5 h-5 text-indigo-700" />,
};

interface DossierProfileSectionProps {
  onSelectTab: (tabId: string) => void;
  onShowToast?: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;
}

export const DossierProfileSection: React.FC<DossierProfileSectionProps> = ({
  onSelectTab,
  onShowToast,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    if (onShowToast) {
      onShowToast('Email Copied', `${PERSONAL_INFO.email} copied to clipboard!`, 'success');
    }
  };

  return (
    <div id="profile" className="space-y-8">
      {/* Official Header Strip inside paper */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-slate-900/10">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="font-mono text-[11px] font-bold tracking-widest text-slate-500 uppercase">
              {DOSSIER_META.fileSeries}
            </span>
            <span className="text-slate-400 font-mono text-xs">•</span>
            <span className="font-mono text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
              {DOSSIER_META.documentId}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            {PERSONAL_INFO.name.toUpperCase()}
          </h1>
          <p className="text-base sm:text-lg font-bold text-blue-800 font-mono mt-0.5">
            {PERSONAL_INFO.title}
          </p>
        </div>

        {/* Rubber Stamps */}
        <div className="flex flex-row sm:flex-col items-start sm:items-end gap-2 shrink-0">
          <div className="stamp-green">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>AVAILABLE FOR HIRE</span>
          </div>
          <div className="stamp-red">
            <Award className="w-3.5 h-3.5" />
            <span>AUTHENTIC DOSSIER</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Identity Sheet (Photo Badge + Key Specifications) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Attached Photo Card / ID Badge (4 cols) */}
        <div className="lg:col-span-4 flex flex-col items-center sm:items-start">
          <div className="w-full max-w-[280px] bg-white p-3 rounded-lg border-2 border-slate-300 shadow-md rotate-[-0.5deg] relative">
            {/* Paperclip Visual Graphic */}
            <div className="absolute -top-3.5 right-6 w-5 h-10 border-2 border-slate-400 rounded-full z-20 pointer-events-none opacity-80" />

            <div className="relative aspect-[3/4] w-full rounded overflow-hidden bg-slate-100 border border-slate-200">
              <Image
                src={PERSONAL_INFO.portraitImage}
                alt="Mohit Sharma"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-cover object-top"
              />
            </div>

            <div className="mt-2.5 pt-2 border-t border-slate-200 text-center">
              <p className="font-mono text-xs font-bold text-slate-900 tracking-wider">
                MOHIT SHARMA
              </p>
              <p className="text-[11px] font-mono text-slate-500">
                Optimize Innovation • Assistant Dev
              </p>
            </div>
          </div>

          {/* Quick Identity Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5 justify-center sm:justify-start">
            <span className="px-2 py-1 rounded bg-slate-200/70 border border-slate-300 font-mono text-[10px] font-semibold text-slate-800">
              BCA Amity Univ
            </span>
            <span className="px-2 py-1 rounded bg-blue-100 border border-blue-200 font-mono text-[10px] font-semibold text-blue-800">
              1.5+ Yrs Exp
            </span>
            <span className="px-2 py-1 rounded bg-emerald-100 border border-emerald-200 font-mono text-[10px] font-semibold text-emerald-800">
              Delhi, India
            </span>
          </div>
        </div>

        {/* Right: Technical Specification Metadata Sheet (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          
          {/* Headline Statement */}
          <div className="p-4 rounded-lg bg-white border border-[#e2ddd3] shadow-xs">
            <span className="font-mono text-[10px] font-bold tracking-widest text-slate-400 uppercase block mb-1">
              ENGINEERING OBJECTIVE & FOCUS:
            </span>
            <p className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed">
              {PERSONAL_INFO.bioHeadline}
            </p>
          </div>

          {/* Compact Metadata Table */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {PERSONAL_INFO.quickMetadata.map((meta) => (
              <div
                key={meta.label}
                className="p-2.5 rounded-md bg-white border border-[#e2ddd3] flex flex-col justify-between"
              >
                <span className="font-mono text-[9px] font-bold text-slate-400 tracking-wider">
                  {meta.label}
                </span>
                <span className="font-mono text-xs font-bold text-slate-900 mt-1">
                  {meta.value}
                </span>
              </div>
            ))}
          </div>

          {/* Channels & Direct Links */}
          <div className="p-3.5 rounded-lg bg-white border border-[#e2ddd3] flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 font-mono text-slate-800 transition-colors cursor-pointer"
                title="Click to copy email"
              >
                <Mail className="w-3.5 h-3.5 text-blue-700" />
                <span>{PERSONAL_INFO.email}</span>
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
              </button>

              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/[^0-9+]/g, '')}`}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 font-mono text-slate-800 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-700" />
                <span>{PERSONAL_INFO.phone}</span>
              </a>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 transition-colors"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 transition-colors"
                title="Technical Blog"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Jump to Case Files or Resume CTA */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => onSelectTab('projects')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-mono text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <span>EXPLORE CASE FILES</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => onSelectTab('blueprint')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-semibold transition-all shadow-xs cursor-pointer"
            >
              <span>INSPECT ARCHITECTURE BLUEPRINT</span>
            </button>
          </div>
        </div>

      </div>

      {/* 4 Quantitative Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
        {DOSSIER_STATS.map((stat) => (
          <div
            key={stat.label}
            className="p-3.5 rounded-lg bg-white border border-[#e2ddd3] shadow-xs flex flex-col justify-between"
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-2">
              <span className="font-mono text-[9px] text-slate-400 font-bold tracking-wider">
                {stat.fileRef}
              </span>
              {STAT_ICONS[stat.iconName]}
            </div>
            <div>
              <p className="font-mono text-xl sm:text-2xl font-extrabold text-slate-900">
                {stat.value}
              </p>
              <p className="text-xs font-bold text-slate-800 mt-0.5">{stat.label}</p>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{stat.subtext}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
