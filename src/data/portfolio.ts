export const assetPath = (relativePath: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  return `${cleanBase}${cleanPath}`;
};

export type ProjectCategory = 'All' | 'Full-Stack' | 'Bots & Automation' | 'Security';

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  categoryLabel: string;
  tagline: string;
  description: string;
  image: string;
  imageSurface: 'light' | 'dark';
  imageFit?: 'cover' | 'contain';
  repoUrl: string;
  liveUrl?: string;
  status: string;
  featured?: boolean;
  stack: string[];
  architecture: string[];
  highlights: string[];
}

export interface CapabilityItem {
  id: string;
  title: string;
  summary: string;
  detail: string;
  tools: string[];
  relatedProjects: string[];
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
  role: 'Automation Engineer, Full-Stack Developer & Bot Builder',
  shortRole: 'Automation & Full-Stack Builder',
  location: 'Shopian, Kashmir',
  email: 'shahhadi845@gmail.com',
  githubUrl: 'https://github.com/shah-hadi',
  githubHandle: '@shah-hadi',
  linkedinUrl: 'https://www.linkedin.com/in/shah-hadi-94b354304',
  avatar: 'shah-hadi.png',
  availability: 'Open to opportunities & collaborations',
  headline: 'I turn repetitive workflows into dependable software.',
  intro:
    'I’m Shah Hadi from Shopian, Kashmir—designing Discord operations bots, full-stack TypeScript applications, and privacy-conscious automation systems with clear permissions and maintainable code.',
  formSubmitEndpoint: 'https://formsubmit.co/ajax/shahhadi845@gmail.com',
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'applyflow',
    number: '01',
    name: 'ApplyFlow',
    category: 'Full-Stack',
    categoryLabel: 'Full-Stack Application',
    tagline: 'Job application workspace with row-level security',
    description:
      'A full-stack career tracker built with Next.js 16, React 19, TypeScript, Supabase Auth, and PostgreSQL row-level security to manage pipelines, follow-ups, interview prep, analytics, and CSV portability.',
    image: 'projects/applyflow.png',
    imageSurface: 'light',
    repoUrl: 'https://github.com/shah-hadi/applyflow',
    liveUrl: 'https://applyflow-career-tracker.netlify.app',
    status: 'Live on Netlify',
    featured: true,
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase Auth', 'PostgreSQL RLS'],
    architecture: [
      'Authenticated Next.js interface routes pipeline & interview actions',
      'Supabase Auth verifies user identity on every request',
      'PostgreSQL row-level security isolates per-user history, analytics & CSV export',
    ],
    highlights: [
      'Stage pipeline with priorities, contacts, dates & activity log',
      'Follow-up planning and dedicated interview preparation notes',
      'Dashboard analytics plus CSV import/export portability',
      'Automated lint & Node test suite via GitHub Actions',
    ],
  },
  {
    id: 'kyro',
    number: '02',
    name: 'Kyro',
    category: 'Bots & Automation',
    categoryLabel: 'Discord Operations Platform',
    tagline: 'Modular Discord bot with interactive server configuration',
    description:
      'An operations bot engineered with Python 3.11+ and discord.py 2.4+ combining hybrid slash/prefix commands, an interactive per-server config panel, granular RBAC permissions, moderation, voice tools, and audit logs.',
    image: 'projects/kyro.png',
    imageSurface: 'dark',
    imageFit: 'contain',
    repoUrl: 'https://github.com/shah-hadi/kyro',
    status: 'Open Source',
    featured: true,
    stack: ['Python 3.11+', 'discord.py 2.4+', 'Hybrid Commands', 'RBAC', 'GitHub Actions'],
    architecture: [
      'Discord event enters hybrid prefix & slash command router',
      'Permission & server configuration layer checks custom RBAC rules',
      'Focused command module runs task and records target-aware audit log',
    ],
    highlights: [
      'Interactive /config panel for prefixes, audit channels & admin roles',
      'Moderation suite: kick, ban, unban, timeout, purge & channel locks',
      'Voice operations: bulk moves, disconnect, mute, deafen & user limits',
      'Expiring temporary roles with automatic recovery & custom emoji system',
    ],
  },
  {
    id: 'trustlens',
    number: '03',
    name: 'TrustLens',
    category: 'Security',
    categoryLabel: 'Security & Threat Triage',
    tagline: 'Explainable inspection for links, messages & files',
    description:
      'A privacy-conscious triage tool ("Clarity before the click") that evaluates suspicious links, phishing messages, and files using transparent structural rules, SHA-256 fingerprinting, optional VirusTotal checks, and a WebMCP surface.',
    image: 'projects/trustlens.png',
    imageSurface: 'dark',
    repoUrl: 'https://github.com/shah-hadi/trustlens',
    liveUrl: 'https://trustlens-check.netlify.app',
    status: 'Live on Netlify',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'WebMCP'],
    architecture: [
      'Browser evaluates links & messages locally with zero account required',
      'Consented file triage computes SHA-256 & static checks transiently (≤ 2 MB)',
      'Optional VirusTotal hash lookup & authenticated Supabase report history',
    ],
    highlights: [
      '14+ structural link checks & phishing message heuristics in-browser',
      'Transient file inspection without storing raw uploaded bytes',
      'Evidence-based risk scoring, technical trace & copyable reports',
      'WebMCP tool surface for compatible agent-enabled browsers',
    ],
  },
  {
    id: 'fleemail-web',
    number: '04',
    name: 'Fleemail Web',
    category: 'Full-Stack',
    categoryLabel: 'Real-Time Web Client',
    tagline: 'Temporary inbox client with SSE updates & DOMPurify',
    description:
      'A fast, zero-build frontend for temporary email inboxes featuring Server-Sent Events live updates, XSS-safe email rendering via DOMPurify, locally saved inboxes, and keyboard-friendly navigation.',
    image: 'projects/fleemail.webp',
    imageSurface: 'light',
    repoUrl: 'https://github.com/shah-hadi/fleemail-web',
    liveUrl: 'https://fleemail.netlify.app',
    status: 'Archived · Sep 2026',
    stack: ['Semantic HTML', 'Modern CSS', 'Vanilla JS', 'Server-Sent Events', 'DOMPurify'],
    architecture: [
      'Browser connects to temporary mailbox service over HTTPS',
      'Server-Sent Events push incoming messages in real time',
      'DOMPurify sanitizes untrusted HTML before rendering in reader',
    ],
    highlights: [
      'Instant temporary inbox lookup with live SSE message updates',
      'Strict HTML sanitization via DOMPurify before display',
      'Local browser persistence for frequently used addresses',
      'Zero-build static architecture deployed on Netlify',
    ],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'bots',
    title: 'Bot & Operations Systems',
    summary:
      'Discord and Telegram automation built with hybrid commands, explicit role permissions, and audit trails.',
    detail:
      'I build command-driven bots that handle moderation, server configuration, voice orchestration, and scheduled alerts without requiring administrators to touch source code.',
    tools: ['Python 3.11+', 'discord.py', 'Telegram Bot API', 'RBAC & Audit Logs'],
    relatedProjects: ['Kyro'],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack TypeScript Apps',
    summary:
      'Focused React and Next.js interfaces backed by Supabase authentication and PostgreSQL row-level security.',
    detail:
      'Every data model starts with explicit ownership and authorization boundaries—pairing responsive UI, keyboard accessibility, and automated CI checks.',
    tools: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL RLS', 'Tailwind CSS'],
    relatedProjects: ['ApplyFlow', 'Fleemail Web'],
  },
  {
    id: 'security',
    title: 'Security-Conscious Tooling',
    summary:
      'Explainable triage, input sanitization, rate limiting, and transparent handling of untrusted user content.',
    detail:
      'Whether sanitizing untrusted email HTML with DOMPurify or inspecting suspicious links and SHA-256 hashes without storing bytes, safety boundaries stay visible.',
    tools: ['DOMPurify', 'SHA-256 Triage', 'Rate Limiting', 'WebMCP'],
    relatedProjects: ['TrustLens', 'Fleemail Web'],
  },
  {
    id: 'cloud-ai',
    title: 'Cloud, Data & Agentic Flows',
    summary:
      'Google Cloud foundations combined with Python data analysis, SQL, machine learning, and structured LLM workflows.',
    detail:
      'Grounded in Google Cloud Associate Cloud Engineer certification alongside hands-on Python ML, SQL querying, and agentic tool design.',
    tools: ['Google Cloud', 'SQL', 'Machine Learning', 'Agentic Workflows'],
    relatedProjects: ['TrustLens', 'ApplyFlow'],
  },
];

