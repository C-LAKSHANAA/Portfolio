import React, { useEffect, useRef, useState } from 'react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import { GenerativeArtwork } from './GenerativeArtwork';
import { ImageWithFallback } from './MediaWithFallback';

interface SelectedWorksSectionProps {
  reducedMotion: boolean;
  onSelectProject: (project: ProjectItem) => void;
  onCursorLabel: (label: string | null) => void;
  onHoverTick: () => void;
}

export const SelectedWorksSection: React.FC<SelectedWorksSectionProps> = ({
  reducedMotion,
  onSelectProject,
  onCursorLabel,
  onHoverTick,
}) => {
  const { ref: revealRef, inView } = useInView(0.08);
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const plateRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: 600, y: 400, tx: 600, ty: 400, tilt: 0 });

  useEffect(() => {
    if (!hoveredProject || reducedMotion) return;
    let rafId = 0;
    const tick = () => {
      const p = posRef.current;
      const dx = p.tx - p.x;
      p.x += dx * 0.16;
      p.y += (p.ty - p.y) * 0.16;
      p.tilt = Math.max(-2.5, Math.min(2.5, dx * 0.035));
      if (plateRef.current) {
        plateRef.current.style.left = `${p.x}px`;
        plateRef.current.style.top = `${p.y}px`;
        plateRef.current.style.transform = `translate(-50%, -50%) rotate(${p.tilt.toFixed(2)}deg) scale(1)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hoveredProject, reducedMotion]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const tx = Math.min(Math.max(e.clientX + 190, 200), window.innerWidth - 200);
    const ty = Math.min(Math.max(e.clientY - 40, 140), window.innerHeight - 140);
    posRef.current.tx = tx;
    posRef.current.ty = ty;
    if (reducedMotion && plateRef.current) {
      plateRef.current.style.left = `${tx}px`;
      plateRef.current.style.top = `${ty}px`;
    }
  };

  const countLabel = String(PROJECTS.length).padStart(2, '0');

  return (
    <section
      id="selected-works"
      ref={revealRef}
      className={`relative w-full max-w-[1440px] mx-auto px-5 sm:px-10 pt-20 sm:pt-28 pb-24 transition-all duration-700 ease-out ${
        inView || reducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      {/* Floating Liquid-Chrome Preview Plate (Desktop Hover) */}
      <div
        ref={plateRef}
        aria-hidden="true"
        className={`fixed pointer-events-none z-[38] w-[360px] h-[245px] -translate-x-1/2 -translate-y-1/2 hidden md:block border border-[#D8DCE3]/60 bg-[#0B0B0D] overflow-hidden transition-opacity duration-300 ${
          hoveredProject ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          boxShadow: '0 28px 70px rgba(0,0,0,0.85), inset 0 0 0 1px rgba(255,255,255,0.14)',
        }}
      >
        {hoveredProject && (
          <ImageWithFallback
            key={hoveredProject.slug}
            src={hoveredProject.coverImage}
            alt={hoveredProject.title}
            fallback={
              <GenerativeArtwork
                type={hoveredProject.artworkType}
                width={360}
                height={245}
                reducedMotion={reducedMotion}
                active={Boolean(hoveredProject)}
              />
            }
          />
        )}
        <div className="absolute bottom-0 inset-x-0 px-3 py-2 bg-[#0B0B0D]/85 backdrop-blur-sm border-t border-[#D8DCE3]/25 flex items-center justify-between">
          <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#EDEAE2]">
            {hoveredProject ? hoveredProject.code : 'PLATE // 01'}
          </span>
          <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#FF3E24]">
            CLICK TO INSPECT
          </span>
        </div>
      </div>

      {/* Section Header */}
      <div className="velocity-skew flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-[#7A7D85]/25">
        <div>
          <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#7A7D85] mb-3">
            <span className="w-1.5 h-1.5 bg-[#FF3E24] inline-block" />
            <span>02 // SELECTED WORKS (01—{countLabel})</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-6xl tracking-[-0.025em] text-[#EDEAE2]">
            Index of <span className="italic text-[#D8DCE3]">Artifacts</span>
          </h2>
        </div>
        <p className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#7A7D85]">
          <span className="hidden md:inline">[HOVER TO PREVIEW · CLICK FOR DIRECTOR&apos;S CUT]</span>
          <span className="md:hidden">[TAP ANY ARTIFACT TO INSPECT]</span>
        </p>
      </div>

      {/* Architectural Hairline-Ruled Index Table */}
      <div className="works-list divide-y divide-[#7A7D85]/20 border-b border-[#7A7D85]/20">
        {PROJECTS.map((project) => (
          <article
            key={project.slug}
            tabIndex={0}
            role="button"
            aria-label={`Open case study for ${project.title}`}
            onMouseEnter={() => {
              setHoveredProject(project);
              onCursorLabel('VIEW CASE');
              onHoverTick();
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
              setHoveredProject(null);
              onCursorLabel(null);
            }}
            onClick={() => onSelectProject(project)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(project);
              }
            }}
            className="work-row group relative py-6 sm:py-9 px-2 sm:px-4 grid grid-cols-12 items-center gap-y-3 gap-x-3 cursor-pointer"
          >
            <div className="col-span-2 sm:col-span-1 flex items-center gap-2 font-mono-tech text-xs tracking-[0.14em] text-[#7A7D85]">
              <span className="row-signal w-1.5 h-1.5 bg-[#FF3E24] inline-block" />
              <span>{project.number}</span>
            </div>

            <div className="col-span-10 sm:col-span-6">
              <h3 className="work-title font-editorial text-2xl sm:text-4xl lg:text-5xl text-[#EDEAE2]/90 tracking-[-0.02em]">
                {project.title}
              </h3>
            </div>

            <div className="col-span-8 sm:col-span-3 pl-6 sm:pl-0 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#7A7D85]">
              {project.category}
            </div>

            <div className="col-span-4 sm:col-span-2 text-right font-mono-tech text-xs tracking-[0.14em] text-[#EDEAE2]/75">
              {project.year} ↗
            </div>

            {/* Mobile-Friendly Inline Preview Strip */}
            <div className="col-span-12 md:hidden mt-2 border border-[#7A7D85]/25 bg-[#16171B]/60 flex items-center justify-between p-2 gap-3">
              <div className="w-24 h-14 shrink-0 border border-[#D8DCE3]/30 overflow-hidden">
                <ImageWithFallback
                  src={project.coverImage}
                  alt={project.title}
                  fallback={
                    <GenerativeArtwork
                      type={project.artworkType}
                      width={120}
                      height={70}
                      reducedMotion={true}
                      active={true}
                    />
                  }
                />
              </div>
              <div className="flex-1 min-w-0 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#7A7D85] truncate">
                {project.code}
              </div>
              <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#FF3E24] shrink-0 pr-1">
                INSPECT →
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
