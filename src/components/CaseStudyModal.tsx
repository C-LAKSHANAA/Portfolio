import React, { useEffect, useState } from 'react';
import { ProjectItem } from '../data/portfolio';
import { GenerativeArtwork } from './GenerativeArtwork';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  reducedMotion: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  onTick: (freq?: number) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  reducedMotion,
  onClose,
  onNext,
  onPrev,
  onTick,
}) => {
  const [blueprintMode, setBlueprintMode] = useState(false);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, onNext, onPrev]);

  if (!project) return null;

  return (
    <aside
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      className={`fixed inset-0 z-[70] bg-[#0B0B0D]/96 backdrop-blur-md overflow-y-auto ${
        blueprintMode ? 'blueprint-mode' : ''
      }`}
    >
      <div className="min-h-screen max-w-[1440px] mx-auto px-5 sm:px-10 py-8 sm:py-12 flex flex-col justify-between">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#7A7D85]/25">
          <div className="flex items-center gap-3 font-mono-tech text-xs tracking-[0.16em] uppercase text-[#7A7D85]">
            <span className="w-2 h-2 bg-[#FF3E24] inline-block" />
            <span>{project.code}</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setBlueprintMode((b) => !b);
                onTick(620);
              }}
              className="font-mono-tech text-[11px] tracking-[0.14em] uppercase border border-[#7A7D85]/40 px-3 py-1.5 text-[#EDEAE2] hover:border-[#FF3E24] transition-colors cursor-pointer"
            >
              VIEW: {blueprintMode ? 'BLUEPRINT X-RAY' : 'FINAL OUTPUT'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="font-mono-tech text-[11px] tracking-[0.14em] uppercase border border-[#EDEAE2]/40 px-3.5 py-1.5 text-[#EDEAE2] hover:bg-[#EDEAE2] hover:text-[#0B0B0D] transition-colors cursor-pointer"
            >
              CLOSE [ESC]
            </button>
          </div>
        </div>

        {/* Split-Screen Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono-tech text-xs tracking-[0.16em] uppercase text-[#7A7D85]">
              {project.discipline}
            </p>
            <h2
              id="drawer-title"
              className="font-editorial text-4xl sm:text-6xl text-[#EDEAE2] leading-[0.95] tracking-[-0.025em]"
            >
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-[#EDEAE2]/85 leading-relaxed font-light">
              {project.summary}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#7A7D85]/20 font-mono-tech text-xs">
              <div>
                <div className="text-[#7A7D85] text-[10px] tracking-[0.14em] uppercase">ROLE</div>
                <div className="text-[#EDEAE2] mt-1">{project.role}</div>
              </div>
              <div>
                <div className="text-[#7A7D85] text-[10px] tracking-[0.14em] uppercase">
                  CLIENT / YEAR
                </div>
                <div className="text-[#EDEAE2] mt-1">
                  {project.client} · {project.year}
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#7A7D85]/20 text-sm text-[#EDEAE2]/75 leading-relaxed font-light">
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#7A7D85] mb-1">
                  01 // THE CHALLENGE
                </div>
                <p>{project.challenge}</p>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#7A7D85] mb-1">
                  02 // APPROACH &amp; ARCHITECTURE
                </div>
                <p>{project.approach}</p>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#7A7D85] mb-1.5">
                  03 // RESULTS
                </div>
                <ul className="space-y-1.5 font-mono-tech text-xs text-[#EDEAE2]/85">
                  {project.results.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#FF3E24]">—</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Generative Plate + Image/Video Placeholders */}
          <div className="lg:col-span-7 space-y-6">
            <div className="case-visual-frame relative border border-[#D8DCE3]/35 bg-[#16171B] aspect-[16/10] w-full overflow-hidden">
              <GenerativeArtwork
                type={project.artworkType}
                width={720}
                height={450}
                blueprint={blueprintMode}
                reducedMotion={reducedMotion}
                active={true}
              />
              <div className="absolute top-3 left-3 font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2 py-1 bg-[#0B0B0D]/80 border border-[#7A7D85]/30 text-[#EDEAE2]">
                {blueprintMode ? 'RENDER // BLUEPRINT WIRE' : 'RENDER // LIVE SHADER'}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.mediaSlots.map((slot) => (
                <div
                  key={slot.id}
                  className={`border border-[#7A7D85]/30 bg-[#16171B]/60 ${slot.aspect} p-4 flex flex-col justify-between`}
                >
                  <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#7A7D85]">
                    <span>{slot.kind === 'video' ? 'MOTION REEL' : 'STILL PLATE'}</span>
                    <span className="text-[#FF3E24]">●</span>
                  </div>
                  <div className="font-mono-tech text-xs text-[#EDEAE2]/80 text-center px-2">
                    {slot.label}
                  </div>
                  <div className="font-mono-tech text-[10px] text-[#7A7D85]">{slot.caption}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="pt-6 border-t border-[#7A7D85]/25 flex items-center justify-between font-mono-tech text-xs tracking-[0.14em] uppercase">
          <button
            type="button"
            onClick={onPrev}
            className="text-[#7A7D85] hover:text-[#EDEAE2] transition-colors cursor-pointer"
          >
            ← PREV ARTIFACT
          </button>
          <span className="hidden sm:inline text-[#7A7D85]">[DIRECTOR&apos;S CUT CASE STUDY]</span>
          <button
            type="button"
            onClick={onNext}
            className="text-[#EDEAE2] hover:text-[#FF3E24] transition-colors cursor-pointer"
          >
            NEXT ARTIFACT →
          </button>
        </div>
      </div>
    </aside>
  );
};
