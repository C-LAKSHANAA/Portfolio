import { useCallback, useEffect, useRef, useState } from 'react';
import { PORTFOLIO_PROFILE, PROJECTS, ProjectItem } from './data/portfolio';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useTactileAudio } from './hooks/useTactileAudio';
import { AtmosphereLayer } from './components/AtmosphereLayer';
import { ApertureCursor } from './components/ApertureCursor';
import { HudNavigation, SectionChapter } from './components/HudNavigation';
import { HeroSection } from './components/HeroSection';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';

export function App() {
  const reducedMotion = useReducedMotion();
  const { audioEnabled, toggleAudio, playTick } = useTactileAudio();

  const [xrayGrid, setXrayGrid] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<SectionChapter>('hero');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2600);
  }, []);

  // Sync URL hash for deep-linking case studies (#work/<slug>)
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

  // Track active scroll chapter
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const h = window.innerHeight;
      if (y < h * 0.55) setActiveSection('hero');
      else if (y < h * 1.45) setActiveSection('selected-works');
      else if (y < h * 2.4) setActiveSection('about-section');
      else setActiveSection('contact-section');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      <AtmosphereLayer xrayGrid={xrayGrid} reducedMotion={reducedMotion} />
      <ApertureCursor label={cursorLabel} />

      <HudNavigation
        activeSection={activeSection}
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
          onRequestCv={() => {
            playTick(540, 0.05);
            showToast('CV DOSSIER PLACEHOLDER READY ↗');
          }}
        />
        <ContactSection
          onCopyEmail={handleCopyEmail}
          onSocialClick={(platform) => {
            playTick(500, 0.04);
            showToast(`${platform.toUpperCase()} LINK PLACEHOLDER`);
          }}
          onBackToTop={() => handleNavigate('hero')}
        />
      </main>

      <CaseStudyModal
        project={selectedProject}
        reducedMotion={reducedMotion}
        onClose={closeProject}
        onNext={() => stepProject(1)}
        onPrev={() => stepProject(-1)}
        onTick={(freq) => playTick(freq, 0.04)}
      />

      {/* Toast Notification */}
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
