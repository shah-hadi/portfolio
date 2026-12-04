import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Award, Bot, ChevronLeft, ChevronRight, Code2, Eye, FileText, ShieldCheck, X } from 'lucide-react';
import { CERTIFICATES, type CertificateItem, PILLARS, assetPath } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

type IssuerFilter = 'All' | CertificateItem['issuer'];

const ISSUERS: IssuerFilter[] = ['All', 'Google Cloud', 'freeCodeCamp', 'Sololearn'];

const PILLAR_ICONS = {
  bots: Bot,
  fullstack: Code2,
  security: ShieldCheck,
} as const;

const TOOLKIT_CONTEXT: Record<string, string> = {
  TypeScript: 'ApplyFlow · TrustLens',
  Python: 'Kyro · ML & Data Analysis',
  'Next.js': 'ApplyFlow App Router',
  'React 19': 'ApplyFlow · TrustLens',
  PostgreSQL: 'ApplyFlow RLS · Supabase',
  Supabase: 'Auth & Row-Level Security',
  'discord.py': 'Kyro Discord Operations',
  'Google Cloud': 'Associate Cloud Engineer',
  'Tailwind CSS': 'TrustLens · Portfolio',
  DOMPurify: 'Fleemail Web HTML Sanitizer',
};

interface StackAndCredentialsProps {
  externalCert: CertificateItem | null;
  onClearExternalCert: () => void;
}

