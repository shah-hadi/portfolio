import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Github, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem, assetPath } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'Bots & Automation', 'Security'];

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
      className="mx-auto max-w-[1200px] border-t border-[var(--border-hairline)] px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2
            id="projects-heading"
            className="text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
          >
            Selected work from GitHub
          </h2>
          <p className="mt-3 text-base text-[var(--ink-secondary)]">
            Real repositories and deployed systems covering career-pipeline software, Discord server automation, threat triage, and temporary email tooling.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5"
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
                className={`relative min-h-[38px] cursor-pointer rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors ${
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
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        layout={!prefersReducedMotion}
        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="min-w-0"
            >
              <SpotlightCard
                as="article"
                beam={Boolean(project.featured)}
                className="flex h-full flex-col overflow-hidden p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-code text-xs text-[var(--accent)]">
                      {project.number}
                    </span>
                    <span className="text-xs font-medium text-[var(--ink-muted)]">
                      {project.categoryLabel}
                    </span>
                  </div>
                  <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)]">
                    {project.status}
                  </span>
                </div>

                <div
                  className={`mt-4 overflow-hidden rounded-xl border border-[var(--border-hairline)] ${
                    project.imageSurface === 'light'
                      ? 'bg-[var(--bg-well)] p-2'
                      : 'bg-[var(--bg-canvas)]'
                  }`}
                >
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#070709]">
                    <img
                      src={assetPath(project.image)}
                      alt={`${project.name} interface preview`}
                      decoding="async"
                      className={`h-full w-full transition-transform duration-300 hover:scale-[1.02] ${
                        project.imageFit === 'contain'
                          ? 'object-contain p-3'
                          : 'object-cover object-top'
                      }`}
                    />
                  </div>
                </div>

                <div className="mt-5 flex flex-1 flex-col">
                  <h3 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--accent)]">
                    {project.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent-bright)]"
                    >
                      <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>Architecture</span>
                    </button>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Source</span>
                      <ArrowUpRight className="h-3 w-3 text-[var(--ink-muted)]" aria-hidden="true" />
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-bright)]"
                      >
                        <span>Live site</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[var(--accent)]">
                    {activeProject.categoryLabel}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 text-2xl font-semibold text-[var(--ink-primary)]"
                  >
                    {activeProject.name}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                    {activeProject.tagline}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-well)] p-2">
                <img
                  src={assetPath(activeProject.image)}
                  alt={`${activeProject.name} screenshot`}
                  className={`aspect-[16/9] w-full rounded-lg ${
                    activeProject.imageFit === 'contain'
                      ? 'bg-[#070709] object-contain p-3'
                      : 'object-cover object-top'
                  }`}
                />
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-semibold text-[var(--ink-primary)]">
                  System flow
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {activeProject.architecture.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--ink-secondary)]"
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

              <div className="mt-6">
                <h4 className="text-sm font-semibold text-[var(--ink-primary)]">
                  Implemented capabilities
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 p-3 text-xs leading-relaxed text-[var(--ink-secondary)]"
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

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-hairline)] pt-5">
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)]/50"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                </a>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-bright)]"
                  >
                    <span>Open live app</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
