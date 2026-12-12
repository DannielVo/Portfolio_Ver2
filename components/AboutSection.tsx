"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, User } from "lucide-react";
import { motion } from "motion/react";
import { CONTACT_INFO } from "@/lib/portfolio-data";
import developerPortrait from "@/src/assets/images/developer_portrait_1797078972707.jpg";

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="portfolio-section max-w-[1200px] mx-auto px-6 md:px-12 pb-28"
    >
      <div className="flex items-center gap-6 mb-8">
        <h2 className="text-[32px] font-semibold leading-[1.25] tracking-[-0.03em] text-heading whitespace-nowrap">
          About Me
        </h2>
        <div className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[35fr_65fr] items-center gap-12">
        <div className="flex justify-center md:justify-start">
          <div className="relative w-[260px] h-[260px] rounded-full bg-surface border border-primary overflow-hidden flex items-center justify-center shrink-0">
            {!imgError ? (
              <Image
                src={developerPortrait}
                alt="Portrait of Danniel Vo, Full-stack Developer"
                fill
                sizes="260px"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 p-6 text-center">
                <User className="w-12 h-12 text-muted" aria-hidden="true" />
                <span className="text-[14px] font-normal text-muted">
                  Danniel Vo
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4 max-w-prose">
          <p className="text-[16px] font-normal leading-[1.6] text-body text-pretty">
            I&apos;m a final-year Software Engineering student at Ton Duc Thang
            University with a strong interest in full-stack development and
            software engineering.
          </p>
          <p className="text-[16px] font-normal leading-[1.6] text-body text-pretty">
            I enjoy solving technical challenges, exploring new technologies,
            and building reliable, maintainable software.
          </p>
          <p className="text-[16px] font-normal leading-[1.6] text-body text-pretty">
            You can learn more about my professional journey through{" "}
            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary underline underline-offset-4 hover:text-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-[6px]"
            >
              <span>my LinkedIn profile</span>
              <ExternalLink className="w-[15px] h-[15px]" aria-hidden="true" />
            </a>
            .
          </p>
        </div>
      </div>
    </motion.section>
  );
}
