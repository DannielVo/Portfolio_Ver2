"use client";

import { useState } from "react";
import type { ProjectItem } from "@/lib/portfolio-data";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import Footer from "@/components/Footer";
import {
  ContactModal,
  ProjectModal,
  ResumeModal,
} from "@/components/PortfolioModals";
import BackToTopButton from "@/components/BackToTopButton";

export default function PortfolioPageClient() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(
    null,
  );

  const handleToggleSkill = (skillName: string) => {
    setSelectedSkill((prev) => (prev === skillName ? null : skillName));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 print:hidden">
        <HeroSection
          onOpenResume={() => setResumeOpen(true)}
          onOpenContact={() => setContactOpen(true)}
        />
        <AboutSection />
        <EducationSection />
        <SkillsSection
          selectedSkill={selectedSkill}
          onSelectSkill={handleToggleSkill}
        />
        <ProjectsSection
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
          onInspectProject={setInspectedProject}
        />
      </main>

      <Footer
        onOpenResume={() => setResumeOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      <BackToTopButton />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      <ProjectModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />
    </div>
  );
}
