"use client";

import React, { useEffect } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  X,
  Calendar,
  Clock,
  BookOpen,
  CheckCircle,
  ArrowLeft,
  ExternalLink,
} from "lucide-react";
import { NoteArticle } from "@/data/portfolioData";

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
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!article) return null;

  return (
    <DialogPrimitive.Root
      open={isOpen}
      onOpenChange={(open) => !open && onClose()}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-xs transition-opacity duration-200" />

        <DialogPrimitive.Content
          data-no-swipe="true"
          className="fixed inset-y-0 right-0 z-50 w-full max-w-3xl bg-canvas text-ink border-l border-edge shadow-2xl flex flex-col focus:outline-none"
          aria-describedby="article-desc"
        >
          {/* Header Bar */}
          <div className="p-4 sm:p-6 border-b border-edge bg-canvas-alt flex items-center justify-between gap-3 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-ink transition-colors min-h-[36px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Writing</span>
            </button>

            <div className="flex items-center gap-2 sm:gap-3">
              <span className="font-mono text-xs text-brand px-2.5 py-0.5 rounded border border-edge bg-surface">
                {article.category}
              </span>
              <DialogPrimitive.Close
                onClick={onClose}
                className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md border border-edge bg-surface hover:border-brand text-ink transition-colors"
                aria-label="Close article modal"
              >
                <X className="w-4 h-4" />
              </DialogPrimitive.Close>
            </div>
          </div>

          {/* Scrollable Article Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-10 space-y-8 font-sans">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-ink-muted">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-brand" />
                <span>{article.date}</span>
              </div>
              <span>·</span>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-clay" />
                <span>{article.readTime}</span>
              </div>
              <span>·</span>
              <span>By Mohit Sharma</span>
            </div>

            <div className="space-y-3">
              <DialogPrimitive.Title className="text-2xl sm:text-4xl font-extrabold text-ink tracking-tight leading-[1.18] break-words">
                {article.title}
              </DialogPrimitive.Title>
              <p
                id="article-desc"
                className="text-sm sm:text-base text-ink-muted leading-relaxed"
              >
                {article.description}
              </p>
            </div>

            {/* Takeaways */}
            <div className="p-5 rounded-lg border border-edge bg-surface space-y-3 shadow-xs">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-brand" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
                  Key Takeaways
                </span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-ink">
                {article.summaryPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sections */}
            <div className="space-y-8 pt-4 border-t border-edge">
              {article.sections.map((section, idx) => (
                <div key={idx} className="space-y-3">
                  <h3 className="text-lg sm:text-xl font-bold text-ink tracking-tight">
                    {section.heading}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                    {section.content}
                  </p>

                  {section.codeSnippet && (
                    <div className="mt-3 rounded-md border border-edge/50 bg-ink text-surface p-4 font-mono text-xs overflow-x-auto leading-relaxed">
                      <pre>
                        <code>{section.codeSnippet}</code>
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="pt-8 border-t border-edge flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs font-mono text-ink-muted">
              <div>
                <p className="font-sans font-bold text-ink text-sm">
                  Written by Mohit Sharma
                </p>
                <p>Software Developer · Full Stack Engineer</p>
              </div>
              <div className="flex items-center gap-2">
                {article.externalUrl && (
                  <a
                    href={article.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-edge bg-surface hover:border-brand text-brand font-semibold"
                  >
                    <span>Webtech Blog</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded border border-edge bg-surface hover:bg-edge/60 text-ink"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};
