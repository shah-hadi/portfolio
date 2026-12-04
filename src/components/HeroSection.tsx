import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Check, Command, Copy, Github, Mail, MapPin, Terminal } from 'lucide-react';
import { CERTIFICATES, PROFILE, PROJECTS, assetPath } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface HeroSectionProps {
  onNavigate: (id: string) => void;
  onOpenCommand: () => void;
}

export function HeroSection({ onNavigate, onOpenCommand }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [cardTab, setCardTab] = useState<'identity' | 'focus'>('identity');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const reveal = (delay = 0, blur = false) =>
    prefersReducedMotion
      ? {}
      : {
          initial: {
            opacity: 0,
            y: 12,
            filter: blur ? 'blur(8px)' : 'blur(0px)',
          },
          animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
          transition: { duration: 0.52, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      id="overview"
      aria-labelledby="hero-heading"
      className="relative mx-auto max-w-[1140px] scroll-mt-20 px-4 pb-12 pt-10 sm:px-6 sm:pt-12 lg:px-8 lg:pb-16 lg:pt-14"
    >
      <div
        aria-hidden="true"
        className="bg-dot-matrix pointer-events-none absolute inset-x-0 -top-6 h-[440px]"
      />

      <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.div {...reveal(0)}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)]" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>
          </motion.div>

          <motion.h1
            id="hero-heading"
            {...reveal(0.05, true)}
            className="mt-5 bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-4xl font-semibold tracking-[-0.03em] text-transparent sm:text-5xl lg:text-[3.6rem] lg:leading-[1.05]"
          >
            {PROFILE.headline}
          </motion.h1>

          <motion.p
            {...reveal(0.1)}
            className="mt-4 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
          >
            {PROFILE.intro}
          </motion.p>

          <motion.div {...reveal(0.15)} className="mt-7 flex flex-wrap items-center gap-2.5">
            <motion.a
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--cta-bg)] px-5 text-sm font-semibold text-[var(--cta-ink)] transition-colors hover:bg-[var(--cta-hover)]"
            >
              <span>View work</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </motion.a>

            <motion.a
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)]/50 hover:bg-[var(--bg-elevated)]"
            >
              Contact me
            </motion.a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenCommand}
              className="hidden min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-transparent px-3 text-xs text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] sm:inline-flex"
            >
              <Command className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>Quick jump</span>
            </button>
          </motion.div>
        </div>

        <motion.div {...reveal(0.12)} className="lg:col-span-5">
          <SpotlightCard beam className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3.5">
              <div
                role="tablist"
                aria-label="Profile card view"
                className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-0.5"
              >
                {(['identity', 'focus'] as const).map((tab) => {
                  const active = cardTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCardTab(tab)}
                      className={`relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${
                        active
                          ? 'text-[var(--ink-primary)]'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="heroCardTab"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 460, damping: 34 }
                          }
                          className="absolute inset-0 rounded-full border border-[var(--border-strong)] bg-[var(--bg-well)]"
                        />
                      )}
                      <span className="relative z-10">{tab === 'identity' ? 'Profile' : 'Active Systems'}</span>
                    </button>
                  );
                })}
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] text-[var(--accent)]">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>@{PROFILE.githubHandle}</span>
              </span>
            </div>

            <AnimatePresence mode="wait">
              {cardTab === 'identity' ? (
                <motion.div
                  key="identity"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="pt-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-well)]">
                      <img
                        src={assetPath(PROFILE.avatar)}
                        alt={PROFILE.name}
                        width={64}
                        height={64}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-lg font-semibold text-[var(--ink-primary)]">{PROFILE.name}</h2>
                      <p className="text-sm text-[var(--ink-secondary)]">{PROFILE.role}</p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                        <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>{PROFILE.location}</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[var(--border-hairline)] py-3.5">
                    <div>
                      <p className="font-mono-code text-xl font-medium text-[var(--ink-primary)]">
                        {String(PROJECTS.length).padStart(2, '0')}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)]">GitHub repositories</p>
                    </div>
                    <div>
                      <p className="font-mono-code text-xl font-medium text-[var(--ink-primary)]">
                        {String(CERTIFICATES.length).padStart(2, '0')}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)]">Verified certificates</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex min-w-0 items-center gap-2 text-sm text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex min-h-[32px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-well)] px-2.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--ink-primary)]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--status-live)]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="focus"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-2.5 pt-4"
                >
                  {PROJECTS.slice(0, 3).map((proj) => (
                    <a
                      key={proj.id}
                      href={proj.liveUrl ?? proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2.5 transition-colors hover:border-[var(--accent)]/45"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-[var(--ink-primary)]">
                            {proj.name}
                          </span>
                          <span className="font-mono-code text-[10px] text-[var(--accent)]">
                            {proj.status}
                          </span>
                        </div>
                        <p className="truncate text-xs text-[var(--ink-muted)]">
                          {proj.stack.slice(0, 3).join(' · ')}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
