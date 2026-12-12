"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { NAV_ITEMS } from "@/lib/portfolio-data";

export default function Header() {
  const [activeSection, setActiveSection] = useState<string>("hello");
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleCloseDrawer = () => {
    setMobileOpen(false);
    setTimeout(() => menuBtnRef.current?.focus(), 0);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-[var(--header-height)] shrink-0 bg-background/90 backdrop-blur-sm border-b border-border print:hidden">
        <div className="max-w-[1200px] mx-auto h-full px-6 md:px-12 flex items-center justify-between gap-8">
          <a
            href="#hello"
            className="text-[22px] font-bold leading-[1.3] text-heading whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-[6px] hover:text-primary transition-colors duration-300"
          >
            Trong Vo
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : "false"}
                  className={`nav-link text-[14px] font-medium leading-[1.5] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-[6px] ${
                    isActive ? "text-primary" : "text-body hover:text-primary"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            ref={menuBtnRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen(true)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 bg-surface text-heading border border-border rounded-[8px] hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleCloseDrawer}
              className="fixed inset-0 bg-[#080D10]/80 backdrop-blur-xs"
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-nav-title"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-surface text-body border-l border-border p-6 flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <span
                  id="mobile-nav-title"
                  className="text-[22px] font-bold leading-[1.3] text-heading"
                >
                  Danniel <span className="text-primary">Vo</span>
                </span>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={handleCloseDrawer}
                  className="inline-flex items-center justify-center w-11 h-11 bg-background text-body border border-border rounded-[8px] hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-3"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className={`py-2.5 px-3 rounded-[8px] text-[15px] font-medium transition-colors ${
                        isActive
                          ? "text-primary bg-background/60"
                          : "text-body hover:text-primary hover:bg-background/40"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
