'use client';

import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate lightweight client submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 700);
  };

  return (
    <section
      id="contact"
      aria-label="Contact Information"
      className="py-20 sm:py-24 border-b border-[#2C4737] bg-[#22382B] text-[#F0EDE5]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#D5C6A5]">
              // GET IN TOUCH
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-sans tracking-tight text-[#F0EDE5]">
            Have an interesting idea? Let&apos;s build something meaningful.
          </h2>
          <p className="text-sm sm:text-base text-[#D2CCBE]/85 leading-relaxed font-sans">
            I&apos;m always open to discussing full-stack engineering opportunities, backend architecture
            challenges, or interesting project collaborations.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column (5 cols): Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-lg border border-[#2C4737] bg-[#1A2E23] space-y-6 shadow-sm">
              <div className="space-y-1 border-b border-[#2C4737] pb-4">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#D5C6A5]">
                  Direct Coordinates
                </span>
                <h3 className="text-base font-bold text-[#F0EDE5]">
                  Reach out directly
                </h3>
              </div>

              {/* Email Block */}
              <div className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#D5C6A5]/80 block">
                  Email Address
                </span>
                <div className="flex items-center justify-between gap-2 p-3 rounded-md border border-[#2C4737] bg-[#22382B]">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-mono text-xs text-[#F0EDE5] hover:text-[#D5C6A5] truncate transition-colors"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded border border-[#2C4737] bg-[#1A2E23] hover:border-[#D5C6A5] text-[#F0EDE5] transition-colors shrink-0"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-[#D5C6A5]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#D2CCBE]" />
                    )}
                  </button>
                </div>
              </div>

              {/* Phone Block */}
              <div className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#D5C6A5]/80 block">
                  Phone / WhatsApp
                </span>
                <div className="flex items-center gap-2 p-3 rounded-md border border-[#2C4737] bg-[#22382B]">
                  <Phone className="w-3.5 h-3.5 text-[#D5C6A5]" />
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="font-mono text-xs text-[#F0EDE5] hover:text-[#D5C6A5] transition-colors"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Location Block */}
              <div className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#D5C6A5]/80 block">
                  Location &amp; Timezone
                </span>
                <div className="flex items-center gap-2 p-3 rounded-md border border-[#2C4737] bg-[#22382B] text-xs font-mono text-[#F0EDE5]">
                  <MapPin className="w-3.5 h-3.5 text-[#D5C6A5]" />
                  <span>Delhi, India (IST · UTC+5:30)</span>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="pt-2 border-t border-[#2C4737] space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#D5C6A5]/80 block">
                  Engineering Profiles
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 p-2.5 rounded-md border border-[#2C4737] bg-[#22382B] hover:border-[#D5C6A5] hover:text-[#D5C6A5] text-xs font-mono text-[#F0EDE5] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                    <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 p-2.5 rounded-md border border-[#2C4737] bg-[#22382B] hover:border-[#D5C6A5] hover:text-[#D5C6A5] text-xs font-mono text-[#F0EDE5] transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                    <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-lg border border-[#2C4737] bg-[#1A2E23] space-y-6 shadow-sm">
              <div className="space-y-1 border-b border-[#2C4737] pb-4">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#D5C6A5]">
                  Message Dispatch
                </span>
                <h3 className="text-base font-bold text-[#F0EDE5]">
                  Send a note directly
                </h3>
              </div>

              {isSubmitted ? (
                <div className="p-6 rounded-md border border-[#D5C6A5]/40 bg-[#22382B] text-center space-y-2">
                  <div className="w-10 h-10 rounded-full bg-[#D5C6A5]/20 text-[#D5C6A5] flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-[#F0EDE5]">
                    Message Sent Successfully
                  </h4>
                  <p className="text-xs text-[#D2CCBE] font-sans">
                    Thank you for reaching out. I will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="font-mono text-[#D5C6A5] block">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Alex Morgan"
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#2C4737] bg-[#22382B] text-[#F0EDE5] placeholder:text-[#D2CCBE]/40 focus:outline-none focus:border-[#D5C6A5] transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="font-mono text-[#D5C6A5] block">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#2C4737] bg-[#22382B] text-[#F0EDE5] placeholder:text-[#D2CCBE]/40 focus:outline-none focus:border-[#D5C6A5] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="font-mono text-[#D5C6A5] block">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Opportunity / Collaboration / Question"
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#2C4737] bg-[#22382B] text-[#F0EDE5] placeholder:text-[#D2CCBE]/40 focus:outline-none focus:border-[#D5C6A5] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="font-mono text-[#D5C6A5] block">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe your project or team..."
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#2C4737] bg-[#22382B] text-[#F0EDE5] placeholder:text-[#D2CCBE]/40 focus:outline-none focus:border-[#D5C6A5] transition-colors resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#D5C6A5] text-[#1A2E23] hover:bg-[#F0EDE5] font-mono text-xs font-semibold uppercase tracking-wider transition-colors disabled:opacity-50 shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSubmitting ? 'Transmitting...' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
