"use client";

import { useState } from "react";
import Image from "next/image";
import { User, MapPin, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { CONTACT_INFO } from "@/lib/portfolio-data";
import avatar from "@/src/assets/images/avatar.jpg";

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
      {/* Section heading */}
      <div className="flex items-center gap-6 mb-8">
        <h2 className="text-[32px] font-semibold leading-[1.25] tracking-[-0.03em] text-heading whitespace-nowrap">
          About Me
        </h2>
        <div className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>

      {/* About content */}
      <div className="grid grid-cols-1 lg:grid-cols-[35fr_65fr] items-center gap-10 lg:gap-12">
        {/* Profile */}
        <div className="flex flex-col items-center justify-center gap-6">
          {/* Avatar */}
          <div className="relative w-full max-w-[240px] sm:max-w-[280px] lg:max-w-[320px] aspect-square rounded-full bg-surface border border-primary overflow-hidden flex items-center justify-center shrink-0">
            {!imgError ? (
              <Image
                src={avatar}
                alt="Portrait of Trong Vo, Software Engineer"
                fill
                sizes="(min-width: 1024px) 320px, (min-width: 640px) 280px, 240px"
                onError={() => setImgError(true)}
                className="object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 p-6 text-center">
                <User className="w-12 h-12 text-muted" aria-hidden="true" />
                <span className="text-[14px] font-normal text-muted">
                  Trong Vo
                </span>
              </div>
            )}
          </div>

          {/* Profile information */}
          <div className="flex flex-col items-center gap-2 text-center">
            <p className="text-[24px] font-semibold leading-[1.3] tracking-[-0.02em] text-heading">
              Trong Vo
            </p>

            <p className="text-[16px] font-medium leading-[1.5] text-primary">
              Software Engineer
            </p>

            <div className="flex items-center justify-center gap-1.5 text-[14px] leading-[1.5] text-muted">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ho Chi Minh City, Vietnam</span>
            </div>
          </div>
        </div>

        {/* Biography */}
        <div className="flex flex-col gap-4 min-w-0">
          <p className="text-[16px] font-normal leading-[1.6] text-body text-pretty">
            I&apos;m a final-year Software Engineering student at Ton Duc Thang
            University, passionate about building reliable, user-focused
            software.
          </p>

          <p className="text-[16px] font-normal leading-[1.6] text-body text-pretty">
            I enjoy understanding how systems work, solving technical
            challenges, and continuously improving the solutions I build.
          </p>

          <p className="text-[16px] font-normal leading-[1.6] text-body text-pretty">
            Through my academic and personal projects, I&apos;ve gained
            practical experience in full-stack development, automated testing,
            performance optimization, and cloud deployment.
          </p>

          {/* Engineering principles */}
          <div className="flex flex-col gap-3 py-1">
            <h3 className="text-[16px] font-semibold leading-[1.5] text-heading">
              My approach to software engineering:
            </h3>

            <ul className="flex flex-col gap-2 list-disc pl-5 text-[16px] font-normal leading-[1.6] text-body marker:text-primary">
              <li>Understand the problem before writing code.</li>

              <li>Build reliable and maintainable software.</li>

              <li>Validate decisions through testing and benchmarking.</li>

              <li>Use AI responsibly and take ownership of my work.</li>
            </ul>
          </div>

          <p className="text-[16px] font-normal leading-[1.6] text-body text-pretty">
            Beyond coding, my international exchange experience in Taiwan
            strengthened my adaptability, communication, and cross-cultural
            collaboration skills.
          </p>

          {/* LinkedIn */}
          <div>
            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[16px] font-medium leading-[1.6] text-primary hover:text-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-[4px] transition-colors duration-200"
            >
              <span>Connect with me on LinkedIn</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
