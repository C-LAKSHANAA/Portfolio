import React from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

interface ContactSectionProps {
  onCopyEmail: () => void;
  onSocialClick: (platform: string) => void;
  onBackToTop: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onCopyEmail,
  onSocialClick,
  onBackToTop,
}) => {
  return (
    <footer
      id="contact-section"
      className="relative w-full max-w-[1440px] mx-auto px-5 sm:px-10 pt-20 pb-24 border-t border-[#7A7D85]/20"
    >
      <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#7A7D85] mb-8">
        <span className="w-1.5 h-1.5 bg-[#FF3E24] inline-block" />
        <span>04 // TRANSMISSION</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-16">
        <div className="lg:col-span-8">
          <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl tracking-[-0.025em] leading-[0.95] text-[#EDEAE2]">
            Let&apos;s build something{' '}
            <span className="italic text-[#D8DCE3]">unforgettable.</span>
          </h2>
        </div>

        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4">
          <button
            type="button"
            onClick={onCopyEmail}
            aria-label={`Copy email address ${PORTFOLIO_PROFILE.email}`}
            className="group flex items-center gap-3 border border-[#D8DCE3]/45 px-5 py-3 bg-[#16171B]/70 hover:border-[#FF3E24] transition-colors cursor-pointer"
          >
            <span className="font-editorial italic text-xl sm:text-2xl text-[#EDEAE2]">
              {PORTFOLIO_PROFILE.email}
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#FF3E24]">
              COPY
            </span>
          </button>

          <div className="flex items-center gap-5 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#7A7D85]">
            {PORTFOLIO_PROFILE.socials.map((soc) => (
              <a
                key={soc.label}
                href={soc.url}
                onClick={(e) => {
                  if (soc.placeholder) {
                    e.preventDefault();
                    onSocialClick(soc.label);
                  }
                }}
                className="refractive-link hover:text-[#EDEAE2]"
              >
                {soc.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Minimal Monograph Footer */}
      <div className="pt-8 border-t border-[#7A7D85]/20 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#7A7D85]">
        <span>© 2026 {PORTFOLIO_PROFILE.name} // THE MERCURIAL MONOGRAPH</span>
        <button
          type="button"
          onClick={onBackToTop}
          className="text-[#EDEAE2] hover:text-[#FF3E24] transition-colors cursor-pointer"
        >
          BACK TO TOP ↑
        </button>
      </div>
    </footer>
  );
};
