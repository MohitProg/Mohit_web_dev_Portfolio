'use client';

import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  Github,
  Linkedin,
  Globe,
  Sparkles,
  MessageSquare,
} from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

interface ContactSectionProps {
  onShowToast: (title: string, message?: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onShowToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    onShowToast('Email copied to clipboard!', PERSONAL_INFO.email);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onShowToast('Please fill out all required fields', 'Name, email, and message are required.');
      return;
    }

    setIsSubmitting(true);
    const subject = encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name} via Portfolio`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;

    onShowToast('Opening email client...', 'Your message has been formatted into an email.');
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      {/* Section Header */}
      <div className="space-y-2 mb-10 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>// 06. GET IN TOUCH</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Let&apos;s Build Something Together
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl font-mono">
          Available for Full Stack Developer, MERN Stack, and Software Engineering positions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Contact Cards & Social Links */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl glass-card space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase text-cyan-500">
                Direct Communication
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white m-0">
                Reach Out Directly
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed m-0">
                Have an open position or want to discuss a software project? I usually respond within a few hours.
              </p>
            </div>

            {/* Email Card with Copy Button */}
            <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-white/[0.04] border border-slate-200/60 dark:border-white/10 space-y-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase block">
                Primary Email
              </span>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white hover:text-cyan-500 truncate"
                >
                  {PERSONAL_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-lg bg-white dark:bg-white/10 hover:bg-cyan-500 hover:text-white border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 transition-colors shrink-0"
                  title="Copy email address"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Phone & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-white/[0.04] border border-slate-200/60 dark:border-white/10 space-y-1">
                <span className="text-[10px] font-mono text-slate-400 uppercase flex items-center gap-1">
                  <Phone className="w-3 h-3 text-cyan-500" />
                  Phone
                </span>
                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/[^0-9+]/g, '')}`}
                  className="text-xs font-semibold text-slate-900 dark:text-white hover:text-cyan-500 block truncate"
                >
                  {PERSONAL_INFO.phone}
                </a>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-white/[0.04] border border-slate-200/60 dark:border-white/10 space-y-1">
                <span className="text-[10px] font-mono text-slate-400 uppercase flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-cyan-500" />
                  Location
                </span>
                <span className="text-xs font-semibold text-slate-900 dark:text-white block truncate">
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="pt-2 border-t border-slate-200/60 dark:border-white/10 flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-800 dark:text-white bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 border border-slate-200/60 dark:border-white/10 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold text-white gradient-electric hover:opacity-95 shadow-xs transition-opacity"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Glass Message Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-8 rounded-3xl glass-card space-y-4"
          >
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase text-cyan-500">
                Send a Message
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white m-0">
                Direct Contact Form
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Your Name <span className="text-cyan-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50/80 dark:bg-white/[0.05] border border-slate-200 dark:border-white/15 text-slate-900 dark:text-white text-xs placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Your Email <span className="text-cyan-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50/80 dark:bg-white/[0.05] border border-slate-200 dark:border-white/15 text-slate-900 dark:text-white text-xs placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Subject
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Software Engineering Opportunity / Project Discussion"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50/80 dark:bg-white/[0.05] border border-slate-200 dark:border-white/15 text-slate-900 dark:text-white text-xs placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Message <span className="text-cyan-500">*</span>
              </label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Hi Mohit, I came across your portfolio and would like to talk about..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50/80 dark:bg-white/[0.05] border border-slate-200 dark:border-white/15 text-slate-900 dark:text-white text-xs placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-6 rounded-xl text-xs font-bold text-white gradient-electric hover:opacity-95 shadow-md shadow-cyan-500/20 transition-all inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Formatting Email...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
