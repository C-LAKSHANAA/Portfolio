import React, { useEffect, useRef, useState } from 'react';
import { ProjectItem } from '../data/portfolio';
import { ImageWithFallback, VideoWithFallback } from './MediaWithFallback';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  reducedMotion: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  reducedMotion,
  onClose,
  onNext,
  onPrev,
}) => {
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
      className={`fixed inset-0 z-[70] bg-[#15120f]/96 backdrop-blur-md overflow-y-auto transition-all duration-300 ease-out ${
        entered || reducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
      }`}
    >
      <div className="min-h-screen max-w-[1440px] mx-auto px-5 sm:px-10 py-8 sm:py-12 flex flex-col justify-between">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#c78c5e]/25">
          <div className="flex items-center gap-3 font-mono-tech text-xs tracking-[0.16em] uppercase text-[#b9a38f]">
            <span className="w-2 h-2 bg-[#c78c5e] inline-block" />
            <span>{project.code}</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="font-mono-tech text-[11px] tracking-[0.14em] uppercase border border-[#f1e9dc]/40 px-3.5 py-1.5 text-[#f1e9dc] hover:bg-[#f1e9dc] hover:text-[#15120f] active:translate-y-[1px] transition-all cursor-pointer"
            >
              CLOSE [ESC]
            </button>
          </div>
        </div>

        {/* Split-Screen Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono-tech text-xs tracking-[0.16em] uppercase text-[#b9a38f]">
              {project.category}
            </p>
            <h2
              id="drawer-title"
              className="font-editorial text-4xl sm:text-6xl text-[#f1e9dc] leading-[0.95] tracking-[-0.025em]"
            >
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-[#f1e9dc]/85 leading-relaxed font-light">
              {project.shortDescription}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#c78c5e]/20 font-mono-tech text-xs">
              <div>
                <div className="text-[#b9a38f] text-[10px] tracking-[0.14em] uppercase">MY CONTRIBUTION</div>
                <div className="text-[#f1e9dc] mt-1">{project.contribution}</div>
              </div>
              <div>
                <div className="text-[#b9a38f] text-[10px] tracking-[0.14em] uppercase">
                  CONTEXT / YEAR
                </div>
                <div className="text-[#f1e9dc] mt-1">
                  {project.context} · {project.year}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#c78c5e]/20">
              <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#b9a38f] mb-2.5">
                TOOLS &amp; MATERIALS
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono-tech text-[10px] tracking-[0.12em] uppercase border border-[#c78c5e]/35 px-2.5 py-1 text-[#f1e9dc]/85"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-5 pt-4 border-t border-[#c78c5e]/20 text-sm text-[#f1e9dc]/75 leading-relaxed font-light">
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#b9a38f] mb-1.5">
                  01 // ORIGINAL IDEA
                </div>
                <p>{project.idea}</p>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#b9a38f] mb-1.5">
                  02 // THE PROBLEM
                </div>
                <p>{project.problem}</p>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#b9a38f] mb-1.5">
                  03 // MY APPROACH
                </div>
                <p>{project.approach}</p>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#b9a38f] mb-1.5">
                  04 // CHALLENGES
                </div>
                <p>{project.challenges}</p>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#b9a38f] mb-1.5">
                  05 // WHAT CAME OF IT
                </div>
                <p>{project.result}</p>
              </div>

              <div className="pt-2 border-t border-[#c78c5e]/20">
                <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#b9a38f] mb-1.5">
                  06 // WHAT I LEARNED
                </div>
                <ul className="space-y-1.5 font-mono-tech text-xs text-[#f1e9dc]/85">
                  {project.learning.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#c78c5e]">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {hasExternalUrl && (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-mono-tech text-xs tracking-[0.16em] uppercase border border-[#c78c5e] px-5 py-2.5 text-[#f1e9dc] hover:bg-[#c78c5e] hover:text-[#15120f] transition-colors"
              >
                VIEW DEMO / REPOSITORY ↗
              </a>
            )}
          </div>

          {/* Right Column: Cover, Video Reel & Gallery Images with Fallbacks */}
          <div className="lg:col-span-7 space-y-6">
            <div className="case-visual-frame relative border border-[#c78c5e]/35 bg-[#1a1612] aspect-[16/10] w-full overflow-hidden">
              <ImageWithFallback
                src={project.coverImage}
                alt={project.coverImageAlt}
                className={project.coverFit === 'contain' ? 'w-full h-full object-contain block' : undefined}
                fallback={<div className={`project-fallback project-fallback-${Number(project.number)}`} />}
              />
              {project.coverIsSample && (
                <div className="absolute top-3 left-3 font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2 py-1 bg-[#15120f]/80 border border-[#c78c5e]/30 text-[#f1e9dc]">
                  SAMPLE IMAGE / REPLACE WITH YOUR PROJECT IMAGE
                </div>
              )}
            </div>

            {/* Multiple Gallery Images */}
            {project.galleryImages.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.galleryImages.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative border border-[#c78c5e]/30 bg-[#1a1612]/60 aspect-[16/10] overflow-hidden"
                  >
                    <ImageWithFallback
                      src={img.src}
                      alt={img.caption}
                      fallback={
                        <div className="w-full h-full p-4 flex flex-col justify-between">
                          <div className="font-mono-tech text-xs text-[#f1e9dc]/80 text-center px-2 m-auto">
                            {img.placeholderLabel}
                          </div>
                        </div>
                      }
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-[#15120f]/80 px-3 py-2 font-mono-tech text-[9px] leading-relaxed tracking-[0.08em] text-[#f1e9dc]/85">
                      {img.caption}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {project.videoUrl && (
              <div className="relative border border-[#c78c5e]/30 bg-[#1a1612]/60 aspect-[16/9] overflow-hidden">
                <VideoWithFallback
                  src={project.videoUrl}
                  fallback={
                    <div className="w-full h-full p-5 flex flex-col justify-between">
                      <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#b9a38f]">
                        <span>PROJECT DEMONSTRATION</span>
                        <span className="text-[#c78c5e]">●</span>
                      </div>
                      <div className="font-mono-tech text-xs text-[#f1e9dc]/80 text-center">
                        Video could not be loaded: {project.videoUrl}
                      </div>
                    </div>
                  }
                />
              </div>
            )}
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="pt-6 border-t border-[#c78c5e]/25 flex items-center justify-between font-mono-tech text-xs tracking-[0.14em] uppercase">
          <button
            type="button"
            onClick={onPrev}
            className="text-[#b9a38f] hover:text-[#f1e9dc] active:translate-y-[1px] transition-all cursor-pointer"
          >
            ← PREV PROJECT
          </button>
          <button
            type="button"
            onClick={onNext}
            className="text-[#f1e9dc] hover:text-[#c78c5e] active:translate-y-[1px] transition-all cursor-pointer"
          >
            NEXT PROJECT →
          </button>
        </div>
      </div>
    </aside>
  );
};
