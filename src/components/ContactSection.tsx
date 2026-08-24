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
  FileText,
  ArrowUpRight,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactSectionProps {
  onShowToast?: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onShowToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isCopied, setIsCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);

    if (onShowToast) {
      onShowToast('Email Copied!', `${PERSONAL_INFO.email} has been copied to your clipboard.`, 'success');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      if (onShowToast) {
        onShowToast('Missing Fields', 'Please fill in your name, email, and message.', 'error');
      }
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#3b82f6', '#60a5fa', '#f8fafc'],
      });

      if (onShowToast) {
        onShowToast(
          'Message Sent!',
          `Thank you ${formData.name}. Opening mail draft to ${PERSONAL_INFO.email}.`,
          'success'
        );
      }

      const mailtoSubject = encodeURIComponent(formData.subject || `Opportunity / Inquiry from ${formData.name}`);
      const mailtoBody = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    }, 600);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 border-t border-border-subtle relative bg-bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-text-muted">05 //</span>
          <span className="font-mono text-xs uppercase tracking-widest text-accent-light">
            Initiate Conversation
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Personal CTA & Direct Channels (5 cols) */}
          <div className="lg:col-span-5 flex flex-col">
            <h2 className="editorial-title text-4xl sm:text-5xl lg:text-6xl text-text-primary leading-[1.1]">
              Let’s build something meaningful.
            </h2>

            <p className="mt-6 text-base text-text-secondary leading-relaxed">
              Whether you’re looking for a Full-Stack Engineer to join your product team, have a challenging architecture to build, or simply want to connect — my inbox is always open.
            </p>

            {/* Direct Channel Cards */}
            <div className="mt-8 space-y-3">
              {/* Email Card with Copy */}
              <div className="editorial-card p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-border-subtle flex items-center justify-center">
                    <Mail className="w-4 h-4 text-accent-light" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted block">Direct Email</span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-xs sm:text-sm font-semibold text-text-primary hover:text-accent-light transition-colors"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-bg-surface-elevated hover:bg-white/10 text-text-secondary hover:text-text-primary transition-all active:scale-90"
                  title="Copy email"
                >
                  {isCopied ? <Check className="w-3.5 h-3.5 text-accent-emerald" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Phone / Location */}
              <div className="editorial-card p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-border-subtle flex items-center justify-center">
                    <Phone className="w-4 h-4 text-accent-emerald" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted block">Phone & WhatsApp</span>
                    <a
                      href={`tel:${PERSONAL_INFO.phone.replace(/[^0-9+]/g, '')}`}
                      className="text-xs sm:text-sm font-semibold text-text-primary hover:text-accent-emerald transition-colors"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-text-muted">Delhi, IN</span>
              </div>
            </div>

            {/* Social Pills */}
            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs">
              <a
                href={PERSONAL_INFO.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-bg-surface border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-strong transition-all flex items-center gap-1.5"
              >
                <Globe className="w-3.5 h-3.5 text-accent-light" />
                <span>Technical Blog</span>
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-bg-surface border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-strong transition-all flex items-center gap-1.5"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-bg-surface border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-strong transition-all flex items-center gap-1.5"
              >
                <Linkedin className="w-3.5 h-3.5 text-accent-light" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column: Direct Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="editorial-card p-6 sm:p-10">
              <h3 className="editorial-title text-xl sm:text-2xl text-text-primary mb-2">
                Send a Message
              </h3>
              <p className="text-xs text-text-muted mb-6">
                Fill in the details below and I'll respond within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-text-secondary mb-1.5">
                      Your Name <span className="text-accent">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Morgan"
                      className="w-full px-4 py-2.5 rounded-xl bg-bg-primary border border-border-subtle text-text-primary placeholder-text-muted text-sm focus:outline-none focus:border-accent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-text-secondary mb-1.5">
                      Your Email <span className="text-accent">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-bg-primary border border-border-subtle text-text-primary placeholder-text-muted text-sm focus:outline-none focus:border-accent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-text-secondary mb-1.5">
                    Subject / Topic
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Full-Stack Developer Role / Project Proposal"
                    className="w-full px-4 py-2.5 rounded-xl bg-bg-primary border border-border-subtle text-text-primary placeholder-text-muted text-sm focus:outline-none focus:border-accent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-text-secondary mb-1.5">
                    Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your product, project scope, or opportunity..."
                    className="w-full px-4 py-2.5 rounded-xl bg-bg-primary border border-border-subtle text-text-primary placeholder-text-muted text-sm focus:outline-none focus:border-accent transition-all resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-6 rounded-full text-xs font-semibold text-white bg-accent hover:bg-accent-hover shadow-accent transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Preparing Draft...' : isSubmitted ? 'Message Prepared' : 'Send Message'}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
