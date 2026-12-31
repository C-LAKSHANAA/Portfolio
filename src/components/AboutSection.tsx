import React from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import { ImageWithFallback } from './MediaWithFallback';

interface AboutSectionProps {
  reducedMotion: boolean;
  onResumeMissing: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  reducedMotion,
  onResumeMissing,
}) => {
  const { ref, inView } = useInView(0.08);

  const handleResumeClick = async () => {
    try {
      const res = await fetch(PORTFOLIO_PROFILE.resumeUrl, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && !contentType.includes('text/html')) {
        window.open(PORTFOLIO_PROFILE.resumeUrl, '_blank', 'noopener,noreferrer');
        return;
      }
    } catch {
      // The resume is optional; report the missing file through the existing UI.
    }
    onResumeMissing();
  };

  return (
    <section
      id="about-section"
      ref={ref}
      className={`about-section reveal ${
        inView || reducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="about-portrait">
        <ImageWithFallback
          src={PORTFOLIO_PROFILE.studyImage}
          alt="Illustrated student character study with multiple poses"
          fallback={<div className="project-fallback project-fallback-2" />}
        />
        <div className="portrait-caption">
          <span>Character studies / sample</span>
          <span>Fig. 02</span>
        </div>
      </div>

      <div className="about-copy">
        <p className="eyebrow"><span className="eyebrow-mark" /> 03 / About the student</p>
        <h2>A little about<br /><em>how I work.</em></h2>
        <blockquote className="about-quote">“{PORTFOLIO_PROFILE.pullQuote}”</blockquote>

        <div className="about-bio">
          {PORTFOLIO_PROFILE.bioParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="skills-list" aria-label="Capabilities">
          {PORTFOLIO_PROFILE.skills.map((skill) => <span key={skill}>{skill}</span>)}
        </div>

        <div className="experience-list">
          <p className="experience-label">Projects &amp; activities</p>
          {PORTFOLIO_PROFILE.experience.map((item, index) => (
            <div className="experience-row" key={`${item.organization}-${index}`}>
              <span>{item.role} · {item.organization}</span>
              <span>{item.period}</span>
            </div>
          ))}
        </div>

        <div className="experience-list">
          <p className="experience-label">Education</p>
          {PORTFOLIO_PROFILE.education.map((item, index) => (
            <div className="experience-row" key={`${item.institution}-${index}`}>
              <span>{item.degree} · {item.institution}</span>
              <span>{item.period}</span>
            </div>
          ))}
        </div>

        <button type="button" className="resume-link" onClick={handleResumeClick}>
          Download résumé / CV ↗
        </button>
      </div>
    </section>
  );
};
