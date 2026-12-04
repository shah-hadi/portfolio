export const assetPath = (relativePath: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  return `${cleanBase}${cleanPath}`;
};

export type ProjectCategory = 'All' | 'Full-Stack' | 'Bots' | 'Security';

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  previewType: 'applyflow' | 'kyro' | 'trustlens' | 'fleemail';
  image?: string;
  repoUrl: string;
  liveUrl?: string;
  status: string;
  featured?: boolean;
  stack: string[];
  architecture: string[];
  highlights: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: 'Google Cloud' | 'freeCodeCamp' | 'Sololearn';
  date: string;
  image: string;
  pdf: string;
  note?: string;
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export const PROFILE = {
  name: 'Shah Hadi',
  role: 'Automation Engineer & Full-Stack Developer',
  location: 'Shopian, Kashmir',
  email: 'shahhadi845@gmail.com',
  githubUrl: 'https://github.com/shah-hadi',
  githubHandle: 'shah-hadi',
  linkedinUrl: 'https://www.linkedin.com/in/shah-hadi-94b354304',
  avatar: 'shah-hadi.png',
  availability: 'Available for remote roles & collaborations',
  headline: 'Automation, bots, and full-stack software.',
  intro:
    'Designing Discord operations platforms, TypeScript web apps, and security-conscious tools with clear permissions.',
  formSubmitEndpoint: 'https://formsubmit.co/ajax/shahhadi845@gmail.com',
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'applyflow',
    number: '01',
    name: 'ApplyFlow',
    category: 'Full-Stack',
    summary:
      'Job application workspace with Supabase authentication, PostgreSQL row-level security, analytics, and CSV portability.',
    previewType: 'applyflow',
    repoUrl: 'https://github.com/shah-hadi/applyflow',
    liveUrl: 'https://applyflow-career-tracker.netlify.app',
    status: 'Live',
    featured: true,
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'PostgreSQL'],
    architecture: [
      'Authenticated Next.js app manages pipeline stages & interview prep',
      'Supabase Auth verifies session identity on every request',
      'PostgreSQL RLS isolates user-owned records, analytics & CSV export',
    ],
    highlights: [
      'Pipeline stages, priorities, dates & contact tracking',
      'Follow-up reminders & dedicated interview prep notes',
      'Chronological activity history & analytics breakdown',
      'CSV import/export with per-user row-level security',
    ],
  },
  {
    id: 'kyro',
    number: '02',
    name: 'Kyro',
    category: 'Bots',
    summary:
      'Discord operations bot with hybrid slash/prefix commands, interactive server config, granular RBAC, voice tools, and audit logs.',
    previewType: 'kyro',
    image: 'projects/kyro.png',
    repoUrl: 'https://github.com/shah-hadi/kyro',
    status: 'Open Source',
    featured: true,
    stack: ['Python 3.11+', 'discord.py 2.4+', 'RBAC', 'GitHub Actions'],
    architecture: [
      'Discord event enters hybrid prefix & slash router',
      'Per-server config & RBAC layer validates role permissions',
      'Focused module executes task & writes target-aware audit log',
    ],
    highlights: [
      'Interactive /config panel for prefixes, channels & roles',
      'Moderation suite: kick, ban, timeout, purge & locks',
      'Bulk voice moves, mute, deafen & channel limits',
      'Expiring temporary roles with automatic recovery',
    ],
  },
  {
    id: 'trustlens',
    number: '03',
    name: 'TrustLens',
    category: 'Security',
    summary:
      'Privacy-conscious link, message, and file triage console with explainable scoring, SHA-256 checks, and a WebMCP surface.',
    previewType: 'trustlens',
    image: 'projects/trustlens.png',
    repoUrl: 'https://github.com/shah-hadi/trustlens',
    liveUrl: 'https://trustlens-check.netlify.app',
    status: 'Live',
    stack: ['React 19', 'TypeScript', 'Vite', 'Supabase', 'WebMCP'],
    architecture: [
      'Browser evaluates suspicious links & text locally',
      'Consented file triage hashes SHA-256 transiently (≤ 2 MB)',
      'Optional VirusTotal lookups & authenticated Supabase history',
    ],
    highlights: [
      '14+ structural link checks run locally without login',
      'Transient file checks without retaining raw bytes',
      'Explainable risk score, technical trace & copyable report',
      'WebMCP tool surface for agent-enabled browsers',
    ],
  },
  {
    id: 'fleemail-web',
    number: '04',
    name: 'Fleemail Web',
    category: 'Full-Stack',
    summary:
      'Temporary inbox client featuring real-time Server-Sent Events updates, DOMPurify HTML sanitization, and local saved inboxes.',
    previewType: 'fleemail',
    repoUrl: 'https://github.com/shah-hadi/fleemail-web',
    liveUrl: 'https://fleemail.netlify.app',
    status: 'Archived',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'SSE', 'DOMPurify'],
    architecture: [
      'Client connects to temporary mailbox HTTPS endpoints',
      'Server-Sent Events stream incoming messages live',
      'DOMPurify sanitizes untrusted HTML before safe rendering',
    ],
    highlights: [
      'Instant temporary address lookup with live SSE updates',
      'XSS-safe email HTML rendering via DOMPurify',
      'Local browser storage for saved inboxes',
      'Keyboard-friendly zero-build static architecture',
    ],
  },
];

