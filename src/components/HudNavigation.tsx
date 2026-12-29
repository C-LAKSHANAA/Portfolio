import React, { useEffect, useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export type SectionChapter = 'hero' | 'selected-works' | 'about-section' | 'contact-section';

interface HudNavigationProps {
  activeSection: SectionChapter;
  scrollProgress: number;
  xrayGrid: boolean;
  onToggleXray: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onNavigate: (id: SectionChapter) => void;
}

const CHAPTER_LABELS: Record<SectionChapter, string> = {
  hero: '01 // PROLOGUE',
  'selected-works': '02 // SELECTED WORKS',
  'about-section': '03 // PROFILE',
  'contact-section': '04 // TRANSMISSION',
};

const NAV_ITEMS: { id: SectionChapter; label: string }[] = [
  { id: 'selected-works', label: 'Index' },
  { id: 'about-section', label: 'About' },
  { id: 'contact-section', label: 'Contact' },
];

export const HudNavigation: React.FC<HudNavigationProps> = ({
  activeSection,
  scrollProgress,
  xrayGrid,
  onToggleXray,
  audioEnabled,
  onToggleAudio,
  onNavigate,
}) => {
  const [coords, setCoords] = useState({ x: '000', y: '000' });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setCoords({
        x: String(Math.round(e.clientX)).padStart(3, '0'),
        y: String(Math.round(e.clientY)).padStart(3, '0'),
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, target: SectionChapter) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <header className="fixed inset-0 pointer-events-none z-50 px-4 sm:px-9 py-3.5 sm:py-5 flex flex-col justify-between">
      {/* Hairline Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[1px] bg-[#7A7D85]/20 z-50 pointer-events-none"
      >
        <div
          className="h-full bg-[#FF3E24] transition-[width] duration-100 ease-out"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Top Corners */}
      <div className="flex items-center justify-between gap-2 bg-[#0B0B0D]/75 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none py-1.5 sm:py-0 px-1 sm:px-0">
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          aria-current={activeSection === 'hero' ? 'location' : undefined}
          className="pointer-events-auto flex items-center gap-2.5 group"
        >
          <span className="w-2 h-2 bg-[#FF3E24] signal-dot inline-block shrink-0" />
          <span className="font-mono-tech text-[10px] sm:text-xs tracking-[0.15em] uppercase text-[#EDEAE2] whitespace-nowrap">
            {PORTFOLIO_PROFILE.name}{' '}
            <span className="hidden sm:inline text-[#7A7D85]">// FOLIO &apos;26</span>
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto flex items-center gap-4 sm:gap-8 font-mono-tech text-[10px] sm:text-xs tracking-[0.15em] uppercase text-[#EDEAE2]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`refractive-link inline-flex items-center gap-1.5 hover:text-[#D8DCE3] ${
                  isActive ? 'active text-[#EDEAE2]' : 'text-[#EDEAE2]/80'
                }`}
              >
                {isActive && (
                  <span className="w-1 h-1 bg-[#FF3E24] inline-block" aria-hidden="true" />
                )}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Bottom Corners */}
      <div className="flex items-end justify-between gap-3 bg-[#0B0B0D]/75 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none py-1.5 sm:py-0 px-1 sm:px-0">
        <div className="pointer-events-auto flex items-center gap-3 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#7A7D85]">
          <span className="text-[#EDEAE2]">{CHAPTER_LABELS[activeSection]}</span>
          <span className="hidden md:inline text-[#7A7D85]/60">—</span>
          <a
            href="#selected-works"
            onClick={(e) => handleLinkClick(e, 'selected-works')}
            className="hidden md:inline text-[#7A7D85] hover:text-[#EDEAE2] transition-colors"
          >
            SCROLL TO ENTER ↓
          </a>
        </div>

        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.14em] uppercase">
          <span className="hidden lg:inline text-[#7A7D85] tabular-nums mr-2">
            X {coords.x} · Y {coords.y}
          </span>
          <button
            type="button"
            aria-pressed={audioEnabled}
            aria-label={audioEnabled ? 'Disable tactile audio' : 'Enable tactile audio'}
            onClick={onToggleAudio}
            className="text-[#7A7D85] hover:text-[#EDEAE2] active:translate-y-[1px] transition-all border border-[#7A7D85]/30 px-2 sm:px-2.5 py-1 bg-[#0B0B0D]/85 cursor-pointer"
          >
            AUDIO:{' '}
            <span style={{ color: audioEnabled ? '#FF3E24' : '#EDEAE2' }}>
              {audioEnabled ? 'ON' : 'OFF'}
            </span>
          </button>
          <button
            type="button"
            aria-pressed={xrayGrid}
            aria-label={xrayGrid ? 'Switch architectural grid to subtle' : 'Switch architectural grid to X-Ray'}
            onClick={onToggleXray}
            className="text-[#7A7D85] hover:text-[#EDEAE2] active:translate-y-[1px] transition-all border border-[#7A7D85]/30 px-2 sm:px-2.5 py-1 bg-[#0B0B0D]/85 cursor-pointer"
          >
            GRID:{' '}
            <span style={{ color: xrayGrid ? '#FF3E24' : '#EDEAE2' }}>
              {xrayGrid ? 'X-RAY' : 'SUBTLE'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
