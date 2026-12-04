import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { DartCursor } from './components/DartCursor';
import { HeroSection } from './components/HeroSection';
import { NAV_SECTIONS, Navbar } from './components/Navbar';
import { ParallaxBackdrop } from './components/ParallaxBackdrop';
import { ProjectsSection } from './components/ProjectsSection';
import { StackAndCredentials } from './components/StackAndCredentials';
import { type CertificateItem, PROFILE } from './data/portfolio';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [commandOpen, setCommandOpen] = useState(false);
  const [cursorEnabled, setCursorEnabled] = useState(true);
  const [externalCert, setExternalCert] = useState<CertificateItem | null>(null);

  const navigateToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActiveSection(id);
    window.history.replaceState(null, '', `#${id}`);
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  useEffect(() => {
    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && NAV_SECTIONS.some((s) => s.id === initialHash)) {
      const target = document.getElementById(initialHash);
      if (target) {
        setActiveSection(initialHash);
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }

    const pickActiveSection = () => {
      let bestId = 'overview';
      let bestScore = -1;
      for (const s of NAV_SECTIONS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const visiblePx =
          Math.min(rect.bottom, window.innerHeight * 0.65) -
          Math.max(rect.top, 70);
        if (visiblePx > bestScore) {
          bestScore = visiblePx;
          bestId = s.id;
        }
      }
      setActiveSection(bestId);
    };

    pickActiveSection();
    window.addEventListener('scroll', pickActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', pickActiveSection);
  }, []);

  const handleOpenCertFromCommand = useCallback((cert: CertificateItem) => {
    setExternalCert(cert);
    const el = document.getElementById('credentials');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] selection:bg-[var(--accent-soft)] selection:text-[var(--accent-bright)]">
        <ParallaxBackdrop />
        <DartCursor enabled={cursorEnabled} />

        <a
          href="#overview"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--cta-bg)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--cta-ink)]"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          onNavigate={navigateToSection}
          onOpenCommand={() => setCommandOpen(true)}
          cursorEnabled={cursorEnabled}
          onToggleCursor={() => setCursorEnabled((prev) => !prev)}
        />

        <main className="relative z-10">
          <HeroSection onNavigate={navigateToSection} />
          <ProjectsSection />
          <StackAndCredentials
            externalCert={externalCert}
            onClearExternalCert={() => setExternalCert(null)}
          />
          <ContactSection />
        </main>

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onNavigate={navigateToSection}
          onOpenCertificate={handleOpenCertFromCommand}
        />

        <footer className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/55 backdrop-blur-sm">
          <div className="mx-auto flex max-w-[1140px] flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <p>
              © 2026 {PROFILE.name} — {PROFILE.location}
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={() => navigateToSection('overview')}
                aria-label="Scroll back to top"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--ink-primary)]"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
