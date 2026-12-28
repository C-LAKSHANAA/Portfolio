import React, { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { MercuryCanvas } from './MercuryCanvas';

interface HeroSectionProps {
  reducedMotion: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const sculptureRef = useRef<HTMLDivElement | null>(null);
  const typeRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      (entries) => setIsVisible(entries[0].isIntersecting),
      { threshold: 0.02 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const onScroll = () => {
      const progress = Math.min(Math.max(window.scrollY / (window.innerHeight * 0.85), 0), 1);
      if (sculptureRef.current) {
        sculptureRef.current.style.opacity = String(1 - progress * 0.85);
      }
      if (typeRef.current) {
        typeRef.current.style.transform = `translateY(${progress * 28}px)`;
        typeRef.current.style.opacity = String(1 - progress * 0.65);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion]);

  return (
    <>
      <section
        id="hero"
        ref={sectionRef}
        className="relative min-h-screen w-full flex flex-col justify-center items-center px-5 sm:px-10 overflow-hidden"
      >
        {/* Real-Time WebGL Liquid Mercury Art Installation */}
        <div
          ref={sculptureRef}
          className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300"
        >
          <MercuryCanvas reducedMotion={reducedMotion} isVisible={isVisible} />
        </div>

        {/* Gallery Plinth Framing Guides */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 sm:inset-x-20 top-24 bottom-24 border border-[#7A7D85]/10 hidden md:flex items-start justify-between p-4"
        >
          <span className="font-mono-tech text-[9px] tracking-[0.2em] uppercase text-[#7A7D85]/70">
            FIG. 00 // LIQUID MONOLITH
          </span>
          <span className="font-mono-tech text-[9px] tracking-[0.2em] uppercase text-[#7A7D85]/70">
            EDITION 2026
          </span>
        </div>

        {/* Monumental Editorial Typography Composition */}
        <div
          ref={typeRef}
          className="hero-reveal relative z-20 w-full max-w-[1440px] mx-auto pointer-events-none select-none py-24 sm:py-28"
        >
          <div className="flex flex-col items-start md:items-center text-left md:text-center">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <span className="hidden sm:inline-block w-8 h-[1px] bg-[#7A7D85]/60" />
              <p className="font-mono-tech text-[10px] sm:text-xs tracking-[0.22em] uppercase text-[#D8DCE3]/85">
                {PORTFOLIO_PROFILE.role}
              </p>
              <span className="hidden sm:inline-block w-8 h-[1px] bg-[#7A7D85]/60" />
            </div>

            <h1 className="hero-title-layer font-editorial font-normal leading-[0.86] tracking-[-0.03em] text-[#EDEAE2] text-[clamp(3.1rem,11vw,10.5rem)] uppercase">
              {PORTFOLIO_PROFILE.name}
            </h1>

            <div className="hero-title-layer mt-3 sm:mt-4 flex flex-wrap items-center justify-start md:justify-center gap-x-3 sm:gap-x-6 gap-y-1">
              <span className="font-editorial italic text-[#D8DCE3] text-[clamp(1.85rem,5.2vw,5rem)] leading-none tracking-[-0.02em]">
                {PORTFOLIO_PROFILE.monographTitle}
              </span>
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#FF3E24] inline-block" />
              <span className="font-editorial text-[#EDEAE2] text-[clamp(1.85rem,5.2vw,5rem)] leading-none tracking-[-0.02em] uppercase">
                {PORTFOLIO_PROFILE.monographSubtitle}
              </span>
            </div>
          </div>

          {/* Asymmetric Editorial Manifesto Anchor */}
          <div className="mt-12 sm:mt-20 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-5 md:col-start-1 border-l border-[#FF3E24] pl-4 sm:pl-5">
              <p className="text-sm sm:text-base text-[#EDEAE2]/85 leading-relaxed max-w-md font-light">
                {PORTFOLIO_PROFILE.intro}
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9 text-left md:text-right font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[#7A7D85]">
              <div>
                BASED IN {PORTFOLIO_PROFILE.location} · {PORTFOLIO_PROFILE.timezone}
              </div>
              <div className="text-[#EDEAE2] mt-1.5">
                AVAILABLE FOR {PORTFOLIO_PROFILE.availability}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Choreographed Hero-to-Index Bridge */}
      <div className="relative w-full max-w-[1440px] mx-auto px-5 sm:px-10 py-6 flex items-center justify-between border-y border-[#7A7D85]/20 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#7A7D85]">
        <span>01 // PROLOGUE COMPLETE</span>
        <span className="w-16 h-[1px] bg-[#FF3E24]/60 hidden sm:inline-block" />
        <span>ENTERING 02 // ARCHIVE</span>
      </div>
    </>
  );
};
