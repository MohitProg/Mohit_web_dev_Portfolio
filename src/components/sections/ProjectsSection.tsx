"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  ShieldAlert,
} from "lucide-react";
import { FEATURED_PROJECTS, ProjectCaseFile } from "@/data/portfolioData";
import { ProjectDetailsDrawer } from "./ProjectDetailsDrawer";

export const ProjectsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseFile | null>(null);

  const [resumeProject, socialProject, blogProject] = FEATURED_PROJECTS;

  return (
    <section
      id="projects"
      aria-label="Projects"
      className="min-h-full bg-canvas text-ink py-12 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-edge pb-8">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand block">
              05 · Selected Projects
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
              Real Products, Distinct Systems.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Three full-stack web applications with distinct system tradeoffs. Select any project to
              open its full architecture case study.
            </p>
          </div>
        </div>

        {/* PROJECT 01 — AI Resume Builder (Wide Spotlight Left-Image Showcase) */}
        {resumeProject && (
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-xl border border-edge bg-surface overflow-hidden shadow-xs transition-shadow duration-300 hover:shadow-lg"
          >
            <div className="px-5 py-3 border-b border-edge bg-canvas-alt flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-brand">
                  {resumeProject.projectNumber}
                </span>
                <span className="font-mono text-xs text-ink-muted">
                  · {resumeProject.category}
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded border border-brand/30 bg-brand-soft font-mono text-[10px] uppercase tracking-wider text-brand font-semibold">
                {resumeProject.status}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Screenshot Frame */}
              <div className="lg:col-span-6 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-edge bg-canvas flex flex-col justify-between gap-4">
                <div
                  onClick={() => setSelectedProject(resumeProject)}
                  className="cursor-pointer rounded-lg border border-edge overflow-hidden bg-ink group"
                >
                  <div className="px-3 py-2 border-b border-edge bg-canvas-alt flex items-center justify-between text-[10px] font-mono text-ink-muted">
                    <span className="truncate">
                      {resumeProject.liveUrl?.replace("https://", "").replace(/\/$/, "")}
                    </span>
                    <span className="text-brand font-semibold">Click to inspect</span>
                  </div>
                  {resumeProject.imagePath && (
                    <div className="aspect-[16/10] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={resumeProject.imagePath}
                        alt={`${resumeProject.title} screenshot`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                </div>

                {/* Challenge Callout */}
                <div className="p-3.5 rounded-md border border-edge bg-surface space-y-1">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-clay font-bold">
                    <ShieldAlert className="w-3 h-3" />
                    <span>Key Engineering Challenge</span>
                  </span>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {resumeProject.technicalChallenges[0]}
                  </p>
                </div>
              </div>

              {/* Project Narrative */}
              <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-ink">
                      {resumeProject.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                      {resumeProject.description}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted block">
                      Core Capabilities
                    </span>
                    <ul className="space-y-1.5">
                      {resumeProject.features.slice(0, 4).map((feat, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs sm:text-sm text-ink"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {resumeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded border border-edge bg-canvas font-mono text-[11px] text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-edge flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(resumeProject)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-brand hover:bg-brand-hover text-surface font-mono text-xs font-semibold transition-colors"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Open Case Study</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={resumeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-edge bg-canvas hover:border-brand text-xs font-mono text-ink transition-colors"
                    >
                      <Github className="w-3.5 h-3.5 text-brand" />
                      <span>Repo</span>
                    </a>
                    {resumeProject.liveUrl && (
                      <a
                        href={resumeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-brand/30 bg-brand-soft hover:bg-brand hover:text-surface text-xs font-mono text-brand font-semibold transition-colors"
                      >
                        <span>Live</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* PROJECT 02 — AI Social Media Application (Reversed Split System Treatment) */}
        {socialProject && (
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{
              duration: 0.5,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-xl border border-edge bg-canvas-alt overflow-hidden shadow-xs transition-shadow duration-300 hover:shadow-lg"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Left Narrative & Queue Details */}
              <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between space-y-6 order-2 lg:order-1">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-clay">
                      {socialProject.projectNumber} · {socialProject.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded border border-clay/30 bg-clay-soft font-mono text-[10px] uppercase tracking-wider text-clay font-semibold">
                      {socialProject.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-ink">
                      {socialProject.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                      {socialProject.description}
                    </p>
                  </div>

                  {/* Architecture Split Pills */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {socialProject.features.slice(0, 4).map((feat, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded border border-edge bg-surface text-xs text-ink flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-clay mt-1.5 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3.5 rounded-md border border-edge bg-surface space-y-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-clay font-bold block">
                      Architecture Challenge
                    </span>
                    <p className="text-xs text-ink-muted leading-relaxed">
                      {socialProject.technicalChallenges[0]}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {socialProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded border border-edge bg-surface font-mono text-[11px] text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-edge flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(socialProject)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-clay hover:bg-clay-hover text-surface font-mono text-xs font-semibold transition-colors"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Open Case Study</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={socialProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-edge bg-surface hover:border-brand text-xs font-mono text-ink transition-colors"
                    >
                      <Github className="w-3.5 h-3.5 text-brand" />
                      <span>Repo</span>
                    </a>
                    {socialProject.liveUrl && (
                      <a
                        href={socialProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-clay/35 bg-surface hover:bg-clay hover:text-surface text-xs font-mono text-clay font-semibold transition-colors"
                      >
                        <span>Live</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Screenshot Stage */}
              <div className="lg:col-span-6 p-5 sm:p-6 border-b lg:border-b-0 lg:border-l border-edge bg-canvas-deep flex items-center order-1 lg:order-2">
                <div
                  onClick={() => setSelectedProject(socialProject)}
                  className="w-full cursor-pointer rounded-lg border border-edge overflow-hidden bg-ink group"
                >
                  <div className="px-3 py-2 border-b border-edge bg-surface flex items-center justify-between text-[10px] font-mono text-ink-muted">
                    <span className="truncate">
                      {socialProject.liveUrl?.replace("https://", "").replace(/\/$/, "")}
                    </span>
                    <span className="text-clay font-semibold">Case Study ↗</span>
                  </div>
                  {socialProject.imagePath && (
                    <div className="aspect-[16/10] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={socialProject.imagePath}
                        alt={`${socialProject.title} screenshot`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* PROJECT 03 — Webtech Blog (Editorial Publication Frame) */}
        {blogProject && (
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{
              duration: 0.5,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-xl border border-edge bg-surface p-5 sm:p-7 space-y-6 shadow-xs transition-shadow duration-300 hover:shadow-lg"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge pb-4">
              <div className="space-y-1">
                <span className="font-mono text-xs font-bold text-brand">
                  {blogProject.projectNumber} · {blogProject.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-ink">
                  {blogProject.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded border border-edge bg-canvas font-mono text-[10px] uppercase tracking-wider text-brand font-semibold">
                  {blogProject.status}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(blogProject)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-brand hover:bg-brand-hover text-surface font-mono text-xs font-semibold transition-colors"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-sm text-ink-muted leading-relaxed">
                  {blogProject.description}
                </p>

                <ul className="space-y-1.5">
                  {blogProject.features.slice(0, 4).map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs sm:text-sm text-ink"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="p-3 rounded-md border border-edge bg-canvas text-xs text-ink-muted">
                  <span className="font-mono text-[10px] uppercase text-clay font-bold block mb-1">
                    Engineering Challenge
                  </span>
                  {blogProject.technicalChallenges[0]}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {blogProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded border border-edge bg-canvas font-mono text-[11px] text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <a
                    href={blogProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-edge bg-canvas hover:border-brand text-xs font-mono text-ink transition-colors"
                  >
                    <Github className="w-3.5 h-3.5 text-brand" />
                    <span>Repo</span>
                  </a>
                  {blogProject.liveUrl && (
                    <a
                      href={blogProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-brand/30 bg-brand-soft hover:bg-brand hover:text-surface text-xs font-mono text-brand font-semibold transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7">
                {blogProject.imagePath && (
                  <div
                    onClick={() => setSelectedProject(blogProject)}
                    className="cursor-pointer rounded-lg border border-edge overflow-hidden bg-ink group"
                  >
                    <div className="px-3 py-2 border-b border-edge bg-canvas-alt flex items-center justify-between text-[10px] font-mono text-ink-muted">
                      <span>
                        {blogProject.liveUrl?.replace("https://", "").replace(/\/$/, "")}
                      </span>
                      <span className="text-brand font-semibold">MERN + OTP Auth</span>
                    </div>
                    <div className="aspect-[16/9] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={blogProject.imagePath}
                        alt={`${blogProject.title} screenshot`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.article>
        )}
      </div>

      {/* Animated Case Study Drawer */}
      <ProjectDetailsDrawer
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
