import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Github, Linkedin, Menu, Search, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export interface NavSection {
  id: string;
  label: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'projects', label: 'Work' },
  { id: 'credentials', label: 'Stack & Certs' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenCommand: () => void;
  cursorEnabled: boolean;
  onToggleCursor: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  onOpenCommand,
  cursorEnabled,
  onToggleCursor,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleSelect = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[#0D0E12]/90 backdrop-blur-md">
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-[var(--highlight-gold)]/50 via-[var(--accent)] to-[var(--accent-bright)]"
        />
      )}

      <div className="mx-auto flex h-16 max-w-[1140px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('overview');
          }}
          className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-lg px-1 text-[var(--ink-primary)] transition-transform duration-200 hover:-translate-x-0.5"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--highlight-gold)]/35 bg-[var(--bg-elevated)] font-pixel-square text-xs text-[var(--highlight-gold)] transition-colors group-hover:border-[var(--highlight-gold)]"
          >
            SH
          </span>
          <span className="font-pixel-line text-lg tracking-wide text-[var(--ink-primary)]">
            SHAH HADI
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 p-1 lg:flex"
        >
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex min-h-[34px] items-center rounded-full px-3.5 py-1 text-xs font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-[var(--ink-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 500, damping: 38, mass: 0.8 }
                    }
                    className="absolute inset-0 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {/* Expandable search pill modeled after blog.neilblaze.live */}
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Search or jump to section"
            className="group inline-flex h-9 w-[164px] cursor-pointer items-center justify-between rounded-full border border-[var(--border-hairline)] bg-white/[0.06] px-3 text-xs text-[var(--ink-muted)] transition-[width,background-color,border-color] duration-300 ease-out hover:w-[210px] hover:border-[var(--border-strong)] hover:bg-white/[0.1] hover:text-[var(--ink-primary)]"
          >
            <span className="inline-flex items-center gap-2">
              <Search className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              <span>Search ...</span>
            </span>
            <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono-code text-[10px] text-[var(--ink-secondary)]">
              ⌘K
            </kbd>
          </button>

          {/* Dart cursor motion toggle */}
          <button
            type="button"
            onClick={onToggleCursor}
            aria-pressed={cursorEnabled}
            title={cursorEnabled ? 'Disable dart cursor' : 'Enable dart cursor'}
            aria-label={cursorEnabled ? 'Disable dart cursor' : 'Enable dart cursor'}
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors ${
              cursorEnabled
                ? 'border-[var(--highlight-gold)]/40 bg-[var(--bg-elevated)] text-[var(--highlight-gold)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 4L20 11.2L12.6 13.4L10.4 20.8L4 4Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('contact');
            }}
            className="inline-flex min-h-[36px] items-center rounded-full bg-[var(--cta-bg)] px-4 text-xs font-semibold text-[var(--cta-ink)] transition-colors hover:bg-[var(--cta-hover)]"
          >
            Let’s talk
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick command menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)]/50"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="border-t border-[var(--border-strong)] bg-[#0E0F14] px-4 pb-4 pt-3 shadow-2xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
              {NAV_SECTIONS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelect(item.id);
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl border px-3.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent-bright)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="font-mono-code text-xs text-[var(--accent)]">Active</span>
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[var(--border-hairline)] pt-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-sm font-medium text-[var(--ink-primary)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-sm font-medium text-[var(--ink-primary)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
