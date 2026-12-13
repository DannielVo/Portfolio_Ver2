export interface SkillItem {
  name: string;
  logoKey: string;
  logoUrl?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: SkillItem[];
}

export interface EducationItem {
  id: string;
  side: "left" | "right";
  period: string;
  institution: string;
  degree: string;
  major?: string;
  courses?: string[];
  gpa: string;
  location: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  highlights: string[];
  architecture: string;
  techStack: string[];
  imageKey: "wepot" | "gomind" | "readexa";
  imageAlt: string;
  hasLiveDemo: boolean;
  demoUrl: string;
  githubUrl: string;
}

export const NAV_ITEMS = [
  { id: "hello", label: "Hello" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
] as const;

export const CONTACT_INFO = {
  name: "Danniel Vo",
  role: "Full-stack Developer",
  email: "trongphatvo.se@gmail.com",
  linkedin: "https://www.linkedin.com/in/trongvo05/",
  resume:
    "https://drive.google.com/file/d/16nsyT8VTmjm4Ukg_23vgSbTTYcwG8ckh/view?usp=drive_link",
  github: "https://github.com/DannielVo",
  location: "Ho Chi Minh City, Vietnam",
};

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "tdtu",
    side: "left",
    period: "Aug 2023 – Present",
    institution: "Ton Duc Thang University",
    degree: "Bachelor's Degree",
    major: "Major: Software Engineering",
    gpa: "GPA: 8.31/10",
    location: "Ho Chi Minh City, Vietnam",
    imageUrl:
      "https://res.cloudinary.com/delu1glv0/image/upload/v1797094294/TDTU_da1hiu.jpg",
    imageAlt: "Ton Duc Thang University campus in Ho Chi Minh City, Vietnam",
  },
  {
    id: "ccu",
    side: "right",
    period: "Jul 2026 – Aug 2026",
    institution: "Chinese Culture University",
    degree: "International Exchange",
    courses: [
      "Information Technology Project",
      "Introduction to Computer Vision",
    ],
    gpa: "GPA: 9.3/10",
    location: "Taipei, Taiwan",
    imageUrl:
      "https://res.cloudinary.com/delu1glv0/image/upload/v1797094295/CCU-Poster-scaled_eyuzjv.jpg",
    imageAlt: "Chinese Culture University campus in Taipei, Taiwan",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "skills-frontend",
    title: "Frontend Development",
    items: [
      {
        name: "React",
        logoKey: "react",
        logoUrl:
          "https://raw.githubusercontent.com/devicons/devicon/ff435a0fff0391aefbf70d63a3fe7cfe64f82df0/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        logoKey: "nextjs",
        logoUrl:
          "https://raw.githubusercontent.com/devicons/devicon/ff435a0fff0391aefbf70d63a3fe7cfe64f82df0/icons/nextjs/nextjs-plain.svg",
      },
      {
        name: "TypeScript",
        logoKey: "typescript",
        logoUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "JavaScript",
        logoKey: "javascript",
        logoUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "HTML5",
        logoKey: "html5",
        logoUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS3",
        logoKey: "css3",
        logoUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "Tailwind CSS",
        logoKey: "tailwindcss",
        logoUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
    ],
  },
  {
    id: "skills-backend",
    title: "Backend & Database",
    items: [
      {
        name: "Node.js",
        logoKey: "nodejs",
        logoUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express.js",
        logoKey: "expressjs",
        logoUrl:
          "https://raw.githubusercontent.com/devicons/devicon/ff435a0fff0391aefbf70d63a3fe7cfe64f82df0/icons/express/express-original.svg",
      },
      {
        name: "Python",
        logoKey: "python",
        logoUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "FastAPI",
        logoKey: "fastapi",
        logoUrl:
          "https://raw.githubusercontent.com/devicons/devicon/ff435a0fff0391aefbf70d63a3fe7cfe64f82df0/icons/fastapi/fastapi-plain.svg",
      },
      {
        name: "PostgreSQL",
        logoKey: "postgresql",
        logoUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "MongoDB",
        logoKey: "mongodb",
        logoUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
    ],
  },
  {
    id: "skills-devops",
    title: "Testing & DevOps",
    items: [
      {
        name: "Pytest",
        logoKey: "pytest",
        logoUrl:
          "https://raw.githubusercontent.com/devicons/devicon/ff435a0fff0391aefbf70d63a3fe7cfe64f82df0/icons/pytest/pytest-original.svg",
      },
      {
        name: "Postman",
        logoKey: "postman",
        logoUrl:
          "https://raw.githubusercontent.com/devicons/devicon/ff435a0fff0391aefbf70d63a3fe7cfe64f82df0/icons/postman/postman-original.svg",
      },
      {
        name: "Docker",
        logoKey: "docker",
        logoUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        name: "AWS",
        logoKey: "aws",
        logoUrl:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5Z_-H8p4Me5_aLRJb6zKJbwlDbWnbRwZu9B-seAiyhySpqOyufJZB0Mc&s=10",
      },
      {
        name: "Nginx",
        logoKey: "nginx",
        logoUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg",
      },
      {
        name: "Git",
        logoKey: "git",
        logoUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        logoKey: "github",
        logoUrl:
          "https://raw.githubusercontent.com/devicons/devicon/ff435a0fff0391aefbf70d63a3fe7cfe64f82df0/icons/github/github-original.svg",
      },
      {
        name: "Bash",
        logoKey: "bash",
        logoUrl:
          "https://raw.githubusercontent.com/devicons/devicon/ff435a0fff0391aefbf70d63a3fe7cfe64f82df0/icons/bash/bash-plain.svg",
      },
    ],
  },
  {
    id: "skills-ai",
    title: "AI & Software Engineering",
    items: [
      {
        name: "Gemini API",
        logoKey: "gemini",
        logoUrl: "/icons/skills/gemini.svg",
      },
      {
        name: "Codex",
        logoKey: "codex",
        logoUrl:
          "https://raw.githubusercontent.com/devicons/devicon/ff435a0fff0391aefbf70d63a3fe7cfe64f82df0/icons/codex/codex-original.svg",
      },
      {
        name: "Spec-driven Development",
        logoKey: "spec",
      },
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "wepot",
    title: "WePot",
    category: "Full-stack Application",
    summary:
      "A multi-branch restaurant management system supporting QR-based ordering and real-time restaurant workflows.",
    description:
      "WePot connects table-side QR menus, kitchen display queues, and multi-branch inventory tracking into a single unified operational platform built for high-volume dining services.",
    highlights: [
      "Dynamic per-table QR ordering sessions with real-time kitchen ticket synchronization",
      "Role-based access across branch managers, floor staff, and kitchen stations",
      "Containerized Node.js and PostgreSQL deployment orchestrated on AWS with Nginx reverse proxy",
    ],
    architecture:
      "React + TypeScript Client -> Node.js REST & Realtime API -> PostgreSQL Multi-Tenant Schema -> Docker / AWS",
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Docker",
      "AWS",
    ],
    imageKey: "wepot",
    imageAlt:
      "WePot multi-branch restaurant QR ordering and kitchen dashboard interface",
    hasLiveDemo: false,
    demoUrl: "https://wepot.dannielvo.dev",
    githubUrl: "https://github.com/dannielvo/wepot",
  },
  {
    id: "gomind",
    title: "GoMind AI",
    category: "AI & Algorithms",
    summary:
      "A Go game powered by heuristic Minimax search and Alpha-Beta pruning. Desktop version developed; web migration in progress.",
    description:
      "GoMind AI implements classical adversarial search with positional territory heuristics, liberty counting, and move-ordering optimizations to deliver responsive tactical play.",
    highlights: [
      "Alpha-Beta pruning with iterative deepening and transposition caching for faster ply search",
      "Automated Pytest suite covering capture rules, ko detection, and scoring invariants",
      "FastAPI inference backend paired with a Next.js + TypeScript interactive board frontend",
    ],
    architecture:
      "Next.js Board UI -> FastAPI Move Engine -> Python Minimax + Alpha-Beta Search Core",
    techStack: ["Python", "Pytest", "Next.js", "TypeScript", "FastAPI"],
    imageKey: "gomind",
    imageAlt:
      "GoMind AI digital Go board and Minimax search tree evaluation interface",
    hasLiveDemo: true,
    demoUrl: "https://youtu.be/r2gwfIkA1Qw",
    githubUrl: "https://github.com/DannielVo/GoMind_AI_PC",
  },
  {
    id: "readexa",
    title: "Readexa",
    category: "Frontend Application",
    summary:
      "A GitHub profile README generator with live Markdown preview and export functionality.",
    description:
      "Readexa streamlines crafting clean, structured GitHub profile READMEs with composable section builders, instant split-pane Markdown rendering, and one-click clipboard or file export.",
    highlights: [
      "Composable profile sections for bio, tech stack badges, featured repositories, and stats",
      "Zero-latency split-pane Markdown editor with live GitHub-flavored preview",
      "One-click Markdown copy and downloadable README.md export",
    ],
    architecture:
      "React Component Builder -> Deterministic Markdown Compiler -> Live Split-Pane Preview & Exporter",
    techStack: ["React", "TypeScript", "Tailwind CSS"],
    imageKey: "readexa",
    imageAlt:
      "Readexa split-pane GitHub README markdown editor and live preview",
    hasLiveDemo: true,
    demoUrl: "https://readexa.netlify.app/",
    githubUrl: "https://github.com/DannielVo/Readexa",
  },
];
