"use client";

import { FileText, Mail } from "lucide-react";
import { CONTACT_INFO } from "@/lib/portfolio-data";
import { LinkedInBrandMark } from "@/components/BrandLogos";

interface FooterProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export default function Footer({ onOpenResume, onOpenContact }: FooterProps) {
  return (
    <footer className="border-t border-border print:hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[14px] font-normal leading-[1.5] text-muted">
          © 2026 Danniel Vo.
        </p>

        <div className="flex items-center gap-2 pr-[calc(3.5rem+env(safe-area-inset-right,0px))] md:pr-[calc(4rem+env(safe-area-inset-right,0px))] 2xl:pr-0">
          <a
            href={CONTACT_INFO.resume}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume"
            className="inline-flex items-center justify-center w-11 h-11 text-body hover:text-primary rounded-[8px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150 cursor-pointer"
          >
            <FileText className="w-5 h-5" aria-hidden="true" />
          </a>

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
        </div>
      </div>
    </footer>
  );
}
