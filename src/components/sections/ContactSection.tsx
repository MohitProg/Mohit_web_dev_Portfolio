"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Reveal } from "@/components/ui/Reveal";

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [mailtoHref, setMailtoHref] = useState("");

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

    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${formData.name.trim()}`,
        `Email: ${formData.email.trim()}`,
        "",
        formData.message.trim(),
      ].join("\n")
    );
    const href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setMailtoHref(href);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.location.href = href;
    }, 350);
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", subject: "", message: "" });
    setMailtoHref("");
    setIsSubmitted(false);
  };

  return (
    <section
      id="contact"
      aria-label="Contact Information"
      className="min-h-full bg-slatepanel text-surface py-12 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-slatepanel-border pb-8">
          <div className="lg:col-span-8 space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-sandgold block">
              07 · Contact
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-surface leading-[1.1]">
              Let&apos;s Build Something Reliable Together.
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-edge/85 leading-relaxed">
              Open to Software Developer and Full Stack Engineer opportunities,
              collaborations, and technical conversations.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Links + Resume */}
          <Reveal className="lg:col-span-5" delay={0.05}>
            <div className="p-6 rounded-xl border border-slatepanel-border bg-slatepanel-card space-y-5 shadow-sm">
              {/* Email + Copy */}
              <div className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-sandgold/85 block">
                  Email
                </span>
                <div className="flex items-center justify-between gap-2 p-3 rounded-md border border-slatepanel-border bg-slatepanel">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-mono text-xs text-surface hover:text-sandgold min-w-0 flex-1 truncate transition-colors"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2 rounded border border-slatepanel-border bg-slatepanel-card hover:border-sandgold text-surface transition-colors shrink-0"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-sandgold" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-edge" />
                    )}
                  </button>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 p-3 rounded-md border border-slatepanel-border bg-slatepanel font-mono text-xs text-surface">
                <MapPin className="w-3.5 h-3.5 text-sandgold shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </div>

              {/* Phone */}
              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/[^0-9+]/g, "")}`}
                className="flex items-center gap-2 p-3 rounded-md border border-slatepanel-border bg-slatepanel hover:border-sandgold font-mono text-xs text-surface transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-sandgold shrink-0" />
                <span>{PERSONAL_INFO.phone}</span>
              </a>

              {/* Primary Contact + Resume */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-sandgold hover:bg-surface text-slatepanel-deep font-mono text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Me</span>
                </a>
                <a
                  href={PERSONAL_INFO.resumePageRoute}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md border border-slatepanel-border bg-slatepanel hover:border-sandgold text-surface font-mono text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Download className="w-3.5 h-3.5 text-sandgold" />
                  <span>View Resume</span>
                </a>
              </div>

              {/* Social Profiles */}
              <div className="pt-3 border-t border-slatepanel-border space-y-2.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-sandgold/85 block">
                  Profiles
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md border border-slatepanel-border bg-slatepanel hover:border-sandgold hover:text-sandgold text-xs font-mono text-surface transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                    <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md border border-slatepanel-border bg-slatepanel hover:border-sandgold hover:text-sandgold text-xs font-mono text-surface transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                    <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Contact Form */}
          <Reveal className="lg:col-span-7" delay={0.12}>
            <div className="p-6 sm:p-8 rounded-xl border border-slatepanel-border bg-slatepanel-card space-y-5 shadow-sm">
              <div className="border-b border-slatepanel-border pb-4 space-y-1">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-sandgold">
                  Send a Message
                </span>
                <h3 className="text-lg font-bold text-surface">
                  Start a conversation
                </h3>
              </div>

              {isSubmitted ? (
                <div className="p-6 rounded-lg border border-sandgold/40 bg-slatepanel text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-sandgold/20 text-sandgold flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-surface">
                    Your email draft is ready
                  </h4>
                  <p className="text-xs text-edge leading-relaxed max-w-md mx-auto">
                    Your default email app should open with the message
                    pre-filled. If nothing opened, you can email{" "}
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sandgold underline"
                    >
                      {PERSONAL_INFO.email}
                    </a>{" "}
                    directly.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    {mailtoHref && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-sandgold hover:bg-surface text-slatepanel-deep font-mono text-xs font-semibold transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open Email App Again</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-slatepanel-border bg-slatepanel hover:border-sandgold text-surface font-mono text-xs transition-colors"
                    >
                      <span>Write Another Message</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 text-xs"
                  data-no-swipe="true"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="font-mono text-sandgold block"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Recruiter / Founder Name"
                        className="w-full px-3.5 py-2.5 rounded-md border border-slatepanel-border bg-slatepanel text-surface placeholder:text-edge/40 focus:outline-none focus:border-sandgold text-sm sm:text-xs transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="font-mono text-sandgold block"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 rounded-md border border-slatepanel-border bg-slatepanel text-surface placeholder:text-edge/40 focus:outline-none focus:border-sandgold text-sm sm:text-xs transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-subject"
                      className="font-mono text-sandgold block"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      placeholder="Role / Project / Collaboration"
                      className="w-full px-3.5 py-2.5 rounded-md border border-slatepanel-border bg-slatepanel text-surface placeholder:text-edge/40 focus:outline-none focus:border-sandgold text-sm sm:text-xs transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="font-mono text-sandgold block"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Share details about your team, role, or idea..."
                      className="w-full px-3.5 py-2.5 rounded-md border border-slatepanel-border bg-slatepanel text-surface placeholder:text-edge/40 focus:outline-none focus:border-sandgold resize-y text-sm sm:text-xs transition-colors"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[42px] rounded-md bg-sandgold text-slatepanel-deep hover:bg-surface font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0 w-full sm:w-auto"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>
                        {isSubmitting ? "Preparing Draft..." : "Send Message"}
                      </span>
                    </button>
                    <span className="font-mono text-[10px] text-edge/75">
                      Opens your email app with the message pre-filled.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
