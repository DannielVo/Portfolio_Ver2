"use client";

import { FileText } from "lucide-react";
import { motion } from "motion/react";
import DannielKeyboard from "@/components/DannielKeyboard";
import { LinkedInBrandMark } from "./BrandLogos";
import { CONTACT_INFO } from "@/lib/portfolio-data";

interface HeroSectionProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export default function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section
      id="hello"
      className="portfolio-section max-w-[1200px] mx-auto px-6 md:px-12 pt-12 pb-28 flex flex-col justify-center"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] items-center gap-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start gap-4"
        >
          <p className="text-[16px] font-medium leading-[1.5] text-primary">
            Hello, my name is
          </p>
          <h1 className="text-[44px] sm:text-[56px] lg:text-[64px] font-bold leading-[1.1] tracking-[-0.03em] text-heading text-balance">
            Trong Vo
          </h1>
          <p className="text-[24px] lg:text-[32px] font-semibold leading-[1.25] text-body text-balance">
            Software Engineer
          </p>
          <p className="text-[16px] font-normal leading-[1.6] text-body max-w-prose text-pretty mt-1">
            Passionate about building reliable web applications and creating
            meaningful value for users. I build full-stack solutions using{" "}
            <span className="text-primary font-medium">TypeScript</span>,{" "}
            <span className="text-primary font-medium">React</span>,{" "}
            <span className="text-primary font-medium">Next.js</span>,{" "}
            <span className="text-primary font-medium">Python (FastAPI)</span>,
            and <span className="text-primary font-medium">PostgreSQL</span>.
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-5 bg-background text-heading border border-border rounded-[8px] text-[14px] font-medium leading-[1.5] whitespace-nowrap shrink-0 hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-200 cursor-pointer"
            >
              <LinkedInBrandMark
                className="w-[18px] h-[18px]"
                aria-hidden="true"
              />

              <span>LinkedIn</span>
            </a>
            <a
              href={CONTACT_INFO.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-5 bg-primary text-on-primary rounded-[8px] text-[14px] font-medium leading-[1.5] whitespace-nowrap shrink-0 hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-200 cursor-pointer"
            >
              <FileText className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center w-full"
        >
          <DannielKeyboard />
        </motion.div>
      </div>
    </section>
  );
}
