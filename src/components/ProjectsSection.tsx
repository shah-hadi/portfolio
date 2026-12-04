import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Github, Layers, MailCheck, Shield, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem, assetPath } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'Bots', 'Security'];

function ApplyFlowPreview() {
  const [stage, setStage] = useState<'Applied' | 'Interview' | 'Offer'>('Interview');
  const rows: Record<'Applied' | 'Interview' | 'Offer', { role: string; meta: string }> = {
    Applied: { role: 'Full-Stack Engineer', meta: 'Follow-up scheduled · RLS synced' },
    Interview: { role: 'Automation Engineer', meta: 'Prep notes linked · Next step active' },
    Offer: { role: 'Systems Developer', meta: 'Pipeline complete · CSV exported' },
  };

  return (
    <div className="flex h-full flex-col justify-between bg-[#0B0C10] p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-code text-[11px] text-[var(--ink-muted)]">
          POSTGRESQL RLS PIPELINE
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
              className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                active
                  ? 'border-[var(--accent)]/50 bg-[var(--accent-soft)] text-[var(--accent-bright)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[var(--ink-primary)]">{rows[stage].role}</span>
          <span className="font-mono-code text-[11px] text-[var(--accent)]">{stage}</span>
        </div>
        <p className="mt-1 text-xs text-[var(--ink-muted)]">{rows[stage].meta}</p>
      </div>
    </div>
  );
}

function FleemailPreview() {
  const [sanitized, setSanitized] = useState(true);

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
          {sanitized ? 'DOMPurify: Active' : 'View flow'}
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {['HTTPS Stream', 'DOMPurify Filter', 'Local Saved'].map((step, i) => (
          <div
            key={step}
            className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2"
          >
            <span className="font-mono-code text-[10px] text-[var(--accent)]">0{i + 1}</span>
            <p className="mt-0.5 text-[11px] font-medium text-[var(--ink-primary)]">{step}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs">
        <span className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)]">
          <Shield className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>{sanitized ? 'Untrusted scripts stripped before render' : 'Live SSE event stream connected'}</span>
        </span>
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.previewType === 'applyflow') {
    return <ApplyFlowPreview />;
  }
  if (project.previewType === 'fleemail') {
    return <FleemailPreview />;
  }
  if (project.previewType === 'kyro' && project.image) {
    return (
      <div className="relative flex h-full items-center justify-center bg-[#060709] p-3">
        <img
          src={assetPath(project.image)}
          alt={`${project.name} preview`}
          className="h-full w-full object-contain"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#060709] to-transparent"
        />
      </div>
    );
  }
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

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-[1140px] border-t border-[var(--border-hairline)] px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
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
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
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
              className="min-w-0"
            >
              <SpotlightCard
                as="article"
                beam={Boolean(project.featured)}
                className="flex h-full flex-col overflow-hidden p-5"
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
                  <h3 className="text-xl font-semibold tracking-tight text-[var(--ink-primary)]">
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
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)]/50"
                    >
                      <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>Details</span>
                    </button>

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
