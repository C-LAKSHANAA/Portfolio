import React, { useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

interface ContactSectionProps {
  reducedMotion: boolean;
  onCopyEmail: () => Promise<boolean>;
  onSocialPlaceholder: (platform: string) => void;
  onBackToTop: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  reducedMotion,
  onCopyEmail,
  onSocialPlaceholder,
  onBackToTop,
}) => {
  const { ref, inView } = useInView(0.1);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const copiedSuccessfully = await onCopyEmail();
    setCopied(copiedSuccessfully);
    if (copiedSuccessfully) window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer
      id="contact-section"
      ref={ref}
      className={`contact-section reveal ${
        inView || reducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <p className="eyebrow"><span className="eyebrow-mark" /> 08 / Say hello</p>
      <h2 className="contact-heading">Always open to<br /><em>good conversations.</em></h2>
      <p className="contact-intro">
        Have a question, a shared interest, or something you&apos;re figuring out? I&apos;d be glad to hear from you.
      </p>
      <div className="contact-row">
        <button
          type="button"
          className="contact-email"
          onClick={handleCopy}
          aria-label={`Copy email address ${PORTFOLIO_PROFILE.email}`}
        >
          {PORTFOLIO_PROFILE.email}<span>{copied ? 'Copied ✓' : 'Copy address +'}</span>
        </button>
        <div className="contact-social-group">
          <span className="contact-social-label">Find me around the internet</span>
          <div className="social-links">
            {PORTFOLIO_PROFILE.socials.map((social) => {
              const isRealLink = social.url.startsWith('http');
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target={isRealLink ? '_blank' : undefined}
                  rel={isRealLink ? 'noopener noreferrer' : undefined}
                  onClick={(event) => {
                    if (!isRealLink) {
                      event.preventDefault();
                      onSocialPlaceholder(social.label);
                    }
                  }}
                >
                  {social.label} ↗
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <div className="contact-footer">
        <span>© {new Date().getFullYear()} {PORTFOLIO_PROFILE.name} · Student journal</span>
        <button type="button" onClick={onBackToTop}>Back to the beginning ↑</button>
      </div>
    </footer>
  );
};
