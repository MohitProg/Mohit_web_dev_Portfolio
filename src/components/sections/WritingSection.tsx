"use client";

import React, { useState } from "react";
import { ArrowRight, Clock, ExternalLink } from "lucide-react";
import { ENGINEERING_NOTES, NoteArticle, PERSONAL_INFO } from "@/data/portfolioData";
import { ArticleReaderModal } from "./ArticleReaderModal";

export const WritingSection: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<NoteArticle | null>(
    null
  );

  return (
    <section
      id="writing"
      aria-label="Writing and Engineering Notes"
      className="min-h-full bg-canvas text-ink py-12 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b-2 border-ink pb-8">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand block">
              08 · Writing &amp; Technical Notes
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
              Engineering Journal.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:items-end gap-2">
            <p className="text-sm text-ink-muted leading-relaxed sm:text-right">
              Existing technical notes on backend workflows, WebSockets, databases, and DSA
              practice.
            </p>
            <a
              href={PERSONAL_INFO.blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-brand hover:underline"
            >
              <span>Visit Webtech Blog</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Editorial List Layout */}
        <div className="divide-y divide-edge border-b border-edge">
          {ENGINEERING_NOTES.map((note, idx) => (
            <article
              key={note.id}
              className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start group"
            >
              {/* Meta Column */}
              <div className="lg:col-span-3 space-y-1.5 font-mono text-xs">
                <span className="text-ink-muted block">
                  0{idx + 1} · {note.date}
                </span>
                <span className="inline-block px-2.5 py-0.5 rounded border border-edge bg-surface text-brand font-semibold">
                  {note.category}
                </span>
                <div className="flex items-center gap-1.5 text-ink-muted pt-1">
                  <Clock className="w-3.5 h-3.5 text-clay" />
                  <span>{note.readTime}</span>
                </div>
              </div>

              {/* Main Editorial Column */}
              <div className="lg:col-span-6 space-y-2.5">
                <h3
                  onClick={() => setSelectedArticle(note)}
                  className="text-xl sm:text-2xl font-extrabold text-ink group-hover:text-brand transition-colors cursor-pointer leading-snug"
                >
                  {note.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {note.description}
                </p>
              </div>

              {/* Action Column */}
              <div className="lg:col-span-3 flex flex-wrap lg:flex-col lg:items-end justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(note)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-brand hover:bg-brand-hover text-surface font-mono text-xs font-semibold transition-colors"
                >
                  <span>Read Note</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                {note.externalUrl && (
                  <a
                    href={note.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted hover:text-brand"
                  >
                    <span>Webtech Blog</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <ArticleReaderModal
        article={selectedArticle}
        isOpen={Boolean(selectedArticle)}
        onClose={() => setSelectedArticle(null)}
      />
    </section>
  );
};
