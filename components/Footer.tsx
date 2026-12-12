'use client';

import { ArrowUp, FileText, Mail } from 'lucide-react';
import { CONTACT_INFO } from '@/lib/portfolio-data';
import { LinkedInBrandMark } from '@/components/BrandLogos';

interface FooterProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export default function Footer({ onOpenResume, onOpenContact }: FooterProps) {
  const handleBackToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="border-t border-border print:hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[14px] font-normal leading-[1.5] text-muted">
          © 2026 Danniel Vo.
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            aria-label="Resume"
            className="inline-flex items-center justify-center w-11 h-11 text-body hover:text-primary rounded-[8px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150 cursor-pointer"
          >
            <FileText className="w-5 h-5" aria-hidden="true" />
          </button>

          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center justify-center w-11 h-11 text-body hover:text-primary rounded-[8px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
          >
            <LinkedInBrandMark className="w-5 h-5" />
          </a>

          <button
            type="button"
            onClick={onOpenContact}
            aria-label="Email"
            className="inline-flex items-center justify-center w-11 h-11 text-body hover:text-primary rounded-[8px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150 cursor-pointer"
          >
            <Mail className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to Top"
            className="inline-flex items-center justify-center w-11 h-11 text-body border border-border rounded-[8px] hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150 ml-1 cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
