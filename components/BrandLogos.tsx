import { Compass, Terminal } from 'lucide-react';

export function SkillBrandLogo({ logoKey }: { logoKey: string }) {
  switch (logoKey) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#FFFFFF" />
          <path
            d="M9.5 16V8l7.5 9.8M15 8v5"
            stroke="#080D10"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6" />
          <path
            d="M7.5 11.5h4.5m-2.25 0v6.5m4.25-1.2c.6.7 1.4 1.1 2.4 1.1 1.2 0 2-.6 2-1.5 0-1-.8-1.3-2-1.7-1.1-.4-1.8-.8-1.8-1.8 0-1 .9-1.6 2-1.6.9 0 1.6.3 2.1.8"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
          <path
            d="M10.5 11.5v4.8c0 1.2-.7 1.8-1.7 1.8-.8 0-1.3-.4-1.6-1m6.3-.3c.5.7 1.3 1.2 2.3 1.2 1.1 0 1.9-.6 1.9-1.5 0-1-.7-1.3-1.8-1.7-1.1-.4-1.8-.8-1.8-1.8 0-1 .8-1.6 1.9-1.6.8 0 1.4.3 1.9.8"
            stroke="#080D10"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#E34F26" />
          <path d="M12 19.5l4.8-1.5 1.1-13H12v14.5z" fill="#EF652A" />
          <path
            d="M8.5 7.5h7l-.3 2.5h-4.1l.2 2h3.7l-.5 4.5-2.5.8-2.5-.8-.2-2h2l.1.9.6.2.7-.2.2-1.5H8.9L8.5 7.5z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#1572B6" />
          <path d="M12 19.5l4.8-1.5 1.1-13H12v14.5z" fill="#33A9DC" />
          <path
            d="M8.5 7.5h7l-.3 2.5h-4.1l.2 2h3.7l-.5 4.5-2.5.8-2.5-.8-.2-2h2l.1.9.6.2.7-.2.2-1.5H8.9L8.5 7.5z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'tailwindcss':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#06B6D4" aria-hidden="true">
          <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-1-2.1-2.2-4.6-2.2z" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" fill="#339933" />
          <path
            d="M12 7.5v9m0-9l4 2.3v4.4L12 16.5"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            fill="none"
          />
        </svg>
      );
    case 'expressjs':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="3" stroke="#EBF6F9" strokeWidth="1.5" />
          <path
            d="M6.5 15l3.5-6m0 6L6.5 9m6 6l4-6m-4 0l4 6"
            stroke="#EBF6F9"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path
            d="M12 3c-3 0-3.5 1.3-3.5 2.7V8h5v1H6.5C4.5 9 3 10.5 3 12.5v2c0 2 1.5 3.5 3.5 3.5H8v-2.2c0-1.8 1.5-3.3 3.3-3.3h4.2c1.4 0 2.5-1.1 2.5-2.5V5.7C18 4.3 15.5 3 12 3z"
            fill="#3776AB"
          />
          <path
            d="M12 21c3 0 3.5-1.3 3.5-2.7V16h-5v-1h7c2 0 3.5-1.5 3.5-3.5v-2c0-2-1.5-3.5-3.5-3.5H16v2.2c0 1.8-1.5 3.3-3.3 3.3H8.5C7.1 11.5 6 12.6 6 14v4.3C6 19.7 8.5 21 12 21z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#009688" />
          <path d="M13 6l-5 7h4l-1 5 5-7h-4l1-5z" fill="#FFFFFF" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path
            d="M12 3c-4.5 0-7.5 3-7.5 7 0 3.2 2 5.8 4.5 6.8v3.2l3-1.5 3 1.5v-3.2c2.5-1 4.5-3.6 4.5-6.8 0-4-3-7-7.5-7z"
            fill="#4169E1"
          />
          <circle cx="9.5" cy="9.5" r="1" fill="#FFFFFF" />
          <circle cx="14.5" cy="9.5" r="1" fill="#FFFFFF" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path d="M12 2s5 5 5 11c0 4-2.5 7-5 8.5-2.5-1.5-5-4.5-5-8.5 0-6 5-11 5-11z" fill="#47A248" />
          <path d="M12 5v16" stroke="#B0C1C8" strokeWidth="1.2" />
        </svg>
      );
    case 'pytest':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <rect x="4" y="4" width="4" height="16" rx="1" fill="#0A9EDC" />
          <rect x="10" y="7" width="4" height="13" rx="1" fill="#F7DF1E" />
          <rect x="16" y="10" width="4" height="10" rx="1" fill="#47A248" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path
            d="M3 13h17c-.5 4-3.5 6.5-8.5 6.5S4 17 3 13zm4-3h2.5v2.5H7V10zm3.5 0H13v2.5h-2.5V10zm3.5 0h2.5v2.5H14V10zm-3.5-3H13v2.5h-2.5V7z"
            fill="#2496ED"
          />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path
            d="M5 15.5c4.5 3 9.5 3 14 0"
            stroke="#FF9900"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M17.5 14.5l2 1-1 2"
            stroke="#FF9900"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M7 11l1.5-4.5L10 11m-2.5-1.2h2m2.5 1.2l1-4.5 1.2 4.5 1.2-4.5 1 4.5"
            stroke="#EBF6F9"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    case 'nginx':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" fill="#009639" />
          <path
            d="M8.5 16V8l7 8V8"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path d="M12 2l10 10-10 10L2 12 12 2z" fill="#F05032" />
          <circle cx="12" cy="9" r="1.5" fill="#FFFFFF" />
          <circle cx="12" cy="15" r="1.5" fill="#FFFFFF" />
          <circle cx="15.5" cy="12" r="1.5" fill="#FFFFFF" />
          <path d="M12 9v6m0-6l3.5 3" stroke="#FFFFFF" strokeWidth="1.3" />
        </svg>
      );
    case 'github':
      return <GitHubBrandMark className="w-5 h-5 text-white" />;
    case 'bash':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="3" fill="#293137" stroke="#4EAA25" strokeWidth="1.3" />
          <path
            d="M6.5 9.5L10 12l-3.5 2.5M12 15h5"
            stroke="#4EAA25"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path d="M12 2c1 5 5 9 10 10-5 1-9 5-10 10-1-5-5-9-10-10 5-1 9-5 10-10z" fill="#8E75B2" />
        </svg>
      );
    case 'codex':
      return <Terminal className="w-5 h-5 text-primary" aria-hidden="true" />;
    case 'spec':
      return <Compass className="w-5 h-5 text-primary" aria-hidden="true" />;
    default:
      return <Terminal className="w-5 h-5 text-primary" aria-hidden="true" />;
  }
}

export function GitHubBrandMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export function LinkedInBrandMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}
