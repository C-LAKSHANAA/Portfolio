import React, { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import { ImageWithFallback } from './MediaWithFallback';

interface AboutSectionProps {
  reducedMotion: boolean;
  onResumeMissing: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ reducedMotion, onResumeMissing }) => {
  const { ref: revealRef, inView } = useInView(0.08);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      (entries) => setVisible(entries[0].isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pw = (canvas.width = 320);
    const ph = (canvas.height = 400);

    let mx = 0.5;
    let my = 0.4;
    let tabHidden = document.visibilityState === 'hidden';

    const onVisibility = () => {
      tabHidden = document.visibilityState === 'hidden';
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onMove = (e: MouseEvent) => {
      mx = e.clientX / window.innerWidth;
      my = e.clientY / window.innerHeight;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    let rafId = 0;
    const draw = (now: number) => {
      if ((visible && !tabHidden) || reducedMotion) {
        ctx.fillStyle = '#111216';
        ctx.fillRect(0, 0, pw, ph);
        const t = reducedMotion ? 0 : now * 0.0008;
        const grad = ctx.createRadialGradient(
          pw * (0.5 + (mx - 0.5) * 0.2),
          ph * (0.38 + (my - 0.5) * 0.2),
          12,
          pw * 0.5,
          ph * 0.45,
          180
        );
        grad.addColorStop(0, 'rgba(237, 234, 226, 0.34)');
        grad.addColorStop(0.5, 'rgba(122, 125, 133, 0.14)');
        grad.addColorStop(1, 'rgba(11, 11, 13, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, pw, ph);

        ctx.strokeStyle = 'rgba(216, 220, 227, 0.12)';
        for (let y = 0; y < ph; y += 6) {
          ctx.beginPath();
          ctx.moveTo(0, y + Math.sin(t + y * 0.05) * 1.5);
          ctx.lineTo(pw, y);
          ctx.stroke();
        }
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('mousemove', onMove);
    };
  }, [visible, reducedMotion]);

  const handleResumeClick = async () => {
    try {
      const res = await fetch(PORTFOLIO_PROFILE.resumeUrl, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && !contentType.includes('text/html')) {
        window.open(PORTFOLIO_PROFILE.resumeUrl, '_blank', 'noopener,noreferrer');
        return;
      }
    } catch {
      // Fallback below
    }
    onResumeMissing();
  };

  return (
    <section
      id="about-section"
      ref={revealRef}
      className={`relative w-full max-w-[1440px] mx-auto px-5 sm:px-10 py-20 sm:py-28 border-t border-[#7A7D85]/20 transition-all duration-700 ease-out ${
        inView || reducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#7A7D85] mb-10">
        <span className="w-1.5 h-1.5 bg-[#FF3E24] inline-block" />
        <span>03 // PROFILE &amp; PRACTICE</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 space-y-8">
          <div className="relative border border-[#D8DCE3]/30 bg-[#16171B] aspect-[4/5] w-full overflow-hidden">
            <ImageWithFallback
              src={PORTFOLIO_PROFILE.profileImage}
              alt={`${PORTFOLIO_PROFILE.name} portrait`}
              fallback={<canvas ref={canvasRef} className="w-full h-full block" aria-hidden="true" />}
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/75 to-transparent flex items-end justify-between">
              <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#EDEAE2]">
                {PORTFOLIO_PROFILE.name} // PORTRAIT
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#7A7D85]">
                FIG. 01
              </span>
            </div>
          </div>

          <div className="border-t border-[#7A7D85]/25 pt-5">
            <div className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#7A7D85] mb-4">
              SKILLS &amp; CAPABILITIES
            </div>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 font-mono-tech text-xs text-[#EDEAE2]/85">
              {PORTFOLIO_PROFILE.skills.map((item) => (
                <div key={item}>{item}</div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-10">
          <blockquote className="velocity-skew font-editorial text-3xl sm:text-5xl text-[#EDEAE2] leading-[1.06] tracking-[-0.02em]">
            “{PORTFOLIO_PROFILE.pullQuote}”
          </blockquote>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-[#EDEAE2]/75 leading-relaxed font-light border-t border-[#7A7D85]/20 pt-6">
            {PORTFOLIO_PROFILE.bioParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="border-t border-[#7A7D85]/25 pt-6">
            <div className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#7A7D85] mb-4">
              EXPERIENCE TIMELINE
            </div>
            <div className="divide-y divide-[#7A7D85]/20 border-b border-[#7A7D85]/20 font-mono-tech text-xs">
              {PORTFOLIO_PROFILE.experience.map((exp, idx) => (
                <div key={idx} className="py-3.5 flex flex-wrap justify-between gap-2">
                  <span className="text-[#EDEAE2]">{exp.role}</span>
                  <span className="text-[#7A7D85]">
                    {exp.organization} · {exp.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="border-t border-[#7A7D85]/25 pt-6">
            <div className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#7A7D85] mb-4">
              EDUCATION
            </div>
            <div className="divide-y divide-[#7A7D85]/20 border-b border-[#7A7D85]/20 font-mono-tech text-xs">
              {PORTFOLIO_PROFILE.education.map((edu, idx) => (
                <div key={idx} className="py-3.5 flex flex-wrap justify-between gap-2">
                  <span className="text-[#EDEAE2]">{edu.degree}</span>
                  <span className="text-[#7A7D85]">
                    {edu.institution} · {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <button
              type="button"
              onClick={handleResumeClick}
              className="font-mono-tech text-xs tracking-[0.16em] uppercase border border-[#EDEAE2] px-5 py-3 text-[#EDEAE2] hover:bg-[#EDEAE2] hover:text-[#0B0B0D] active:translate-y-[1px] transition-all cursor-pointer"
            >
              DOWNLOAD CV / RESUME ↗
            </button>
            <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#7A7D85]">
              [PDF DOSSIER]
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
