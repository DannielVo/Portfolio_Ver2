"use client";

import { useState } from "react";
import Image from "next/image";
import { GraduationCap, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { EDUCATION_ITEMS, type EducationItem } from "@/lib/portfolio-data";

function EducationCard({ item }: { item: EducationItem }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{
        opacity: 0.2,
        x: item.side === "left" ? -14 : 14,
      }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.4,
        delay: item.side === "right" ? 0.1 : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex flex-col bg-surface border border-border rounded-[12px] overflow-hidden hover:border-primary transition-colors duration-200"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-background">
        {!imgError ? (
          <Image
            src={item.imageUrl}
            alt={item.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 540px"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center bg-surface">
            <GraduationCap
              className="w-9 h-9 text-primary"
              aria-hidden="true"
            />
            <span className="text-[14px] font-medium text-heading">
              {item.institution}
            </span>
          </div>
        )}
        <div
          className="absolute inset-0 bg-background/10 pointer-events-none"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-col p-6 gap-2">
        <span className="text-[14px] font-normal leading-[1.5] text-primary tabular-nums">
          {item.period}
        </span>
        <h3 className="text-[20px] font-semibold leading-[1.4] text-heading">
          {item.institution}
        </h3>
        <p className="text-[14px] font-medium leading-[1.5] text-heading">
          {item.degree}
        </p>

        {item.major && (
          <p className="text-[16px] font-normal leading-[1.6] text-body">
            {item.major}
          </p>
        )}

        {item.courses && (
          <ul className="flex flex-col gap-1 text-[16px] font-normal leading-[1.6] text-body list-disc list-inside">
            {item.courses.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        )}

        <p className="text-[14px] font-medium leading-[1.5] text-primary tabular-nums pt-1">
          {item.gpa}
        </p>

        <div className="pt-2 border-t border-border flex items-center gap-1 text-[14px] font-normal leading-[1.5] text-muted">
          <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{item.location}</span>
        </div>
      </div>
    </motion.article>
  );
}

export default function EducationSection() {
  const leftItem = EDUCATION_ITEMS[0];
  const rightItem = EDUCATION_ITEMS[1];

  return (
    <motion.section
      id="education"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="portfolio-section max-w-[1200px] mx-auto px-6 md:px-12 pb-28"
    >
      <div className="flex items-center gap-6 mb-8">
        <h2 className="text-[32px] font-semibold leading-[1.25] tracking-[-0.03em] text-heading whitespace-nowrap">
          Education
        </h2>
        <div className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>

      <div className="flex flex-col">
        {/* Milestone 1 */}
        <div className="grid grid-cols-[24px_1fr] md:grid-cols-[1fr_48px_1fr] gap-x-4 md:gap-x-0 pb-6 md:pb-0">
          <div className="relative flex justify-center md:col-start-2 md:row-start-1">
            <div
              className="w-px bg-border absolute top-9 bottom-0 left-1/2 -translate-x-1/2"
              aria-hidden="true"
            />
            <div
              className="hidden md:block h-px w-6 bg-border absolute top-9 right-1/2"
              aria-hidden="true"
            />
            <div
              className="md:hidden h-px w-3 bg-border absolute top-9 left-1/2"
              aria-hidden="true"
            />
            <span
              className="absolute top-9 -translate-y-1/2 w-3 h-3 rounded-full bg-primary ring-4 ring-primary/20 z-10 shrink-0"
              aria-hidden="true"
            />
          </div>

          <div className="md:col-start-1 md:row-start-1 md:pr-6">
            <EducationCard item={leftItem} />
          </div>
        </div>

        {/* Milestone 2 */}
        <div className="grid grid-cols-[24px_1fr] md:grid-cols-[1fr_48px_1fr] gap-x-4 md:gap-x-0 md:-mt-20">
          <div className="relative flex justify-center md:col-start-2 md:row-start-1">
            <div
              className="w-px bg-border absolute top-0 h-9 left-1/2 -translate-x-1/2"
              aria-hidden="true"
            />
            <div
              className="hidden md:block h-px w-6 bg-border absolute top-9 left-1/2"
              aria-hidden="true"
            />
            <div
              className="md:hidden h-px w-3 bg-border absolute top-9 left-1/2"
              aria-hidden="true"
            />
            <span
              className="absolute top-9 -translate-y-1/2 w-3 h-3 rounded-full bg-primary ring-4 ring-primary/20 z-10 shrink-0"
              aria-hidden="true"
            />
          </div>

          <div className="md:col-start-3 md:row-start-1 md:pl-6">
            <EducationCard item={rightItem} />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
