import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Search,
  X,
} from 'lucide-react';
import { CERTIFICATES, type CertificateItem, PROFILE, PROJECTS } from '../data/portfolio';

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Projects' | 'Credentials' | 'Actions';
  label: string;
  hint: string;
  onSelect: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenCertificate: (cert: CertificateItem) => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onOpenCertificate,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      { id: 'nav-overview', group: 'Navigation', label: 'Overview', hint: 'Hero & identity', onSelect: () => onNavigate('overview') },
      { id: 'nav-projects', group: 'Navigation', label: 'Selected work', hint: 'GitHub projects', onSelect: () => onNavigate('projects') },
      { id: 'nav-credentials', group: 'Navigation', label: 'Stack & Credentials', hint: 'Capabilities, toolkit & certs', onSelect: () => onNavigate('credentials') },
      { id: 'nav-contact', group: 'Navigation', label: 'Contact', hint: 'Email, social & form', onSelect: () => onNavigate('contact') },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.name,
      hint: p.liveUrl ? 'Open live app ↗' : 'Open GitHub repo ↗',
      onSelect: () => {
        window.open(p.liveUrl ?? p.repoUrl, '_blank', 'noopener,noreferrer');
      },
    }));

    const certItems: CommandItem[] = CERTIFICATES.map((c) => ({
      id: `cert-${c.id}`,
      group: 'Credentials',
      label: c.title,
      hint: `${c.issuer} · ${c.date}`,
      onSelect: () => onOpenCertificate(c),
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: copiedEmail ? 'Copied shahhadi845@gmail.com' : 'Copy email address',
        hint: PROFILE.email,
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopiedEmail(true);
            window.setTimeout(() => setCopiedEmail(false), 1800);
          } catch {
            window.location.href = `mailto:${PROFILE.email}`;
          }
        },
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub profile',
        hint: `@${PROFILE.githubHandle}`,
        onSelect: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn profile',
        hint: 'LinkedIn',
        onSelect: () => window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...navItems, ...projectItems, ...actionItems, ...certItems];
  }, [copiedEmail, onNavigate, onOpenCertificate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        const chosen = filtered[activeIndex];
        chosen.onSelect();
        if (chosen.id !== 'act-copy-email') {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  const iconForGroup = (item: CommandItem) => {
    if (item.id === 'act-copy-email') {
      return copiedEmail ? (
        <Check className="h-4 w-4 text-[var(--status-live)]" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
      );
    }
    if (item.id === 'act-github') return <Github className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />;
    if (item.id === 'act-linkedin') return <Linkedin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />;
    if (item.group === 'Projects') return <Code2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />;
    if (item.group === 'Credentials') return <Award className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />;
    return <ArrowRight className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command menu"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0E0E12] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, or certificate…"
                aria-label="Search portfolio commands"
                className="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command menu"
                className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-[var(--ink-muted)]">
                  No matches for “{query}”
                </p>
              ) : (
                <ul role="listbox" aria-label="Command results" className="space-y-0.5">
                  {filtered.map((item, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <li key={item.id} role="option" aria-selected={active}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => {
                            item.onSelect();
                            if (item.id !== 'act-copy-email') onClose();
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            active
                              ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                              : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)]'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            {iconForGroup(item)}
                            <span className="truncate text-sm font-medium">{item.label}</span>
                          </span>
                          <span className="shrink-0 font-mono-code text-[11px] text-[var(--ink-muted)]">
                            {item.hint}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/60 px-4 py-2 text-[11px] text-[var(--ink-muted)]">
              <span>Navigate with ↑ ↓ and Enter</span>
              <span className="font-mono-code">Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
