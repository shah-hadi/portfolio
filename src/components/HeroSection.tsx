import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Check, Copy, Github, Terminal } from 'lucide-react';
import { CERTIFICATES, PROFILE, PROJECTS, assetPath } from '../data/portfolio';
import { InteractivePortrait } from './InteractivePortrait';
import { ScrambleText } from './ScrambleText';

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
          transition: { duration: 0.48, delay, ease: [0.165, 0.84, 0.44, 1] as const },
        };

  return (
    <section
      id="overview"
      aria-labelledby="hero-heading"
      className="relative mx-auto max-w-[1140px] scroll-mt-20 px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-16"
    >
      {/* Top Hero Row: Interactive Canvas Avatar + Geist Pixel Line Greeting */}
      <motion.div
        {...reveal(0)}
        className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8"
      >
        <InteractivePortrait
          src={assetPath(PROFILE.avatar)}
          alt={PROFILE.name}
          size={168}
        />

        <div className="min-w-0 flex-1">
          <h1
            id="hero-heading"
            className="font-pixel-line text-[30px] leading-[1.16] text-[var(--ink-primary)] sm:text-[42px] lg:text-[52px]"
          >
            <span className="block text-[0.88em]">
              Hi, I&apos;m Shah Hadi{' '}
              <span className="wave-hand" role="img" aria-label="waving hand">
                👋
              </span>
            </span>
            <span className="mt-1 block text-[var(--ink-primary)]">
              <ScrambleText
                phrases={[
                  'Welcome to my space!',
                  'I build bots & systems.',
                  'Welcome to my portfolio!',
                ]}
              />
            </span>
          </h1>
        </div>
      </motion.div>

      {/* Sub-Hero Bar: Bio + Glassmorphic Live Status Pill */}
      <motion.div
        {...reveal(0.1)}
        className="mt-10 flex flex-col justify-between gap-5 border-y border-[var(--border-hairline)] py-6 lg:flex-row lg:items-center lg:gap-6"
      >
        <div className="flex min-w-0 items-start gap-3.5">
          <div className="relative mt-0.5 h-10 w-10 shrink-0">
            <span
              aria-hidden="true"
              className="absolute -inset-1 rounded-full border border-white/15"
            />
            <img
              src={assetPath(PROFILE.avatar)}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover object-top"
            />
          </div>
          <p className="max-w-[390px] text-sm leading-relaxed text-[var(--ink-secondary)] lg:max-w-[340px] xl:max-w-[390px]">
            Automation engineer &amp; full-stack developer from{' '}
            <span className="text-[var(--ink-primary)]">{PROFILE.location}</span> —{' '}
            {PROJECTS.length} public repos · {CERTIFICATES.length} verified credentials.
          </p>
        </div>

        {/* Glassmorphic Status & Quick Action Bar */}
        <div className="flex shrink-0 flex-wrap items-center gap-2.5 lg:flex-nowrap">
          <div
            className="flex items-center gap-2.5 rounded-2xl border border-white/15 px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.28)] backdrop-blur-md"
            style={{ backgroundColor: 'rgba(29, 33, 40, 0.72)' }}
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--status-live)]/30 bg-[var(--status-live)]/10 text-[var(--status-live)]"
            >
              <Terminal className="h-4 w-4" />
            </span>
            <div className="min-w-0 pr-0.5">
              <p className="flex items-center gap-2 whitespace-nowrap text-xs font-semibold text-[var(--ink-primary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)]" aria-hidden="true" />
                <span>Available for roles</span>
              </p>
              <p className="whitespace-nowrap font-mono-code text-[11px] text-[var(--ink-muted)]">
                ApplyFlow · Kyro
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex min-h-[30px] shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.06] px-2.5 text-[11px] font-medium text-[var(--highlight-gold)] transition-colors hover:border-[var(--highlight-gold)]/50 hover:bg-white/[0.12]"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[var(--status-live)]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  <span>Email</span>
                </>
              )}
            </button>
          </div>

          <motion.a
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('projects');
            }}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--cta-bg)] px-4 text-xs font-semibold text-[var(--cta-ink)] transition-colors hover:bg-[var(--cta-hover)]"
          >
            <span>Explore work</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/85 px-4 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--highlight-gold)]/50 hover:text-[var(--highlight-gold)]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3 text-[var(--ink-muted)]" aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
