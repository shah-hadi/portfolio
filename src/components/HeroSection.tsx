import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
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

  const fadeProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      id="overview"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-[1200px] px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <motion.div {...fadeProps} className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-sm text-[var(--ink-secondary)]">
            <span
              className="h-2 w-2 rounded-full bg-[var(--status-live)]"
              aria-hidden="true"
            />
            <span>{PROFILE.availability}</span>
          </div>

          <p className="mt-6 text-sm font-medium text-[var(--accent)]">
            {PROFILE.role}
          </p>

          <h1
            id="hero-heading"
            className="mt-3 text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
          >
            {PROFILE.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {PROFILE.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-bright)]"
            >
              <span>Explore projects</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)]/50 hover:bg-[var(--bg-elevated)]"
            >
              <span>Contact me</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <motion.div
          {...(prefersReducedMotion
            ? {}
            : {
                initial: { opacity: 0, y: 14 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] as const },
              })}
          className="lg:col-span-5"
        >
          <SpotlightCard beam className="p-6 sm:p-7">
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[var(--accent)]/35 bg-[var(--bg-well)]">
                <img
                  src={assetPath(PROFILE.avatar)}
                  alt={PROFILE.name}
                  width={80}
                  height={80}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <h2 className="text-xl font-semibold text-[var(--ink-primary)]">{PROFILE.name}</h2>
                <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">{PROFILE.shortRole}</p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-y border-[var(--border-hairline)] py-4">
              <div>
                <p className="font-mono-code text-2xl font-medium text-[var(--ink-primary)]">
                  {String(PROJECTS.length).padStart(2, '0')}
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">Open-source projects</p>
              </div>
              <div>
                <p className="font-mono-code text-2xl font-medium text-[var(--ink-primary)]">
                  {String(CERTIFICATES.length).padStart(2, '0')}
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">Verified credentials</p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-w-0 items-center gap-2.5 text-sm text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-well)] px-2.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--ink-primary)]"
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

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 text-sm text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Github className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>{PROFILE.githubHandle}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 text-sm text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Linkedin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
