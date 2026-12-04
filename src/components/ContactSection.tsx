import { type FormEvent, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Minus,
  Plus,
  Send,
} from 'lucide-react';
import { FAQS, PROFILE } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [openFaq, setOpenFaq] = useState<string>('01');
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch(PROFILE.formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _subject: `Portfolio enquiry from ${name.trim()}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorMessage(
        `Could not send right now. You can email me directly at ${PROFILE.email}.`
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-[1200px] border-t border-[var(--border-hairline)] px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <SpotlightCard className="p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--status-live)]" aria-hidden="true" />
              <span>Open for collaborations & engineering roles</span>
            </div>

            <h2
              id="contact-heading"
              className="mt-4 font-serif-display text-4xl leading-tight tracking-tight text-[var(--ink-primary)] sm:text-[2.75rem]"
            >
              Have a workflow worth automating?
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              I collaborate on Discord and Telegram bots, full-stack TypeScript web tools, and practical API integrations—based in Shopian, Kashmir and available remotely.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="min-w-0 flex-1 text-left transition-colors hover:text-[var(--accent-bright)]"
                >
                  <span className="block text-xs text-[var(--ink-muted)]">Email</span>
                  <span className="mt-0.5 block truncate text-sm font-medium text-[var(--ink-primary)]">
                    {PROFILE.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-well)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--ink-primary)]"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[var(--status-live)]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3.5 transition-colors hover:border-[var(--border-strong)]"
              >
                <div>
                  <span className="block text-xs text-[var(--ink-muted)]">GitHub</span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-[var(--ink-primary)]">
                    <Github className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>{PROFILE.githubHandle}</span>
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3.5 transition-colors hover:border-[var(--border-strong)]"
              >
                <div>
                  <span className="block text-xs text-[var(--ink-muted)]">LinkedIn</span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-[var(--ink-primary)]">
                    <Linkedin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>Connect with me</span>
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
              </a>

              <div className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3.5">
                <div>
                  <span className="block text-xs text-[var(--ink-muted)]">Location</span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-[var(--ink-primary)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>{PROFILE.location}</span>
                  </span>
                </div>
                <span className="text-xs text-[var(--ink-muted)]">Remote</span>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6 sm:p-7">
            <h3 className="font-serif-display text-2xl text-[var(--ink-primary)]">
              Before we start
            </h3>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              Common questions on scope, integrations, and collaboration.
            </p>

            <div className="mt-5 divide-y divide-[var(--border-hairline)]">
              {FAQS.map((faq) => {
                const isOpen = openFaq === faq.number;
                const panelId = `faq-panel-${faq.number}`;
                return (
                  <div key={faq.number} className="py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? '' : faq.number)}
                      className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono-code text-xs text-[var(--accent)]">
                          {faq.number}
                        </span>
                        <span className="text-sm font-medium text-[var(--ink-primary)]">
                          {faq.question}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]"
                      >
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.16 }}
                          className="pb-1 pl-7 pr-4 pt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                        >
                          {faq.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>
        </div>

        <div className="lg:col-span-6">
          <SpotlightCard beam className="p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
              <div>
                <h3 className="text-xl font-semibold text-[var(--ink-primary)]">
                  Send a message
                </h3>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">
                  Replies usually go out by email within a day.
                </p>
              </div>
              <Mail className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            </div>

            <form
              action={PROFILE.formSubmitEndpoint}
              method="POST"
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[var(--ink-secondary)]"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-2 min-h-[46px] w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[var(--ink-secondary)]"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 min-h-[46px] w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[var(--ink-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the workflow, bot, or role you have in mind…"
                  className="mt-2 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              {status === 'sent' && (
                <div
                  role="status"
                  className="rounded-xl border border-[var(--status-live)]/40 bg-[var(--status-live)]/10 px-4 py-3 text-sm text-[var(--ink-primary)]"
                >
                  Message sent successfully. Thanks for reaching out—I’ll reply to your email soon.
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-[var(--ink-primary)]"
                >
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-bright)] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending message…</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send message</span>
                  </>
                )}
              </button>

              <p className="text-center text-xs text-[var(--ink-muted)]">
                Delivered via FormSubmit directly to {PROFILE.email}.
              </p>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