export function StackAndCredentials({
  externalCert,
  onClearExternalCert,
}: StackAndCredentialsProps) {
  const [issuerFilter, setIssuerFilter] = useState<IssuerFilter>('All');
  const [modalCert, setModalCert] = useState<CertificateItem | null>(null);
  const [activeTool, setActiveTool] = useState<string>('TypeScript');
  const prefersReducedMotion = useReducedMotion();

  const featuredCert = CERTIFICATES[0];
  const filteredCertificates =
    issuerFilter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((cert) => cert.issuer === issuerFilter);

  useEffect(() => {
    if (externalCert) {
      setModalCert(externalCert);
      onClearExternalCert();
    }
  }, [externalCert, onClearExternalCert]);

  useEffect(() => {
    if (!modalCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalCert(null);
      if (e.key === 'ArrowRight') {
        const idx = CERTIFICATES.findIndex((c) => c.id === modalCert.id);
        setModalCert(CERTIFICATES[(idx + 1) % CERTIFICATES.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = CERTIFICATES.findIndex((c) => c.id === modalCert.id);
        setModalCert(CERTIFICATES[(idx - 1 + CERTIFICATES.length) % CERTIFICATES.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalCert]);

  const stepModal = (delta: number) => {
    if (!modalCert) return;
    const idx = CERTIFICATES.findIndex((c) => c.id === modalCert.id);
    setModalCert(CERTIFICATES[(idx + delta + CERTIFICATES.length) % CERTIFICATES.length]);
  };

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="mx-auto max-w-[1140px] scroll-mt-20 border-t border-[var(--border-hairline)] px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PILLARS.map((pillar, i) => {
          const Icon = PILLAR_ICONS[pillar.id];
          return (
            <motion.div
              key={pillar.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: prefersReducedMotion ? 0 : i * 0.06 }}
            >
              <SpotlightCard className="p-5">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {pillar.summary}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {pillar.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 text-xs text-[var(--ink-muted)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <div>
            <h2
              id="credentials-heading"
              className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
            >
              Verified credentials
            </h2>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
              9 certifications across Google Cloud, Python ML, SQL, and web engineering. Click any item to inspect or open its PDF.
            </p>
          </div>

          <SpotlightCard beam className="p-5">
            <div className="flex items-start gap-3.5">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]"
              >
                <Award className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono-code text-xs text-[var(--accent)]">
                  {featuredCert.issuer}
                </p>
                <h3 className="mt-0.5 text-lg font-semibold text-[var(--ink-primary)]">
                  {featuredCert.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
                  Issued {featuredCert.date} · {featuredCert.note}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <motion.button
                type="button"
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                onClick={() => setModalCert(featuredCert)}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full bg-[var(--cta-bg)] px-4 text-xs font-semibold text-[var(--cta-ink)] transition-colors hover:bg-[var(--cta-hover)]"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Preview certificate</span>
              </motion.button>
              <a
                href={assetPath(featuredCert.pdf)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)]/50"
              >
                <FileText className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>PDF</span>
                <ArrowUpRight className="h-3 w-3 text-[var(--ink-muted)]" aria-hidden="true" />
              </a>
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono-code text-xs text-[var(--ink-muted)]">CORE TOOLKIT</p>
              <span className="font-mono-code text-[11px] text-[var(--accent)]">
                {TOOLKIT_CONTEXT[activeTool]}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {Object.keys(TOOLKIT_CONTEXT).map((item) => {
                const selected = activeTool === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onMouseEnter={() => setActiveTool(item)}
                    onClick={() => setActiveTool(item)}
                    className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs transition-colors ${
                      selected
                        ? 'border-[var(--accent)]/45 bg-[var(--accent-soft)] text-[var(--accent-bright)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </SpotlightCard>
        </div>

        <SpotlightCard className="p-4 sm:p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3.5">
            <div
              role="tablist"
              aria-label="Filter certificates by issuer"
              className="inline-flex flex-wrap gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-1"
            >
              {ISSUERS.map((issuer) => {
                const selected = issuerFilter === issuer;
                return (
                  <button
                    key={issuer}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setIssuerFilter(issuer)}
                    className={`relative min-h-[30px] cursor-pointer rounded-full px-3 text-xs font-medium transition-colors ${
                      selected
                        ? 'text-[var(--ink-primary)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="certIssuerPill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 460, damping: 34 }
                        }
                        className="absolute inset-0 rounded-full border border-[var(--border-strong)] bg-[var(--bg-well)]"
                      />
                    )}
                    <span className="relative z-10">{issuer}</span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono-code text-xs text-[var(--ink-muted)]">
              {filteredCertificates.length} items
            </span>
          </div>

          <ul className="mt-2 divide-y divide-[var(--border-hairline)]">
            {filteredCertificates.map((cert) => (
              <li
                key={cert.id}
                className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-2 last:pb-1"
              >
                <button
                  type="button"
                  onClick={() => setModalCert(cert)}
                  className="group flex min-w-0 flex-1 cursor-pointer items-center justify-between gap-3 rounded-lg px-2 py-1 text-left transition-colors hover:bg-[var(--bg-elevated)]"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-bright)]">
                      {cert.title}
                    </p>
                    <p className="text-xs text-[var(--ink-muted)]">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-secondary)] group-hover:border-[var(--accent)]/40 group-hover:text-[var(--ink-primary)]">
                    <Eye className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                    <span>Preview</span>
                  </span>
                </button>

                <a
                  href={assetPath(cert.pdf)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${cert.title} PDF`}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-lg px-2 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-bright)]"
                >
                  <span>PDF</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </div>

      <AnimatePresence>
        {modalCert && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setModalCert(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-3.5">
                <div>
                  <p className="font-mono-code text-xs text-[var(--accent)]">{modalCert.issuer}</p>
                  <h3
                    id="cert-modal-title"
                    className="text-base font-semibold text-[var(--ink-primary)]"
                  >
                    {modalCert.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepModal(-1)}
                    aria-label="Previous certificate"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepModal(1)}
                    aria-label="Next certificate"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalCert(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="bg-[#141418] p-4 sm:p-5">
                <img
                  src={assetPath(modalCert.image)}
                  alt={`${modalCert.title} certificate`}
                  className="mx-auto max-h-[60vh] w-auto rounded-lg object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] px-5 py-3">
                <span className="text-xs text-[var(--ink-muted)]">
                  Issued {modalCert.date}
                  {modalCert.note ? ` · ${modalCert.note}` : ''}
                </span>
                <a
                  href={assetPath(modalCert.pdf)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[var(--cta-bg)] px-4 text-xs font-semibold text-[var(--cta-ink)] transition-colors hover:bg-[var(--cta-hover)]"
                >
                  <span>Open PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
