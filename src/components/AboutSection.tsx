import React from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

interface AboutSectionProps {
  reducedMotion: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ reducedMotion }) => {
  const { ref, inView } = useInView(0.08);

  return (
    <section
      id="about-section"
      ref={ref}
      className={`about-section about-text-only reveal ${
        inView || reducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="about-copy">
        <p className="eyebrow"><span className="eyebrow-mark" /> 07 / A little about me</p>
        <h2>Still learning,<br /><em>still becoming.</em></h2>
        <blockquote className="about-quote">“{PORTFOLIO_PROFILE.bioQuote}”</blockquote>

        <div className="about-bio">
          {PORTFOLIO_PROFILE.bioParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="about-facts">
          <div>
            <p className="experience-label">Outside the classroom</p>
            <ul>{PORTFOLIO_PROFILE.personalInterests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
          </div>
          <div>
            <p className="experience-label">Next, I&apos;m curious about</p>
            <ul>{PORTFOLIO_PROFILE.nextCuriosities.map((interest) => <li key={interest}>{interest}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
};
