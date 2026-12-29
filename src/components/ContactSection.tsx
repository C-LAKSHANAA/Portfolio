import React, { useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

interface ContactSectionProps {
  reducedMotion: boolean;
  onCopyEmail: () => void;
  onCursorLabel: (label: string | null) => void;
  onSocialPlaceholder: (platform: string) => void;
  onBackToTop: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  reducedMotion,
  onCopyEmail,
  onCursorLabel,
  onSocialPlaceholder,
  onBackToTop,
}) => {
  const { ref: revealRef, inView } = useInView(0.1);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopyEmail();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer
      id="contact-section"
      ref={revealRef}
      className={`relative w-full max-w-[1440px] mx-auto px-5 sm:px-10 pt-20 pb-24 border-t border-[#7A7D85]/20 transition-all duration-700 ease-out ${
        inView || reducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#7A7D85] mb-8">
        <span className="w-1.5 h-1.5 bg-[#FF3E24] inline-block" />
        <span>04 // TRANSMISSION</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-16">
        <div className="lg:col-span-8">
          <h2 className="velocity-skew font-editorial text-4xl sm:text-6xl lg:text-7xl tracking-[-0.025em] leading-[0.95] text-[#EDEAE2]">
            Let&apos;s build something{' '}
            <span className="italic text-[#D8DCE3]">unforgettable.</span>
          </h2>
        </div>

        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4">
          <button
            type="button"
            onClick={handleCopy}
            onMouseEnter={() => onCursorLabel('COPY')}
            onMouseLeave={() => onCursorLabel(null)}
            aria-label={`Copy email address ${PORTFOLIO_PROFILE.email}`}
            className="group flex items-center gap-3 border border-[#D8DCE3]/45 px-5 py-3 bg-[#16171B]/70 hover:border-[#FF3E24] active:translate-y-[1px] transition-all cursor-pointer"
          >
            <span className="font-editorial italic text-xl sm:text-2xl text-[#EDEAE2]">
              {PORTFOLIO_PROFILE.email}
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#FF3E24]">
              {copied ? 'COPIED ✓' : 'COPY'}
            </span>
          </button>

          <div className="flex items-center gap-5 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#7A7D85]">
            {PORTFOLIO_PROFILE.socials.map((soc) => {
              const isRealLink = soc.url.startsWith('http');
              return (
                <a
                  key={soc.label}
                  href={soc.url}
                  target={isRealLink ? '_blank' : undefined}
                  rel={isRealLink ? 'noopener noreferrer' : undefined}
                  onClick={(e) => {
                    if (!isRealLink) {
                      e.preventDefault();
                      onSocialPlaceholder(soc.label);
                    }
                  }}
                  className="refractive-link hover:text-[#EDEAE2]"
                >
                  {soc.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-[#7A7D85]/20 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#7A7D85]">
        <span>© 2026 {PORTFOLIO_PROFILE.name} // THE MERCURIAL MONOGRAPH</span>
        <button
          type="button"
          onClick={onBackToTop}
          className="text-[#EDEAE2] hover:text-[#FF3E24] active:translate-y-[1px] transition-all cursor-pointer"
        >
          BACK TO TOP ↑
        </button>
      </div>
    </footer>
  );
};
