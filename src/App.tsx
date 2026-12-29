import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { PORTFOLIO_PROFILE, PROJECTS, ProjectItem } from './data/portfolio';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useTactileAudio } from './hooks/useTactileAudio';
import { AtmosphereLayer } from './components/AtmosphereLayer';
import { ApertureCursor } from './components/ApertureCursor';
import { HudNavigation, SectionChapter } from './components/HudNavigation';
import { HeroSection } from './components/HeroSection';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';

const CaseStudyModal = lazy(() =>
  import('./components/CaseStudyModal').then((m) => ({ default: m.CaseStudyModal }))
);

export function App() {
  const reducedMotion = useReducedMotion();
  const { audioEnabled, toggleAudio, playTick } = useTactileAudio();

  const [xrayGrid, setXrayGrid] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<SectionChapter>('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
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
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(Math.max(y / maxScroll, 0), 1));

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

  const handleCopyEmail = useCallback(() => {
    const cleanEmail = PORTFOLIO_PROFILE.email.replace(/^\[|\]$/g, '');
    if (navigator.clipboard) {
      navigator.clipboard.writeText(cleanEmail).catch(() => {});
    }
    playTick(660, 0.05);
    showToast('EMAIL COPIED TO CLIPBOARD ✓');
  }, [playTick, showToast]);

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#EDEAE2]">
      <a
        href="#selected-works"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#EDEAE2] focus:text-[#0B0B0D] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-xs focus:uppercase"
      >
        Skip to selected works
      </a>

      <AtmosphereLayer xrayGrid={xrayGrid} reducedMotion={reducedMotion} />
      <ApertureCursor label={cursorLabel} reducedMotion={reducedMotion} />

      <HudNavigation
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        xrayGrid={xrayGrid}
        onToggleXray={() => {
          setXrayGrid((prev) => !prev);
          playTick(480, 0.04);
        }}
        audioEnabled={audioEnabled}
        onToggleAudio={toggleAudio}
        onNavigate={handleNavigate}
      />

      <main className="relative z-20">
        <HeroSection reducedMotion={reducedMotion} />
        <SelectedWorksSection
          reducedMotion={reducedMotion}
          onSelectProject={openProject}
          onCursorLabel={setCursorLabel}
          onHoverTick={() => playTick(440, 0.025)}
        />
        <AboutSection
          reducedMotion={reducedMotion}
          onResumeMissing={() => {
            playTick(540, 0.05);
            showToast('ADD PDF TO public/assets/resume/ TO ENABLE DOWNLOAD');
          }}
        />
        <ContactSection
          reducedMotion={reducedMotion}
          onCopyEmail={handleCopyEmail}
          onCursorLabel={setCursorLabel}
          onSocialPlaceholder={(platform) => {
            playTick(500, 0.04);
            showToast(`SET ${platform.toUpperCase()} URL IN src/data/portfolio.ts`);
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
          onTick={(freq) => playTick(freq, 0.04)}
          onPlaceholderToast={showToast}
        />
      </Suspense>

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-20 right-4 sm:right-9 z-[80] bg-[#16171B] border border-[#D8DCE3]/45 px-4 py-2.5 font-mono-tech text-xs tracking-[0.12em] uppercase text-[#EDEAE2] transition-all duration-300 ${
          toastMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        {toastMessage}
      </div>
    </div>
  );
}

export default App;
