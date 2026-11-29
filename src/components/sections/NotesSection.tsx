'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Clock,
} from 'lucide-react';
import { ENGINEERING_NOTES, NoteArticle } from '@/data/portfolioData';
import { ArticleReaderModal } from './ArticleReaderModal';

export const NotesSection: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<NoteArticle | null>(null);

  return (
    <section
      id="notes"
      aria-label="Engineering Notes & Writings"
      className="py-20 sm:py-24 border-b border-[#D2CCBE] bg-[#DDD7C8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#355C45]">
              // ENGINEERING NOTES &amp; WRITINGS
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-sans tracking-tight text-[#252A25]">
            Notes on architectures, tradeoffs, and system internals.
          </h2>
          <p className="text-sm sm:text-base text-[#62665E] leading-relaxed font-sans">
            Distilling practical lessons learned while building real-world web applications,
            studying backend systems, and containerizing full-stack software.
          </p>
        </div>

        {/* Notes Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {ENGINEERING_NOTES.map((note) => (
            <article
              key={note.id}
              className="flex flex-col justify-between rounded-lg border border-[#D2CCBE] bg-[#F0EDE5] p-6 hover:border-[#355C45]/60 transition-all duration-200 group shadow-xs"
            >
              <div className="space-y-4">
                {/* Meta Bar */}
                <div className="flex items-center justify-between border-b border-[#D2CCBE] pb-3 text-xs font-mono text-[#62665E]">
                  <span className="px-2 py-0.5 rounded border border-[#D2CCBE] bg-[#EAE7DE] text-[#355C45] font-medium">
                    {note.category}
                  </span>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{note.date}</span>
                    </div>
                    <span>·</span>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{note.readTime}</span>
                    </div>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="space-y-2">
                  <h3
                    onClick={() => setSelectedArticle(note)}
                    className="text-lg sm:text-xl font-bold font-sans text-[#252A25] group-hover:text-[#355C45] transition-colors cursor-pointer"
                  >
                    {note.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#62665E] font-sans leading-relaxed">
                    {note.description}
                  </p>
                </div>

                {/* Summary points preview */}
                <div className="pt-2 space-y-1.5">
                  {note.summaryPoints.slice(0, 2).map((point, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-xs font-mono text-[#252A25]"
                    >
                      <span className="text-[#355C45]">›</span>
                      <span className="truncate">{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-6 mt-6 border-t border-[#D2CCBE] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(note)}
                  className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[#355C45] group-hover:underline"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>

                <span className="font-mono text-[11px] text-[#62665E]">
                  {note.sections.length} sections
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Reader Modal */}
      <ArticleReaderModal
        article={selectedArticle}
        isOpen={Boolean(selectedArticle)}
        onClose={() => setSelectedArticle(null)}
      />
    </section>
  );
};