export const PILLARS = [
  {
    id: 'bots',
    title: 'Bots & Automation',
    summary: 'Hybrid command routers, RBAC permissions, moderation, and audit trails.',
    tools: ['Python', 'discord.py', 'Telegram API', 'Webhooks'],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Web',
    summary: 'Responsive React & Next.js apps backed by Supabase and PostgreSQL RLS.',
    tools: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL'],
  },
  {
    id: 'security',
    title: 'Cloud & Security',
    summary: 'Explainable threat checks, DOMPurify sanitization, and Google Cloud.',
    tools: ['Google Cloud', 'DOMPurify', 'SHA-256', 'GitHub Actions'],
  },
] as const;

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'gcp-ace',
    title: 'Associate Cloud Engineer',
    issuer: 'Google Cloud',
    date: 'Mar 2025',
    image: 'certificates/google-cloud.png',
    pdf: 'certificates/google-cloud.pdf',
    note: 'Valid Mar 2025 – Mar 2035',
  },
  {
    id: 'fcc-ml',
    title: 'Machine Learning with Python',
    issuer: 'freeCodeCamp',
    date: 'May 2025',
    image: 'certificates/machine-learning-python.png',
    pdf: 'certificates/machine-learning-python.pdf',
  },
  {
    id: 'fcc-data',
    title: 'Data Analysis with Python',
    issuer: 'freeCodeCamp',
    date: 'Mar 2025',
    image: 'certificates/data-analysis-python.png',
    pdf: 'certificates/data-analysis-python.pdf',
  },
  {
    id: 'sl-agentic',
    title: 'Agentic Workflows',
    issuer: 'Sololearn',
    date: 'Jan 2026',
    image: 'certificates/agentic-workflows.png',
    pdf: 'certificates/agentic-workflows.pdf',
  },
  {
    id: 'sl-ai-ux',
    title: 'AI-Powered Product & UX',
    issuer: 'Sololearn',
    date: 'Jan 2026',
    image: 'certificates/ai-powered-ux.png',
    pdf: 'certificates/ai-powered-ux.pdf',
  },
  {
    id: 'sl-python',
    title: 'Python Intermediate',
    issuer: 'Sololearn',
    date: 'Jul 2025',
    image: 'certificates/python-intermediate.png',
    pdf: 'certificates/python-intermediate.pdf',
  },
  {
    id: 'sl-sql',
    title: 'SQL Intermediate',
    issuer: 'Sololearn',
    date: 'Aug 2025',
    image: 'certificates/sql-intermediate.png',
    pdf: 'certificates/sql-intermediate.pdf',
  },
  {
    id: 'sl-vibe',
    title: 'Vibe Coding',
    issuer: 'Sololearn',
    date: 'Jan 2026',
    image: 'certificates/vibe-coding.png',
    pdf: 'certificates/vibe-coding.pdf',
  },
  {
    id: 'sl-web',
    title: 'Web Development',
    issuer: 'Sololearn',
    date: 'Jan 2026',
    image: 'certificates/web-development.png',
    pdf: 'certificates/web-development.pdf',
  },
];

export const FAQS: FaqItem[] = [
  {
    number: '01',
    question: 'What systems do you build?',
    answer:
      'Discord and Telegram automation bots (Kyro), Next.js/TypeScript web apps with Supabase & PostgreSQL RLS (ApplyFlow), and security utilities (TrustLens).',
  },
  {
    number: '02',
    question: 'How do you handle security & permissions?',
    answer:
      'PostgreSQL row-level security, server-only API secrets, DOMPurify HTML sanitization, and explicit RBAC permission checks.',
  },
  {
    number: '03',
    question: 'Are you available for remote roles or projects?',
    answer:
      'Yes — based in Shopian, Kashmir and available remotely for automation builds, full-stack projects, and junior engineering roles.',
  },
];
