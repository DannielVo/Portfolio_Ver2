"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { ArrowUpRight, FileCode2, Grid3X3, QrCode, X } from "lucide-react";
import { motion } from "motion/react";
import { FEATURED_PROJECTS, type ProjectItem } from "@/lib/portfolio-data";
import { GitHubBrandMark } from "@/components/BrandLogos";
import wepotImg from "@/src/assets/images/wepot_project_preview_1797078970898.jpg";
import gomindImg from "@/src/assets/images/gomind_project_preview_1797078971221.jpg";
import readexaImg from "@/src/assets/images/readexa_project_preview_1797078970072.jpg";

const PROJECT_IMAGES: Record<ProjectItem["imageKey"], StaticImageData> = {
  wepot: wepotImg,
  gomind: gomindImg,
  readexa: readexaImg,
};

interface ProjectsSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skillName: string | null) => void;
  onInspectProject: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  selectedSkill,
  onSelectSkill,
  onInspectProject,
}: {
  project: ProjectItem;
  selectedSkill: string | null;
  onSelectSkill: (skillName: string) => void;
  onInspectProject: (project: ProjectItem) => void;
}) {
  const [imgError, setImgError] = useState(false);

  const renderFallbackIcon = () => {
    if (project.imageKey === "wepot") {
      return <QrCode className="w-9 h-9 text-primary" aria-hidden="true" />;
    }
    if (project.imageKey === "gomind") {
      return <Grid3X3 className="w-9 h-9 text-primary" aria-hidden="true" />;
    }
    return <FileCode2 className="w-9 h-9 text-primary" aria-hidden="true" />;
  };

  return (
    <article className="group flex flex-col bg-surface border border-border rounded-[12px] overflow-hidden h-full hover:-translate-y-1 hover:border-primary transition-all duration-200">
      <button
        type="button"
        onClick={() => onInspectProject(project)}
        aria-label={`Preview ${project.title} project details`}
        className="relative aspect-video w-full overflow-hidden bg-background border-b border-border text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary"
      >
        {!imgError ? (
          <Image
            src={PROJECT_IMAGES[project.imageKey]}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 540px"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center transition-transform duration-200 group-hover:scale-[1.03]">
            {renderFallbackIcon()}
            <span className="text-[14px] font-medium text-heading">
              {project.title} Preview
            </span>
          </div>
        )}
      </button>

      <div className="flex flex-col flex-1 p-6 gap-4">
        <header className="flex flex-col gap-1">
          <span className="text-[14px] font-medium leading-[1.5] text-primary">
            {project.category}
          </span>
          <h3 className="text-[20px] font-semibold leading-[1.4] text-heading">
            {project.title}
          </h3>
        </header>

        <p className="text-[16px] font-normal leading-[1.6] text-body flex-1">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => {
            const isMatched = selectedSkill === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => onSelectSkill(tech)}
                className={`inline-flex items-center px-2 py-1 rounded-[6px] text-[13px] font-medium leading-[1.5] whitespace-nowrap shrink-0 border transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                  isMatched
                    ? "bg-primary text-on-primary border-primary"
                    : "bg-background border-border text-primary hover:border-primary"
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>

        <footer className="mt-auto pt-4 border-t border-border flex flex-wrap items-center gap-4">
          {project.hasLiveDemo && (
            <button
              type="button"
              onClick={() => onInspectProject(project)}
              className="inline-flex items-center justify-center gap-1 h-11 px-4 bg-primary text-on-primary rounded-[8px] text-[14px] font-medium leading-[1.5] whitespace-nowrap shrink-0 hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-200 cursor-pointer"
            >
              <span>Take a look</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 h-11 px-4 bg-background text-heading border border-border rounded-[8px] text-[14px] font-medium leading-[1.5] whitespace-nowrap shrink-0 hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-200"
          >
            <GitHubBrandMark className="w-4 h-4" />
            <span>GitHub</span>
          </a>
        </footer>
      </div>
    </article>
  );
}

export default function ProjectsSection({
  selectedSkill,
  onSelectSkill,
  onInspectProject,
}: ProjectsSectionProps) {
  const filteredProjects = selectedSkill
    ? FEATURED_PROJECTS.filter((project) =>
        project.techStack.some(
          (tech) => tech.toLowerCase() === selectedSkill.toLowerCase(),
        ),
      )
    : FEATURED_PROJECTS;

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="portfolio-section max-w-[1200px] mx-auto px-6 md:px-12 pb-28"
    >
      <div className="flex items-center gap-6 mb-8">
        <h2 className="text-[32px] font-semibold leading-[1.25] tracking-[-0.03em] text-heading whitespace-nowrap">
          Featured Projects
        </h2>
        <div className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>

      {selectedSkill && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 px-4 py-3 bg-surface border border-border rounded-[8px]">
          <p className="text-[14px] text-body">
            Showing projects built with{" "}
            <span className="font-medium text-primary">{selectedSkill}</span> (
            <span className="tabular-nums">{filteredProjects.length}</span> of{" "}
            <span className="tabular-nums">{FEATURED_PROJECTS.length}</span>)
          </p>
          <button
            type="button"
            onClick={() => onSelectSkill(null)}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-heading hover:text-primary transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span>Clear filter</span>
          </button>
        </div>
      )}

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              selectedSkill={selectedSkill}
              onSelectSkill={(skill) =>
                onSelectSkill(selectedSkill === skill ? null : skill)
              }
              onInspectProject={onInspectProject}
            />
          ))}
        </div>
      ) : (
        <div className="bg-surface border border-border rounded-[12px] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="text-[18px] font-semibold text-heading">
              No featured project directly tags {selectedSkill}
            </h3>
            <p className="text-[14px] text-body">
              {selectedSkill} is part of my broader engineering toolkit across
              coursework and backend services.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectSkill(null)}
            className="inline-flex items-center justify-center px-4 h-10 bg-primary text-on-primary rounded-[8px] text-[14px] font-medium whitespace-nowrap shrink-0 hover:bg-primary-hover transition-colors cursor-pointer"
          >
            Show all projects
          </button>
        </div>
      )}
    </motion.section>
  );
}