export const TOOLKIT_GROUPS = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'HTML / CSS'],
  },
  {
    label: 'Frameworks & Platforms',
    items: ['Next.js', 'React 19', 'Vite', 'Tailwind CSS', 'discord.py', 'Telegram API'],
  },
  {
    label: 'Data, Cloud & Delivery',
    items: ['PostgreSQL (RLS)', 'Supabase', 'Google Cloud', 'SQLite', 'DOMPurify', 'GitHub Actions', 'Netlify'],
  },
] as const;

export const TIMELINE = [
  {
    period: 'Present',
    title: 'Automation Systems & Full-Stack Engineering',
    description:
      'Shipping open-source projects across TypeScript web applications (ApplyFlow, TrustLens), Python Discord operations (Kyro), and real-time browser utilities.',
  },
  {
    period: '2025 — 2026',
    title: 'Cloud, Machine Learning & Agentic Credentials',
    description:
      'Earned Google Cloud Associate Cloud Engineer certification alongside freeCodeCamp ML/Data Analysis and Sololearn coursework in Python, SQL, Agentic Workflows, and Product UX.',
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
    note: 'Series ID 171528 · Valid Mar 2025 – Mar 2035',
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

export const ENGINEERING_PRINCIPLES = [
  'Model the real workflow—including failure cases—before writing code.',
  'Keep authorization, secrets, and data ownership explicit.',
  'Prefer understandable components and stable interfaces.',
  'Treat documentation, testing, deployment, and error handling as product features.',
] as const;

export const FAQS: FaqItem[] = [
  {
    number: '01',
    question: 'What kind of systems do you build?',
    answer:
      'Discord and Telegram automation bots (like Kyro), full-stack TypeScript/Next.js web applications with Supabase & PostgreSQL row-level security (like ApplyFlow), and security-conscious tools with clear workflows.',
  },
  {
    number: '02',
    question: 'Can a bot or app connect with existing services?',
    answer:
      'Yes. When a service exposes a REST API or webhook, workflows can synchronize records, enforce permissions, trigger notifications, and surface real-time updates.',
  },
  {
    number: '03',
    question: 'How do you structure security and permissions?',
    answer:
      'Authorization and data boundaries come first—using row-level security in PostgreSQL, server-only secrets, DOMPurify HTML sanitization, and explicit RBAC permission checks.',
  },
  {
    number: '04',
    question: 'How does a collaboration or project begin?',
    answer:
      'We define the core workflow, user roles, failure cases, and success criteria upfront so scope, architecture, and delivery expectations stay clear before implementation.',
  },
  {
    number: '05',
    question: 'Are you open to remote roles or collaborations?',
    answer:
      'Yes. Based in Shopian, Kashmir and available remotely for collaborations, junior/full-stack engineering roles, internships, and practical automation builds.',
  },
];
