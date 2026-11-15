'use client';

import React from 'react';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { FileText, Printer, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onOpenChange }) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90dvh] flex flex-col p-6">
        <DialogHeader className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <DialogTitle className="text-base font-bold">
                Resume / Curriculum Vitae
              </DialogTitle>
              <DialogDescription className="text-xs">
                {PERSONAL_INFO.name} • {PERSONAL_INFO.title}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Preview Frame */}
        <div className="flex-1 min-h-[350px] sm:min-h-[460px] w-full rounded-lg border border-border overflow-hidden bg-muted/40 relative">
          <iframe
            src="/resume"
            title="Resume Preview"
            className="w-full h-full border-0 rounded-lg bg-white"
          />
        </div>

        {/* Modal Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <span className="text-[11px] font-mono text-muted-foreground hidden sm:inline">
            A4 Executive Recruiter &amp; ATS-Compliant Format
          </span>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Link href="/resume" className="flex-1 sm:flex-initial">
              <Button variant="outline" className="w-full gap-1.5 text-xs h-8">
                <span>Open Full Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Button>
            </Link>

            <Link href="/resume" className="flex-1 sm:flex-initial">
              <Button variant="default" className="w-full gap-1.5 text-xs h-8">
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Download PDF</span>
              </Button>
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
