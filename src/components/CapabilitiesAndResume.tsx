import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Award, Bot, Cloud, Code2, ShieldCheck } from 'lucide-react';
import {
  CAPABILITIES,
  ENGINEERING_PRINCIPLES,
  TIMELINE,
  TOOLKIT_GROUPS,
} from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const ICONS = {
  bots: Bot,
  fullstack: Code2,
  security: ShieldCheck,
  'cloud-ai': Cloud,
} as const;

interface CapabilitiesAndResumeProps {
  onNavigate: (id: string) => void;
}

export function CapabilitiesAndResume({ onNavigate }: CapabilitiesAndResumeProps) {
  const [selectedId, setSelectedId] = useState<string>(CAPABILITIES[0].id);
  const prefersReducedMotion = useReducedMotion();

  const selected = CAPABILITIES.find((item) => item.id === selectedId) ?? CAPABILITIES[0];

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="mx-auto max-w-[1200px] border-t border-[var(--border-hairline)] px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="max-w-2xl">
        <h2
          id="capabilities-heading"
          className="text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
        >
          Capabilities & engineering focus
        </h2>
        <p className="mt-3 text-base text-[var(--ink-secondary)]">
          Where conversational automation, full-stack TypeScript engineering, and cloud data foundations meet.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
          {CAPABILITIES.map((item) => {
            const Icon = ICONS[item.id as keyof typeof ICONS] ?? Code2;
            const isSelected = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={`group flex min-h-[140px] cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-colors ${
                  isSelected
                    ? 'border-[var(--accent)]/60 bg-[var(--bg-elevated)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                      isSelected
                        ? 'border-[var(--accent)]/50 bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-well)] text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  {isSelected && (
                    <span className="font-mono-code text-xs text-[var(--accent)]">Selected</span>
                  )}
                </div>

                <div className="mt-4">
                  <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <SpotlightCard className="p-6 sm:p-7 lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="flex h-full flex-col justify-between"
            >
              <div>
                <p className="font-mono-code text-xs text-[var(--accent)]">Active focus</p>
                <h3 className="mt-2 font-serif-display text-3xl tracking-tight text-[var(--ink-primary)]">
                  {selected.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {selected.detail}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selected.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs text-[var(--ink-secondary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
                <p className="text-xs text-[var(--ink-muted)]">Applied in</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {selected.relatedProjects.map((name) => (
                      <span
                        key={name}
                        className="rounded-full border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent-bright)]"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('projects');
                    }}
                    className="text-xs font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-bright)]"
                  >
                    See projects →
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </SpotlightCard>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <SpotlightCard className="p-6 sm:p-7 lg:col-span-6">
          <p className="font-serif-display text-3xl leading-tight text-[var(--ink-primary)]">
            Useful first. Then intelligent.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
            The best automation feels effortless on the surface because permissions, error states, and data ownership are modeled clearly underneath.
          </p>

          <div className="mt-6 space-y-5 border-t border-[var(--border-hairline)] pt-5">
            {TIMELINE.map((entry) => (
              <div key={entry.period} className="relative pl-5">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-2 h-2 w-2 rounded-full border border-[var(--accent)] bg-[var(--bg-canvas)]"
                />
                <p className="font-mono-code text-xs text-[var(--accent)]">{entry.period}</p>
                <h3 className="mt-1 text-base font-semibold text-[var(--ink-primary)]">
                  {entry.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {entry.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
            <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
              Engineering principles
            </h3>
            <ul className="mt-3 space-y-2">
              {ENGINEERING_PRINCIPLES.map((principle) => (
                <li
                  key={principle}
                  className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </div>
        </SpotlightCard>

        <div className="flex flex-col gap-6 lg:col-span-6">
          <SpotlightCard className="p-6 sm:p-7">
            <h3 className="text-lg font-semibold text-[var(--ink-primary)]">Core toolkit</h3>
            <div className="mt-5 space-y-5">
              {TOOLKIT_GROUPS.map((group) => (
                <div key={group.label}>
                  <p className="text-xs font-medium text-[var(--ink-muted)]">{group.label}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard beam className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]"
                >
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[var(--accent)]">Google Cloud</p>
                  <h3 className="mt-0.5 text-lg font-semibold text-[var(--ink-primary)]">
                    Associate Cloud Engineer
                  </h3>
                  <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                    Issued March 2025 · Valid through March 2035
                  </p>
                </div>
              </div>
              <a
                href="#certificates"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('certificates');
                }}
                className="inline-flex min-h-[40px] items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent-bright)]"
              >
                View all 9 credentials →
              </a>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
