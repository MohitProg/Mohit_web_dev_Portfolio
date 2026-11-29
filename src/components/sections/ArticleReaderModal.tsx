'use client';

import React, { useEffect } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X, Calendar, Clock, BookOpen, CheckCircle, ArrowLeft } from 'lucide-react';
import { NoteArticle } from '@/data/portfolioData';

interface ArticleReaderModalProps {
  article: NoteArticle | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ArticleReaderModal: React.FC<ArticleReaderModalProps> = ({
  article,
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!article) return null;

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogPrimitive.Portal>
        {/* Backdrop */}
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[#252A25]/60 backdrop-blur-xs transition-opacity duration-200" />

        {/* Modal Content */}
        <DialogPrimitive.Content
          className="fixed inset-y-0 right-0 z-50 w-full max-w-3xl bg-[#EAE7DE] border-l border-[#D2CCBE] shadow-2xl flex flex-col focus:outline-none animate-in slide-in-from-right duration-250 ease-out"
          aria-describedby="article-desc"
        >
          {/* Header Bar */}
          <div className="p-6 border-b border-[#D2CCBE] bg-[#E2DED2] flex items-center justify-between gap-4 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#62665E] hover:text-[#252A25] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Notes</span>
            </button>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#355C45] px-2.5 py-0.5 rounded border border-[#D2CCBE] bg-[#F0EDE5]">
                {article.category}
              </span>
              <DialogPrimitive.Close
                onClick={onClose}
                className="p-1.5 rounded-md border border-[#D2CCBE] bg-[#F0EDE5] hover:bg-[#D2CCBE]/60 text-[#252A25] transition-colors"
                aria-label="Close article modal"
              >
                <X className="w-4 h-4" />
              </DialogPrimitive.Close>
            </div>
          </div>

          {/* Scrollable Article Body */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 font-sans">
            {/* Meta Strip */}
            <div className="flex items-center gap-4 text-xs font-mono text-[#62665E]">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>{article.date}</span>
              </div>
              <span>·</span>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{article.readTime}</span>
              </div>
              <span>·</span>
              <span>By Mohit Sharma</span>
            </div>

            {/* Title & Description */}
            <div className="space-y-3">
              <DialogPrimitive.Title className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#252A25] tracking-tight leading-[1.2]">
                {article.title}
              </DialogPrimitive.Title>
              <p id="article-desc" className="text-base text-[#62665E] leading-relaxed">
                {article.description}
              </p>
            </div>

            {/* Key Takeaways Box */}
            <div className="p-5 rounded-lg border border-[#D2CCBE] bg-[#F0EDE5] space-y-3 shadow-xs">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#355C45]" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#355C45]">
                  Core Takeaways &amp; Architecture Highlights
                </span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#252A25]">
                {article.summaryPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#355C45] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Formatted Article Content Sections */}
            <div className="space-y-8 pt-4 border-t border-[#D2CCBE]">
              {article.sections.map((section, idx) => (
                <div key={idx} className="space-y-3">
                  <h3 className="text-lg sm:text-xl font-bold text-[#252A25] tracking-tight">
                    {section.heading}
                  </h3>
                  <p className="text-sm sm:text-base text-[#62665E] leading-relaxed">
                    {section.content}
                  </p>

                  {section.codeSnippet && (
                    <div className="mt-3 rounded-md border border-[#D2CCBE]/50 bg-[#252A25] text-[#F0EDE5] p-4 font-mono text-xs overflow-x-auto leading-relaxed shadow-xs">
                      <pre>
                        <code>{section.codeSnippet}</code>
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Author Sign-Off */}
            <div className="pt-8 border-t border-[#D2CCBE] flex items-center justify-between text-xs font-mono text-[#62665E]">
              <div>
                <p className="font-sans font-bold text-[#252A25] text-sm">
                  Written by Mohit Sharma
                </p>
                <p className="text-[#62665E]">Software Developer · Full Stack Systems</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded border border-[#D2CCBE] bg-[#F0EDE5] hover:bg-[#D2CCBE]/60 text-[#252A25] transition-colors"
              >
                Finished Reading
              </button>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};
