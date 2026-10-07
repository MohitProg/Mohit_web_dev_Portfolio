'use client';

import React, { useState } from 'react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  Globe,
  Github,
  Linkedin,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';

interface DossierContactSectionProps {
  onShowToast?: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;
}

export const DossierContactSection: React.FC<DossierContactSectionProps> = ({ onShowToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    if (onShowToast) {
      onShowToast('Email Copied', `${PERSONAL_INFO.email} copied to clipboard!`, 'success');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      if (onShowToast) {
        onShowToast('Missing Fields', 'Please complete all required dispatch fields.', 'error');
      }
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      if (onShowToast) {
        onShowToast(
          'Dispatch Prepared',
          `Drafting transmission to ${PERSONAL_INFO.email}`,
          'success'
        );
      }

      const mailtoSubject = encodeURIComponent(formData.subject || `Opportunity Inquiry from ${formData.name}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    }, 350);
  };

  return (
    <div id="contact" className="space-y-6">
      {/* Section Sub-Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b-2 border-slate-900/10">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            DOCUMENT SECTION // 07 (FINAL DISPATCH)
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            COMMUNICATION CHANNELS & DISPATCH
          </h2>
        </div>
        <div className="stamp-green">
          <Send className="w-3.5 h-3.5" />
          <span>DIRECT LINE OPEN</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Communication Channels Sheet (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-xl bg-white border border-[#e2ddd3] shadow-xs">
            <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mb-2">
              “LET’S BUILD SOMETHING.”
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Available for full-time software engineering roles, high-concurrency real-time apps, and challenging technical architectures.
            </p>
          </div>

          {/* Direct Email Card */}
          <div className="p-4 rounded-xl bg-white border border-[#e2ddd3] shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-blue-100 text-blue-800 shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <span className="font-mono text-[9px] font-bold text-slate-400 uppercase">
                  DIRECT EMAIL
                </span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-mono text-xs sm:text-sm font-bold text-slate-900 hover:text-blue-700 transition-colors block"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>

            <button
              onClick={handleCopyEmail}
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              title="Copy Email"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* Direct Phone Card */}
          <div className="p-4 rounded-xl bg-white border border-[#e2ddd3] shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-emerald-100 text-emerald-800 shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="font-mono text-[9px] font-bold text-slate-400 uppercase">
                  TELEPHONE / WHATSAPP
                </span>
                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/[^0-9+]/g, '')}`}
                  className="font-mono text-xs sm:text-sm font-bold text-slate-900 hover:text-emerald-700 transition-colors block"
                >
                  {PERSONAL_INFO.phone}
                </a>
              </div>
            </div>
            <span className="font-mono text-xs text-slate-500">Delhi, IN</span>
          </div>

          {/* Social Channels Row */}
          <div className="grid grid-cols-3 gap-2">
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white border border-[#e2ddd3] hover:border-blue-400 flex flex-col items-center justify-center gap-1 text-slate-700 hover:text-blue-700 transition-all text-xs font-mono font-bold shadow-2xs"
            >
              <Linkedin className="w-4 h-4 text-blue-600" />
              <span>LINKEDIN</span>
            </a>

            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white border border-[#e2ddd3] hover:border-slate-400 flex flex-col items-center justify-center gap-1 text-slate-700 hover:text-slate-950 transition-all text-xs font-mono font-bold shadow-2xs"
            >
              <Github className="w-4 h-4" />
              <span>GITHUB</span>
            </a>

            <a
              href={PERSONAL_INFO.blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white border border-[#e2ddd3] hover:border-blue-400 flex flex-col items-center justify-center gap-1 text-slate-700 hover:text-blue-700 transition-all text-xs font-mono font-bold shadow-2xs"
            >
              <Globe className="w-4 h-4 text-blue-600" />
              <span>TECH BLOG</span>
            </a>
          </div>
        </div>

        {/* Right: Dispatch Message Form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-7 rounded-xl bg-white border border-[#e2ddd3] shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-mono text-sm font-bold text-slate-900 uppercase flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-blue-700" />
                OFFICIAL MESSAGE TRANSMISSION
              </h3>
              <span className="font-mono text-[10px] text-slate-400">ENCRYPTED DISPATCH</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] font-bold text-slate-700 mb-1">
                    YOUR NAME / ORGANIZATION <span className="text-blue-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Rivera (Tech Lead)"
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-300 font-mono text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600 transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-bold text-slate-700 mb-1">
                    RETURN EMAIL <span className="text-blue-600">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. alex@company.com"
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-300 font-mono text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-slate-700 mb-1">
                  SUBJECT / TOPIC
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Full-Stack Developer Role / Project Consultation"
                  className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-300 font-mono text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600 transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-slate-700 mb-1">
                  DISPATCH CONTENT <span className="text-blue-600">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Outline project specifications, team opportunities, or technical requirements..."
                  className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-300 font-mono text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 px-5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-mono text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? 'ENCODING DISPATCH...' : isSubmitted ? 'DISPATCH PREPARED' : 'SEND OFFICIAL DISPATCH'}</span>
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};
