import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Layers,
  LayoutGrid,
  List,
  MailCheck,
  Shield,
  Terminal,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem, assetPath } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'Bots', 'Security'];

function ApplyFlowPreview() {
  const [stage, setStage] = useState<'Applied' | 'Interview' | 'Offer'>('Interview');
  const prefersReducedMotion = useReducedMotion();

  const stages: Record<'Applied' | 'Interview' | 'Offer', { role: string; meta: string; progress: number }> = {
    Applied: { role: 'Full-Stack Engineer', meta: 'Application logged · Follow-up reminder queued', progress: 0.38 },
    Interview: { role: 'Automation Engineer', meta: 'Prep notes attached · Technical round active', progress: 0.72 },
    Offer: { role: 'Systems Developer', meta: 'Pipeline complete · CSV report exported', progress: 1 },
  };

  return (
    <div className="flex h-full flex-col justify-between bg-[#0B0C10] p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-code text-[11px] text-[var(--ink-muted)]">
          POSTGRESQL RLS WORKSPACE
        </span>
        <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--accent-bright)]">
          Supabase Auth
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Preview ApplyFlow pipeline stage">
        {(['Applied', 'Interview', 'Offer'] as const).map((item) => {
          const active = stage === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setStage(item)}
              className={`relative cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                active
                  ? 'text-[var(--accent-bright)]'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="applyflowStagePill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 460, damping: 32 }
                  }
                  className="absolute inset-0 rounded-lg border border-[var(--accent)]/50 bg-[var(--accent-soft)]"
                />
              )}
              <span className="relative z-10">{item}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[var(--ink-primary)]">{stages[stage].role}</span>
          <span className="font-mono-code text-[11px] text-[var(--accent)]">{stage}</span>
        </div>
        <p className="mt-1 text-xs text-[var(--ink-muted)]">{stages[stage].meta}</p>
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[var(--bg-well)]">
          <motion.div
            className="h-full origin-left rounded-full bg-[var(--accent)]"
            animate={{ scaleX: stages[stage].progress }}
            transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 30 }}
          />
        </div>
      </div>
    </div>
  );
}

function KyroPreview({ image }: { image?: string }) {
  const [cmd, setCmd] = useState<'/config' | '/voice' | '/mod'>('/config');
  const outputs = {
    '/config': 'Prefix, audit channel & RBAC panel synced',
    '/voice': 'Bulk voice move & user limits applied',
    '/mod': 'Timeout logged to target-aware audit stream',
  };

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-[#060709] p-3">
      {image && (
        <img
          src={assetPath(image)}
          alt="Kyro preview"
          className="h-24 w-full object-contain"
        />
      )}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[#0C0D12]/95 px-2.5 py-2">
        <div className="flex items-center gap-1">
          {(['/config', '/voice', '/mod'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCmd(item)}
              className={`cursor-pointer rounded-md px-2 py-0.5 font-mono-code text-[10px] transition-colors ${
                cmd === item
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-bright)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 truncate text-[11px] text-[var(--ink-secondary)]">
          <Terminal className="h-3 w-3 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <span className="truncate">{outputs[cmd]}</span>
        </span>
      </div>
    </div>
  );
}

function FleemailPreview() {
  const [sanitized, setSanitized] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex h-full flex-col justify-between bg-[#0B0C10] p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] text-[var(--ink-muted)]">
          <MailCheck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>SSE LIVE INBOX</span>
        </span>
        <button
          type="button"
          onClick={() => setSanitized((prev) => !prev)}
          className="cursor-pointer rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono-code text-[10px] text-[var(--accent-bright)] transition-colors hover:border-[var(--accent)]/40"
        >
          {sanitized ? 'DOMPurify: Active' : 'View stream'}
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {['HTTPS Stream', 'DOMPurify Filter', 'Local Saved'].map((step, i) => (
          <div
            key={step}
            className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5"
          >
            <span className="font-mono-code text-[10px] text-[var(--accent)]">0{i + 1}</span>
            <p className="mt-0.5 text-[11px] font-medium text-[var(--ink-primary)]">{step}</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs">
        <AnimatePresence mode="wait">
          <motion.div
            key={sanitized ? 'clean' : 'stream'}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.14 }}
            className="flex items-center gap-2 text-[var(--ink-secondary)]"
          >
            <Shield className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <span>
              {sanitized
                ? 'Untrusted scripts stripped before render'
                : 'Live SSE event stream pushed to active inbox'}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.previewType === 'applyflow') return <ApplyFlowPreview />;
  if (project.previewType === 'fleemail') return <FleemailPreview />;
  if (project.previewType === 'kyro') return <KyroPreview image={project.image} />;

  return (
    <div className="relative h-full w-full bg-[#090C12]">
      {project.image && (
        <img
          src={assetPath(project.image)}
          alt={`${project.name} preview`}
          className="h-full w-full object-cover object-top"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#101014] to-transparent"
      />
    </div>
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const spanClassForIndex = (index: number) => {
    if (selectedCategory !== 'All') return 'md:col-span-6';
    if (index === 0) return 'md:col-span-7';
    if (index === 1) return 'md:col-span-5';
    if (index === 2) return 'md:col-span-5';
    return 'md:col-span-7';
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-[1140px] scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2
            id="projects-heading"
            className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
          >
            Selected work
          </h2>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
            Open-source systems from GitHub.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative min-h-[34px] cursor-pointer rounded-full px-3.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'text-[var(--ink-primary)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 460, damping: 34 }
                      }
                      className="absolute inset-0 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* Grid / List layout toggle inspired by blog.neilblaze.live */}
          <div
            role="group"
            aria-label="Project layout view"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              aria-label="Bento grid view"
              className={`inline-flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              aria-label="Compact list view"
              className={`inline-flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full transition-colors ${
                viewMode === 'list'
                  ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                transition={{
                  duration: 0.24,
                  delay: prefersReducedMotion ? 0 : index * 0.03,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`min-w-0 ${spanClassForIndex(index)}`}
              >
                <SpotlightCard
                  as="article"
                  beam={Boolean(project.featured)}
                  className="card-sheen-sweep flex h-full flex-col p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-code text-xs text-[var(--accent)]">
                        {project.number}
                      </span>
                      <span className="text-xs font-medium text-[var(--ink-muted)]">
                        {project.category}
                      </span>
                    </div>
                    <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                      {project.status}
                    </span>
                  </div>

                  <div className="mt-3.5 h-44 w-full overflow-hidden rounded-xl border border-[var(--border-hairline)]">
                    <ProjectVisual project={project} />
                  </div>

                  <div className="mt-4 flex flex-1 flex-col">
                    <h3 className="text-xl font-semibold tracking-tight text-[var(--ink-primary)] transition-colors group-hover/card:text-[var(--highlight-gold)]">
                      {project.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {project.summary}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 text-xs text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-3.5">
                      <motion.button
                        type="button"
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                        onClick={() => setActiveProject(project)}
                        className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--highlight-gold)]/50"
                      >
                        <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>Details</span>
                      </motion.button>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Code</span>
                        <ArrowUpRight className="h-3 w-3 text-[var(--ink-muted)]" aria-hidden="true" />
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-auto inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[var(--cta-bg)] px-3.5 text-xs font-semibold text-[var(--cta-ink)] transition-colors hover:bg-[var(--cta-hover)]"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="mt-7 space-y-3">
          {filteredProjects.map((project) => (
            <SpotlightCard
              key={project.id}
              as="article"
              className="card-sheen-sweep p-4 sm:p-5"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-code text-xs text-[var(--accent)]">
                      {project.number}
                    </span>
                    <h3 className="text-lg font-semibold text-[var(--ink-primary)] transition-colors group-hover/card:text-[var(--highlight-gold)]">
                      {project.name}
                    </h3>
                    <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]">
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{project.summary}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--ink-primary)]"
                  >
                    <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>Details</span>
                  </button>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  >
                    <span>Code</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[var(--cta-bg)] px-3.5 text-xs font-semibold text-[var(--cta-ink)] hover:bg-[var(--cta-hover)]"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      )}

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-code text-xs text-[var(--accent)]">
                    {activeProject.category} · {activeProject.status}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 text-2xl font-semibold text-[var(--ink-primary)]"
                  >
                    {activeProject.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {activeProject.summary}
              </p>

              <div className="mt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  System flow
                </h4>
                <ol className="mt-2.5 space-y-2">
                  {activeProject.architecture.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--ink-secondary)]"
                    >
                      <span className="mt-0.5 font-mono-code text-xs text-[var(--accent)]">
                        0{index + 1}
                      </span>
                      <ArrowRight
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]"
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Key capabilities
                </h4>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 p-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-[var(--border-hairline)] pt-4">
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)]/50"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3 text-[var(--ink-muted)]" aria-hidden="true" />
                </a>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--cta-bg)] px-4 text-xs font-semibold text-[var(--cta-ink)] transition-colors hover:bg-[var(--cta-hover)]"
                  >
                    <span>Open live site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
