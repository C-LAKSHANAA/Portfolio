import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { PORTFOLIO_PROFILE, PROJECTS, ProjectItem } from './data/portfolio';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useTactileAudio } from './hooks/useTactileAudio';
import { HudNavigation, SectionChapter } from './components/HudNavigation';
import { HeroSection } from './components/HeroSection';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import {
  AcademicSection,
  CampusLifeSection,
  ExplorationSection,
  JourneyTimelineSection,
} from './components/StudentJourneySections';

const CaseStudyModal = lazy(() =>
  import('./components/CaseStudyModal').then((m) => ({ default: m.CaseStudyModal }))
);

export function App() {
  const reducedMotion = useReducedMotion();
  const { playTick } = useTactileAudio();

  const [activeSection, setActiveSection] = useState<SectionChapter>('hero');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2600);
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#work/')) {
        const slug = hash.replace('#work/', '');
        const found = PROJECTS.find((p) => p.slug === slug) ?? null;
        setSelectedProject(found);
      } else {
        setSelectedProject(null);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    const sectionIds: SectionChapter[] = [
      'hero',
      'selected-works',
      'academic-section',
      'journey-section',
      'about-section',
      'contact-section',
    ];
    if (!('IntersectionObserver' in window)) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionChapter);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    let resetTimer: number | null = null;

    const onScroll = () => {
      const y = window.scrollY;

      if (!reducedMotion) {
        const delta = y - lastY;
        const skew = Math.max(-1.6, Math.min(1.6, delta * 0.045));
        document.documentElement.style.setProperty('--scroll-skew', `${skew.toFixed(2)}deg`);
        if (resetTimer) window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          document.documentElement.style.setProperty('--scroll-skew', '0deg');
        }, 120);
      }
      lastY = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (resetTimer) window.clearTimeout(resetTimer);
    };
  }, [reducedMotion]);

  const handleNavigate = useCallback(
    (id: SectionChapter) => {
      playTick(480, 0.035);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    },
    [playTick, reducedMotion]
  );

  const openProject = useCallback(
    (project: ProjectItem) => {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      playTick(520, 0.05);
      setSelectedProject(project);
      window.history.replaceState(null, '', `#work/${project.slug}`);
    },
    [playTick]
  );

  const closeProject = useCallback(() => {
    playTick(320, 0.04);
    setSelectedProject(null);
    window.history.replaceState(null, '', '#selected-works');
    lastFocusedRef.current?.focus();
  }, [playTick]);

  const stepProject = useCallback(
    (dir: 1 | -1) => {
      if (!selectedProject) return;
      const idx = PROJECTS.findIndex((p) => p.slug === selectedProject.slug);
      const nextIdx = (idx + dir + PROJECTS.length) % PROJECTS.length;
      openProject(PROJECTS[nextIdx]);
    },
    [selectedProject, openProject]
  );

  const handleCopyEmail = useCallback(async () => {
    if (PORTFOLIO_PROFILE.email.startsWith('[')) {
      showToast('Add your email address in src/data/portfolio.ts first.');
      return false;
    }
    if (!navigator.clipboard) {
      showToast('Clipboard unavailable. Select the email to copy it.');
      return false;
    }
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      playTick(660, 0.05);
      showToast('Email address copied.');
      return true;
    } catch {
      showToast('Email could not be copied. Select the address to copy it.');
      return false;
    }
  }, [playTick, showToast]);

  return (
    <div className="site-shell min-h-screen">
      <a
        href="#selected-works"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#EDEAE2] focus:text-[#0B0B0D] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-xs focus:uppercase"
      >
        Skip to selected works
      </a>

      <HudNavigation
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main className="relative z-20">
        <HeroSection onSelectProject={openProject} />
        <SelectedWorksSection
          reducedMotion={reducedMotion}
          onSelectProject={openProject}
          onHoverTick={() => playTick(440, 0.025)}
        />
        <AcademicSection reducedMotion={reducedMotion} />
        <div id="journey-section">
          <ExplorationSection reducedMotion={reducedMotion} />
          <CampusLifeSection reducedMotion={reducedMotion} />
          <JourneyTimelineSection reducedMotion={reducedMotion} />
        </div>
        <AboutSection reducedMotion={reducedMotion} />
        <ContactSection
          reducedMotion={reducedMotion}
          onCopyEmail={handleCopyEmail}
          onSocialPlaceholder={(platform) => {
            playTick(500, 0.04);
            showToast(`Add your ${platform} profile URL in src/data/portfolio.ts.`);
          }}
          onBackToTop={() => handleNavigate('hero')}
        />
      </main>

      <Suspense fallback={null}>
        <CaseStudyModal
          project={selectedProject}
          reducedMotion={reducedMotion}
          onClose={closeProject}
          onNext={() => stepProject(1)}
          onPrev={() => stepProject(-1)}
        />
      </Suspense>

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-20 right-4 sm:right-9 z-[80] bg-[#261d16] border border-[#bd926f]/45 px-4 py-2.5 font-mono-tech text-xs tracking-[0.08em] text-[#f1e9dc] transition-all duration-300 ${
          toastMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        {toastMessage}
      </div>
      <div className="site-grain" aria-hidden="true" />
    </div>
  );
}

export default App;
