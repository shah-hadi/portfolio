import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Eye, FileText, X } from 'lucide-react';
import { CERTIFICATES, type CertificateItem, assetPath } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

type IssuerFilter = 'All' | CertificateItem['issuer'];

const ISSUERS: IssuerFilter[] = ['All', 'Google Cloud', 'freeCodeCamp', 'Sololearn'];

function CertificateImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-lg bg-[var(--bg-elevated)]">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-[var(--bg-well)]"
        />
      )}
      <img
        src={assetPath(src)}
        alt={alt}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full rounded-md object-contain transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}

export function CertificatesSection() {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [issuerFilter, setIssuerFilter] = useState<IssuerFilter>('All');
  const [modalCert, setModalCert] = useState<CertificateItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const spotlightCert = CERTIFICATES[spotlightIndex];
  const filteredCertificates =
    issuerFilter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((cert) => cert.issuer === issuerFilter);

  const stepSpotlight = (delta: number) => {
    setSpotlightIndex((prev) => (prev + delta + CERTIFICATES.length) % CERTIFICATES.length);
  };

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

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="mx-auto max-w-[1200px] border-t border-[var(--border-hairline)] px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2
            id="certificates-heading"
            className="text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
          >
            Verified certificates
          </h2>
          <p className="mt-2.5 max-w-2xl text-base text-[var(--ink-secondary)]">
            Credentials across Google Cloud infrastructure, Python machine learning & data analysis, SQL, agentic workflows, and web engineering.
          </p>
        </div>
        <p className="font-mono-code text-sm text-[var(--ink-muted)]">
          {filteredCertificates.length} of {CERTIFICATES.length} credentials
        </p>
      </div>

      <SpotlightCard beam className="mt-8 overflow-hidden p-5 sm:p-6">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => setModalCert(spotlightCert)}
              aria-label={`Preview ${spotlightCert.title} certificate`}
              className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#16161B] p-3 text-left transition-colors hover:border-[var(--accent)]/40"
            >
              <div className="aspect-[16/10] w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={spotlightCert.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="h-full w-full"
                  >
                    <CertificateImage
                      src={spotlightCert.image}
                      alt={`${spotlightCert.title} certificate`}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <span className="mt-2.5 flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span>Click to inspect full resolution</span>
                <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview</span>
                </span>
              </span>
            </button>
          </div>

          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[var(--accent)]">
                  Certificate spotlight
                </span>
                <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                  {String(spotlightIndex + 1).padStart(2, '0')} /{' '}
                  {String(CERTIFICATES.length).padStart(2, '0')}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={spotlightCert.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <p className="mt-4 text-sm font-medium text-[var(--ink-secondary)]">
                    {spotlightCert.issuer}
                  </p>
                  <h3 className="mt-1 font-serif-display text-3xl tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                    {spotlightCert.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--ink-muted)]">
                    Issued {spotlightCert.date}
                    {spotlightCert.note ? ` · ${spotlightCert.note}` : ''}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setModalCert(spotlightCert)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-4 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-bright)]"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View certificate</span>
                </button>
                <a
                  href={assetPath(spotlightCert.pdf)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)]/50"
                >
                  <FileText className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Open PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
              <button
                type="button"
                onClick={() => stepSpotlight(-1)}
                aria-label="Previous certificate"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--ink-primary)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex flex-wrap items-center justify-center gap-1.5" role="group" aria-label="Spotlight certificate selector">
                {CERTIFICATES.map((cert, idx) => {
                  const active = idx === spotlightIndex;
                  return (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => setSpotlightIndex(idx)}
                      aria-label={`Show certificate ${idx + 1}: ${cert.title}`}
                      aria-pressed={active}
                      className="flex h-7 w-5 cursor-pointer items-center justify-center"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                          active
                            ? 'w-5 bg-[var(--accent)]'
                            : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--ink-muted)]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => stepSpotlight(1)}
                aria-label="Next certificate"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--ink-primary)]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </SpotlightCard>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter certificates by issuer"
          className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5"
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
                className={`relative min-h-[38px] cursor-pointer rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  selected
                    ? 'text-[var(--ink-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="certFilterPill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)]"
                  />
                )}
                <span className="relative z-10">{issuer}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        layout={!prefersReducedMotion}
        className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredCertificates.map((cert) => (
            <motion.div
              key={cert.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="min-w-0"
            >
              <SpotlightCard as="article" className="flex h-full flex-col p-4">
                <button
                  type="button"
                  onClick={() => setModalCert(cert)}
                  aria-label={`Preview ${cert.title}`}
                  className="group block w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#16161B] p-2.5 transition-colors hover:border-[var(--accent)]/40"
                >
                  <div className="aspect-[16/10] w-full">
                    <CertificateImage
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      className="transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </button>

                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[var(--accent)]">{cert.issuer}</span>
                      <span className="font-mono-code text-[var(--ink-muted)]">{cert.date}</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-[var(--ink-primary)]">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                    <button
                      type="button"
                      onClick={() => setModalCert(cert)}
                      className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)]/50"
                    >
                      <Eye className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                    <a
                      href={assetPath(cert.pdf)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1 px-2 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-bright)]"
                    >
                      <span>PDF</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {modalCert && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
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
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-4">
                <div>
                  <p className="text-xs font-medium text-[var(--accent)]">{modalCert.issuer}</p>
                  <h3
                    id="cert-modal-title"
                    className="text-lg font-semibold text-[var(--ink-primary)]"
                  >
                    {modalCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="bg-[#16161B] p-4 sm:p-6">
                <img
                  src={assetPath(modalCert.image)}
                  alt={`${modalCert.title} full certificate`}
                  className="mx-auto max-h-[65vh] w-auto rounded-lg object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] px-5 py-3.5">
                <span className="text-xs text-[var(--ink-muted)]">
                  Issued {modalCert.date}
                  {modalCert.note ? ` · ${modalCert.note}` : ''}
                </span>
                <a
                  href={assetPath(modalCert.pdf)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-bright)]"
                >
                  <span>Open original PDF</span>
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
