import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Check, Copy, Github, Mail, MapPin } from 'lucide-react';
import { CERTIFICATES, PROFILE, PROJECTS, assetPath } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.48, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      id="overview"
      aria-labelledby="hero-heading"
      className="relative mx-auto max-w-[1140px] px-4 pb-12 pt-10 sm:px-6 sm:pt-12 lg:px-8 lg:pb-16 lg:pt-14"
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
            {...reveal(0.05)}
            className="mt-5 text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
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
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--cta-bg)] px-5 text-sm font-semibold text-[var(--cta-ink)] transition-colors hover:bg-[var(--cta-hover)]"
            >
              <span>View work</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)]/50 hover:bg-[var(--bg-elevated)]"
            >
              Contact me
            </a>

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
          </motion.div>
        </div>

        <motion.div {...reveal(0.12)} className="lg:col-span-5">
          <SpotlightCard beam className="p-5 sm:p-6">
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
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
