'use client';

import { useEffect, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Printer,
  Send,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CONTACT_INFO,
  EDUCATION_ITEMS,
  FEATURED_PROJECTS,
  SKILL_CATEGORIES,
  type ProjectItem,
} from '@/lib/portfolio-data';
import { GitHubBrandMark } from '@/components/BrandLogos';
import wepotImg from '@/src/assets/images/wepot_project_preview_1797078970898.jpg';
import gomindImg from '@/src/assets/images/gomind_project_preview_1797078971221.jpg';
import readexaImg from '@/src/assets/images/readexa_project_preview_1797078970072.jpg';

const PROJECT_IMAGES: Record<ProjectItem['imageKey'], StaticImageData> = {
  wepot: wepotImg,
  gomind: gomindImg,
  readexa: readexaImg,
};

function ModalShell({
  isOpen,
  onClose,
  titleId,
  maxWidthClass = 'max-w-2xl',
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  titleId: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#080D10]/85 backdrop-blur-xs print:hidden"
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 w-full ${maxWidthClass} max-h-[90vh] overflow-y-auto bg-surface border border-border rounded-[12px] text-body shadow-2xl print:max-h-none print:overflow-visible print:border-0 print:shadow-none`}
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function ResumeModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const handleDownloadMarkdown = () => {
    const md = [
      `# ${CONTACT_INFO.name} — ${CONTACT_INFO.role}`,
      `${CONTACT_INFO.location} | ${CONTACT_INFO.email}`,
      '',
      '## Summary',
      'Final-year Software Engineering student at Ton Duc Thang University passionate about building reliable web applications and solving meaningful engineering challenges.',
      '',
      '## Education',
      ...EDUCATION_ITEMS.map(
        (ed) =>
          `- **${ed.institution}** (${ed.period}) — ${ed.degree}${ed.major ? `, ${ed.major}` : ''} | ${ed.gpa} | ${ed.location}`
      ),
      '',
      '## Technical Skills',
      ...SKILL_CATEGORIES.map(
        (cat) => `- **${cat.title}**: ${cat.items.map((i) => i.name).join(', ')}`
      ),
      '',
      '## Featured Projects',
      ...FEATURED_PROJECTS.map(
        (p) =>
          `- **${p.title}** (${p.category}): ${p.summary} [${p.techStack.join(', ')}]`
      ),
    ].join('\n');

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Danniel_Vo_Resume.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} titleId="resume-modal-title" maxWidthClass="max-w-3xl">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-surface/95 backdrop-blur-xs border-b border-border print:hidden">
        <div>
          <h2 id="resume-modal-title" className="text-[18px] font-semibold text-heading">
            Curriculum Vitae
          </h2>
          <p className="text-[13px] text-muted">
            {CONTACT_INFO.name} · {CONTACT_INFO.role}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="inline-flex items-center gap-1.5 h-9 px-3 bg-background text-heading border border-border rounded-[8px] text-[13px] font-medium hover:border-primary hover:text-primary transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 h-9 px-3 bg-primary text-on-primary rounded-[8px] text-[13px] font-medium hover:bg-primary-hover transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Print PDF</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="inline-flex items-center justify-center w-9 h-9 bg-background text-body border border-border rounded-[8px] hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1 pb-4 border-b border-border">
          <h3 className="text-[28px] font-bold tracking-[-0.02em] text-heading">
            {CONTACT_INFO.name}
          </h3>
          <p className="text-[15px] font-medium text-primary">{CONTACT_INFO.role}</p>
          <p className="text-[14px] text-muted">
            {CONTACT_INFO.location} · {CONTACT_INFO.email}
          </p>
        </div>

        <section className="flex flex-col gap-2">
          <h4 className="text-[14px] font-semibold text-heading">Profile</h4>
          <p className="text-[14px] leading-[1.6] text-body">
            Final-year Software Engineering student at Ton Duc Thang University with a strong interest in full-stack development, distributed workflows, and software engineering best practices.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h4 className="text-[14px] font-semibold text-heading">Education</h4>
          {EDUCATION_ITEMS.map((ed) => (
            <div key={ed.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-2 border-b border-border/60 last:border-b-0">
              <div>
                <p className="text-[15px] font-medium text-heading">{ed.institution}</p>
                <p className="text-[13px] text-body">
                  {ed.degree}
                  {ed.major ? ` · ${ed.major}` : ''} · {ed.location}
                </p>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <p className="text-[13px] text-primary tabular-nums">{ed.period}</p>
                <p className="text-[13px] font-medium text-heading tabular-nums">{ed.gpa}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-3">
          <h4 className="text-[14px] font-semibold text-heading">Technical Stack</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id} className="p-3 bg-background border border-border rounded-[8px]">
                <p className="text-[13px] font-medium text-primary mb-1">{cat.title}</p>
                <p className="text-[13px] text-body leading-[1.5]">
                  {cat.items.map((item) => item.name).join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h4 className="text-[14px] font-semibold text-heading">Selected Projects</h4>
          {FEATURED_PROJECTS.map((project) => (
            <div key={project.id} className="flex flex-col gap-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-[15px] font-medium text-heading">{project.title}</p>
                <span className="text-[12px] text-primary">{project.category}</span>
              </div>
              <p className="text-[13px] leading-[1.6] text-body">{project.summary}</p>
            </div>
          ))}
        </section>
      </div>
    </ModalShell>
  );
}

export function ContactModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
    onClose();
  };

  return (
    <ModalShell isOpen={isOpen} onClose={handleResetAndClose} titleId="contact-modal-title" maxWidthClass="max-w-lg">
      <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-border">
        <div>
          <h2 id="contact-modal-title" className="text-[18px] font-semibold text-heading">
            Get in Touch
          </h2>
          <p className="text-[13px] text-muted">
            Direct email or quick inquiry
          </p>
        </div>
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close contact dialog"
          className="inline-flex items-center justify-center w-9 h-9 bg-background text-body border border-border rounded-[8px] hover:border-primary hover:text-primary transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between gap-3 p-3.5 bg-background border border-border rounded-[8px]">
          <div className="flex items-center gap-2.5 min-w-0">
            <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="text-[14px] text-heading truncate">{CONTACT_INFO.email}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 h-8 px-3 bg-surface border border-border rounded-[6px] text-[12px] font-medium text-heading hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="inline-flex items-center gap-1 h-8 px-3 bg-primary text-on-primary rounded-[6px] text-[12px] font-medium hover:bg-primary-hover transition-colors"
            >
              <span>Mail App</span>
            </a>
          </div>
        </div>

        {submitted ? (
          <div className="p-5 bg-background border border-primary/50 rounded-[8px] flex flex-col gap-3">
            <p className="text-[15px] font-semibold text-heading">
              Message ready for {CONTACT_INFO.name}
            </p>
            <p className="text-[14px] text-body leading-[1.6]">
              Thank you, {senderName}. You can also launch your email client directly with your prefilled note below.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                  `Portfolio Inquiry from ${senderName}`
                )}&body=${encodeURIComponent(
                  `${message}\n\nReply to: ${senderEmail}`
                )}`}
                className="inline-flex items-center gap-1.5 h-10 px-4 bg-primary text-on-primary rounded-[8px] text-[13px] font-medium hover:bg-primary-hover transition-colors"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Send via Email Client</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="inline-flex items-center h-10 px-4 bg-surface border border-border rounded-[8px] text-[13px] font-medium text-heading hover:border-primary transition-colors cursor-pointer"
              >
                Edit Message
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-name" className="text-[13px] font-medium text-heading">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your name"
                className="h-10 px-3 bg-background border border-border rounded-[8px] text-[14px] text-heading placeholder:text-muted focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-email" className="text-[13px] font-medium text-heading">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-10 px-3 bg-background border border-border rounded-[8px] text-[14px] text-heading placeholder:text-muted focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-message" className="text-[13px] font-medium text-heading">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or engineering role..."
                className="p-3 bg-background border border-border rounded-[8px] text-[14px] text-heading placeholder:text-muted focus:outline-none focus:border-primary resize-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-primary text-on-primary rounded-[8px] text-[14px] font-medium hover:bg-primary-hover transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Compose Message</span>
            </button>
          </form>
        )}
      </div>
    </ModalShell>
  );
}

export function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  return (
    <ModalShell
      isOpen={Boolean(project)}
      onClose={onClose}
      titleId="project-modal-title"
      maxWidthClass="max-w-2xl"
    >
      {project && (
        <>
          <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-border">
            <div>
              <p className="text-[13px] font-medium text-primary">{project.category}</p>
              <h2 id="project-modal-title" className="text-[20px] font-semibold text-heading">
                {project.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex items-center justify-center w-9 h-9 bg-background text-body border border-border rounded-[8px] hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative aspect-video w-full bg-background border-b border-border overflow-hidden">
            <Image
              src={PROJECT_IMAGES[project.imageKey]}
              alt={project.imageAlt}
              fill
              sizes="672px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>

          <div className="p-6 flex flex-col gap-5">
            <p className="text-[15px] leading-[1.6] text-body">
              {project.description}
            </p>

            <div className="p-4 bg-background border border-border rounded-[8px]">
              <p className="text-[12px] font-medium text-primary mb-1">System Architecture</p>
              <p className="text-[13px] font-mono text-heading leading-[1.5]">
                {project.architecture}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-[14px] font-semibold text-heading">Key Engineering Highlights</p>
              <ul className="flex flex-col gap-1.5 text-[14px] text-body list-disc list-inside leading-[1.5]">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center px-2.5 py-1 bg-background border border-border rounded-[6px] text-[13px] font-medium text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-border flex flex-wrap items-center gap-3">
              {project.hasLiveDemo && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-11 px-4 bg-primary text-on-primary rounded-[8px] text-[14px] font-medium hover:bg-primary-hover transition-colors"
                >
                  <span>Visit Live Deployment</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-11 px-4 bg-background text-heading border border-border rounded-[8px] text-[14px] font-medium hover:border-primary hover:text-primary transition-colors"
              >
                <GitHubBrandMark className="w-4 h-4" />
                <span>View Source on GitHub</span>
              </a>
            </div>
          </div>
        </>
      )}
    </ModalShell>
  );
}
