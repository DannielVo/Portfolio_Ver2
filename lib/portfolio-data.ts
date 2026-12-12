export interface SkillItem {
  name: string;
  logoKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: SkillItem[];
}

export interface EducationItem {
  id: string;
  side: 'left' | 'right';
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
  imageKey: 'wepot' | 'gomind' | 'readexa';
  imageAlt: string;
  hasLiveDemo: boolean;
  demoUrl: string;
  githubUrl: string;
}

export const NAV_ITEMS = [
  { id: 'hello', label: 'Hello' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
] as const;

export const CONTACT_INFO = {
  name: 'Danniel Vo',
  role: 'Full-stack Developer',
  email: 'danniel.vo.dev@gmail.com',
  linkedin: 'https://www.linkedin.com',
  github: 'https://github.com',
  location: 'Ho Chi Minh City, Vietnam',
};

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'tdtu',
    side: 'left',
    period: 'Aug 2023 – Present',
    institution: 'Ton Duc Thang University',
    degree: "Bachelor's Degree",
    major: 'Major: Software Engineering',
    gpa: 'GPA: 8.31/10',
    location: 'Ho Chi Minh City, Vietnam',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDIyyIIo-C5c1C88_fp_DeW-EM4rAfoSQebPNwbn5pvPZa6DD3W9aCKjUzRdIDwkigGLnd_k15t2DHK6Svmm9Cj-l2zd2Fdkg8OTIBmJyf8rILv0Mq3QVMWWUCRSMuzRfnFoYnCjOwEMExef7sOY1K8RhoWKQ-KO2tAfBGYsdSZy6PNgA_30raELLj9xqZegWkfNSydP1qnIJL8YIly3FHcE7BNZT1E6T5hcT5RHMTJy6SGhxms',
    imageAlt: 'Ton Duc Thang University campus in Ho Chi Minh City, Vietnam',
  },
  {
    id: 'ccu',
    side: 'right',
    period: 'Jul 2026 – Aug 2026',
    institution: 'Chinese Culture University',
    degree: 'International Exchange',
    courses: [
      'Information Technology Project',
      'Introduction to Computer Vision',
    ],
    gpa: 'GPA: 9.3/10',
    location: 'Taipei, Taiwan',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDbmOjl7-0rH92t2sIwpVJnPgASozQsZ52JfolxCHz9bAQFn2Q7AS7078qEicrZFuDbuueBSSkRo32L6iRSkNpbMv2yWj9LMKDP6xTKCLeNeoLDOKvjF_SgdQO5dnzsV6S12t1xbzJ_rUP_a1b1CQX52LgPFOnMPiMUGywzycVetFk0hcjtBWXEUPuqRX1zmetBzz3OfV_-HGmxGb3jqDKbfSi3_ZEVM11s4F8xUf8-sB31FA',
    imageAlt: 'Chinese Culture University campus in Taipei, Taiwan',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'skills-frontend',
    title: 'Frontend Development',
    items: [
      { name: 'React', logoKey: 'react' },
      { name: 'Next.js', logoKey: 'nextjs' },
      { name: 'TypeScript', logoKey: 'typescript' },
      { name: 'JavaScript', logoKey: 'javascript' },
      { name: 'HTML5', logoKey: 'html5' },
      { name: 'CSS3', logoKey: 'css3' },
      { name: 'Tailwind CSS', logoKey: 'tailwindcss' },
    ],
  },
  {
    id: 'skills-backend',
    title: 'Backend & Database',
    items: [
      { name: 'Node.js', logoKey: 'nodejs' },
      { name: 'Express.js', logoKey: 'expressjs' },
      { name: 'Python', logoKey: 'python' },
      { name: 'FastAPI', logoKey: 'fastapi' },
      { name: 'PostgreSQL', logoKey: 'postgresql' },
      { name: 'MongoDB', logoKey: 'mongodb' },
    ],
  },
  {
    id: 'skills-devops',
    title: 'Testing & DevOps',
    items: [
      { name: 'Pytest', logoKey: 'pytest' },
      { name: 'Docker', logoKey: 'docker' },
      { name: 'AWS', logoKey: 'aws' },
      { name: 'Nginx', logoKey: 'nginx' },
      { name: 'Git', logoKey: 'git' },
      { name: 'GitHub', logoKey: 'github' },
      { name: 'Bash', logoKey: 'bash' },
    ],
  },
  {
    id: 'skills-ai',
    title: 'AI & Software Engineering',
    items: [
      { name: 'Gemini API', logoKey: 'gemini' },
      { name: 'Codex', logoKey: 'codex' },
      { name: 'Spec-driven Development', logoKey: 'spec' },
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'wepot',
    title: 'WePot',
    category: 'Full-stack Application',
    summary:
      'A multi-branch restaurant management system supporting QR-based ordering and real-time restaurant workflows.',
    description:
      'WePot connects table-side QR menus, kitchen display queues, and multi-branch inventory tracking into a single unified operational platform built for high-volume dining services.',
    highlights: [
      'Dynamic per-table QR ordering sessions with real-time kitchen ticket synchronization',
      'Role-based access across branch managers, floor staff, and kitchen stations',
      'Containerized Node.js and PostgreSQL deployment orchestrated on AWS with Nginx reverse proxy',
    ],
    architecture: 'React + TypeScript Client -> Node.js REST & Realtime API -> PostgreSQL Multi-Tenant Schema -> Docker / AWS',
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],
    imageKey: 'wepot',
    imageAlt: 'WePot multi-branch restaurant QR ordering and kitchen dashboard interface',
    hasLiveDemo: true,
    demoUrl: 'https://wepot.dannielvo.dev',
    githubUrl: 'https://github.com/dannielvo/wepot',
  },
  {
    id: 'gomind',
    title: 'GoMind AI',
    category: 'AI & Algorithms',
    summary:
      'A Go game powered by heuristic Minimax search and Alpha-Beta pruning. Desktop version developed; web migration in progress.',
    description:
      'GoMind AI implements classical adversarial search with positional territory heuristics, liberty counting, and move-ordering optimizations to deliver responsive tactical play.',
    highlights: [
      'Alpha-Beta pruning with iterative deepening and transposition caching for faster ply search',
      'Automated Pytest suite covering capture rules, ko detection, and scoring invariants',
      'FastAPI inference backend paired with a Next.js + TypeScript interactive board frontend',
    ],
    architecture: 'Next.js Board UI -> FastAPI Move Engine -> Python Minimax + Alpha-Beta Search Core',
    techStack: ['Python', 'Pytest', 'Next.js', 'TypeScript', 'FastAPI'],
    imageKey: 'gomind',
    imageAlt: 'GoMind AI digital Go board and Minimax search tree evaluation interface',
    hasLiveDemo: false,
    demoUrl: '',
    githubUrl: 'https://github.com/dannielvo/gomind-ai',
  },
  {
    id: 'readexa',
    title: 'Readexa',
    category: 'Frontend Application',
    summary:
      'A GitHub profile README generator with live Markdown preview and export functionality.',
    description:
      'Readexa streamlines crafting clean, structured GitHub profile READMEs with composable section builders, instant split-pane Markdown rendering, and one-click clipboard or file export.',
    highlights: [
      'Composable profile sections for bio, tech stack badges, featured repositories, and stats',
      'Zero-latency split-pane Markdown editor with live GitHub-flavored preview',
      'One-click Markdown copy and downloadable README.md export',
    ],
    architecture: 'React Component Builder -> Deterministic Markdown Compiler -> Live Split-Pane Preview & Exporter',
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    imageKey: 'readexa',
    imageAlt: 'Readexa split-pane GitHub README markdown editor and live preview',
    hasLiveDemo: true,
    demoUrl: 'https://readexa.dannielvo.dev',
    githubUrl: 'https://github.com/dannielvo/readexa',
  },
];
