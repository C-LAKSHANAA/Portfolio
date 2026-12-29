import React, { useEffect, useRef, useState } from 'react';
import { ProjectItem } from '../data/portfolio';
import { GenerativeArtwork } from './GenerativeArtwork';
import { ImageWithFallback, VideoWithFallback } from './MediaWithFallback';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  reducedMotion: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  onTick: (freq?: number) => void;
  onPlaceholderToast: (msg: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  reducedMotion,
  onClose,
  onNext,
  onPrev,
  onTick,
  onPlaceholderToast,
}) => {
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [entered, setEntered] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) {
      setEntered(false);
      return;
    }
    document.body.style.overflow = 'hidden';
    const raf = requestAnimationFrame(() => setEntered(true));
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, onNext, onPrev]);

  if (!project) return null;

  const hasExternalUrl = Boolean(project.externalUrl && project.externalUrl.startsWith('http'));

  return (
    <aside
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      className={`fixed inset-0 z-[70] bg-[#0B0B0D]/96 backdrop-blur-md overflow-y-auto transition-all duration-300 ease-out ${
        blueprintMode ? 'blueprint-mode' : ''
      } ${entered || reducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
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
              className="font-mono-tech text-[11px] tracking-[0.14em] uppercase border border-[#7A7D85]/40 px-3 py-1.5 text-[#EDEAE2] hover:border-[#FF3E24] active:translate-y-[1px] transition-all cursor-pointer"
            >
              VIEW: {blueprintMode ? 'BLUEPRINT X-RAY' : 'FINAL OUTPUT'}
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="font-mono-tech text-[11px] tracking-[0.14em] uppercase border border-[#EDEAE2]/40 px-3.5 py-1.5 text-[#EDEAE2] hover:bg-[#EDEAE2] hover:text-[#0B0B0D] active:translate-y-[1px] transition-all cursor-pointer"
            >
              CLOSE [ESC]
            </button>
          </div>
        </div>

        {/* Split-Screen Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono-tech text-xs tracking-[0.16em] uppercase text-[#7A7D85]">
              {project.category}
            </p>
            <h2
              id="drawer-title"
              className="font-editorial text-4xl sm:text-6xl text-[#EDEAE2] leading-[0.95] tracking-[-0.025em]"
            >
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-[#EDEAE2]/85 leading-relaxed font-light">
              {project.shortDescription}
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

            {/* Tools & Technologies */}
            <div className="pt-4 border-t border-[#7A7D85]/20">
              <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#7A7D85] mb-2.5">
                TOOLS &amp; TECHNOLOGIES
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono-tech text-[10px] tracking-[0.12em] uppercase border border-[#7A7D85]/35 px-2.5 py-1 text-[#EDEAE2]/85"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Full Case Study Narrative */}
            <div className="space-y-4 pt-4 border-t border-[#7A7D85]/20 text-sm text-[#EDEAE2]/75 leading-relaxed font-light">
              <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#7A7D85]">
                01 // CASE STUDY OVERVIEW
              </div>
              {project.fullDescription.map((para, i) => (
                <p key={i}>{para}</p>
              ))}

              <div className="pt-2">
                <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#7A7D85] mb-1.5">
                  02 // OUTCOMES
                </div>
                <ul className="space-y-1.5 font-mono-tech text-xs text-[#EDEAE2]/85">
                  {project.outcomes.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#FF3E24]">—</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* External Project Link */}
            <div className="pt-2">
              {hasExternalUrl ? (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-mono-tech text-xs tracking-[0.16em] uppercase border border-[#EDEAE2] px-5 py-2.5 text-[#EDEAE2] hover:bg-[#EDEAE2] hover:text-[#0B0B0D] transition-colors"
                >
                  VISIT LIVE PROJECT ↗
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onTick(520);
                    onPlaceholderToast('SET externalUrl IN src/data/portfolio.ts');
                  }}
                  className="font-mono-tech text-xs tracking-[0.16em] uppercase border border-[#7A7D85]/45 px-5 py-2.5 text-[#EDEAE2]/85 hover:border-[#FF3E24] transition-colors cursor-pointer"
                >
                  EXTERNAL LINK [PLACEHOLDER] ↗
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Cover, Video Reel & Gallery Images with Fallbacks */}
          <div className="lg:col-span-7 space-y-6">
            <div className="case-visual-frame relative border border-[#D8DCE3]/35 bg-[#16171B] aspect-[16/10] w-full overflow-hidden">
              {blueprintMode ? (
                <GenerativeArtwork
                  type={project.artworkType}
                  width={720}
                  height={450}
                  blueprint={true}
                  reducedMotion={reducedMotion}
                  active={true}
                />
              ) : (
                <ImageWithFallback
                  src={project.coverImage}
                  alt={project.title}
                  fallback={
                    <GenerativeArtwork
                      type={project.artworkType}
                      width={720}
                      height={450}
                      blueprint={false}
                      reducedMotion={reducedMotion}
                      active={true}
                    />
                  }
                />
              )}
              <div className="absolute top-3 left-3 font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2 py-1 bg-[#0B0B0D]/80 border border-[#7A7D85]/30 text-[#EDEAE2]">
                {blueprintMode ? 'RENDER // BLUEPRINT WIRE' : 'COVER // PRIMARY PLATE'}
              </div>
            </div>

            {/* Multiple Gallery Images */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.galleryImages.map((img, idx) => (
                <div
                  key={idx}
                  className="relative border border-[#7A7D85]/30 bg-[#16171B]/60 aspect-[16/10] overflow-hidden"
                >
                  <ImageWithFallback
                    src={img.src}
                    alt={img.caption}
                    fallback={
                      <div className="w-full h-full p-4 flex flex-col justify-between">
                        <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#7A7D85]">
                          <span>STILL PLATE</span>
                          <span className="text-[#FF3E24]">●</span>
                        </div>
                        <div className="font-mono-tech text-xs text-[#EDEAE2]/80 text-center px-2">
                          {img.placeholderLabel}
                        </div>
                        <div className="font-mono-tech text-[10px] text-[#7A7D85]">
                          {img.caption}
                        </div>
                      </div>
                    }
                  />
                </div>
              ))}
            </div>

            {/* Video / Motion Reel Slot */}
            <div className="relative border border-[#7A7D85]/30 bg-[#16171B]/60 aspect-[16/9] overflow-hidden">
              <VideoWithFallback
                src={project.videoUrl}
                fallback={
                  <div className="w-full h-full p-5 flex flex-col justify-between">
                    <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#7A7D85]">
                      <span>MOTION REEL // VIDEO</span>
                      <span className="text-[#FF3E24]">●</span>
                    </div>
                    <div className="font-mono-tech text-xs text-[#EDEAE2]/80 text-center">
                      [VIDEO / MOTION REEL PLACEHOLDER — {project.videoUrl}]
                    </div>
                    <div className="font-mono-tech text-[10px] text-[#7A7D85]">
                      Drop an MP4 file into public/assets/videos/ to display automatically.
                    </div>
                  </div>
                }
              />
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="pt-6 border-t border-[#7A7D85]/25 flex items-center justify-between font-mono-tech text-xs tracking-[0.14em] uppercase">
          <button
            type="button"
            onClick={onPrev}
            className="text-[#7A7D85] hover:text-[#EDEAE2] active:translate-y-[1px] transition-all cursor-pointer"
          >
            ← PREV ARTIFACT
          </button>
          <span className="hidden sm:inline text-[#7A7D85]">[DIRECTOR&apos;S CUT CASE STUDY]</span>
          <button
            type="button"
            onClick={onNext}
            className="text-[#EDEAE2] hover:text-[#FF3E24] active:translate-y-[1px] transition-all cursor-pointer"
          >
            NEXT ARTIFACT →
          </button>
        </div>
      </div>
    </aside>
  );
};
