"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTopButton() {
  const handleBackToTop = () => {
    const modalOpen = Array.from(
      document.querySelectorAll<HTMLElement>(
        '[role="dialog"][aria-modal="true"]',
      ),
    ).some((dialog) => dialog.getClientRects().length > 0);

    if (modalOpen) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={handleBackToTop}
      className="fixed z-30 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-[calc(1rem+env(safe-area-inset-right,0px))] md:bottom-[calc(2rem+env(safe-area-inset-bottom,0px))] md:right-[calc(2rem+env(safe-area-inset-right,0px))] inline-flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full border border-primary/40 bg-background text-primary hover:bg-surface hover:border-primary hover:text-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary transition-all duration-300 motion-reduce:transition-none cursor-pointer print:hidden hover:-translate-y-1"
    >
      <ArrowUp className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
    </button>
  );
}
