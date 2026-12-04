import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { CapabilitiesAndResume } from './components/CapabilitiesAndResume';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { NAV_SECTIONS, Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { PROFILE } from './data/portfolio';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('overview');

  const navigateToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActiveSection(id);
    window.history.replaceState(null, '', `#${id}`);
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

    const elements = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (elements.length === 0) return;

    const ratios = new Map<string, number>();

    const pickActiveSection = () => {
      let bestId = '';
      let bestScore = -1;
      for (const s of NAV_SECTIONS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const visiblePx =
          Math.min(rect.bottom, window.innerHeight * 0.65) -
          Math.max(rect.top, 80);
        if (visiblePx > bestScore) {
          bestScore = visiblePx;
          bestId = s.id;
        }
      }
      if (bestId) {
        setActiveSection(bestId);
        return;
      }

      let topRatio = 0;
      let fallbackId = '';
      ratios.forEach((ratio, id) => {
        if (ratio > topRatio) {
          topRatio = ratio;
          fallbackId = id;
        }
      });
      if (fallbackId) setActiveSection(fallbackId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }
        pickActiveSection();
      },
      {
        rootMargin: '-10% 0px -35% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', pickActiveSection, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', pickActiveSection);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] selection:bg-[var(--accent-soft)] selection:text-[var(--accent-bright)]">
        <a
          href="#overview"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-ink)]"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

        <main>
          <HeroSection onNavigate={navigateToSection} />
          <ProjectsSection />
          <CapabilitiesAndResume onNavigate={navigateToSection} />
          <CertificatesSection />
          <ContactSection />
        </main>

        <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/50">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-[var(--ink-muted)] sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <p>
              © 2026 {PROFILE.name} — {PROFILE.location}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={() => navigateToSection('overview')}
                aria-label="Scroll back to top"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--ink-primary)]"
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
