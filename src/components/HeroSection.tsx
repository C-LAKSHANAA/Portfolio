import React from 'react';
import { PORTFOLIO_PROFILE, PROJECTS, ProjectItem } from '../data/portfolio';
import { ImageWithFallback } from './MediaWithFallback';

interface HeroSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectProject }) => {
  return (
    <section id="hero" className="portfolio-frame">
      <div className="hero-left">
        <div className="hero-image-wrap">
          <img
            className="hero-image"
            src={PORTFOLIO_PROFILE.profileImage}
            alt="Illustrated student portrait in warm afternoon light"
            fetchPriority="high"
          />
        </div>
        <div className="hero-shade" aria-hidden="true" />

        <div className="hero-copy">
          <p className="hero-kicker">
            <span>{PORTFOLIO_PROFILE.title}</span><i />
          </p>
          <h1 className="hero-headline">{PORTFOLIO_PROFILE.name}</h1>
          <p className="hero-intro">{PORTFOLIO_PROFILE.intro}</p>
          <a className="hero-explore" href="#selected-works">
            <span className="hero-explore-icon" aria-hidden="true">→</span>
            <span>Browse<br />my projects</span>
          </a>
        </div>

        <div className="hero-photo-note">
          {PORTFOLIO_PROFILE.academics.interests.slice(0, 3).map((interest) => (
            <span key={interest}>{interest}</span>
          ))}
        </div>
      </div>

      <aside className="story-rail" aria-label="Selected projects">
        <div className="rail-heading">
          <span className="rail-eyebrow">A few open tabs / 01—04</span>
          <h2>Ideas, attempts,<br />and <em>what&apos;s next.</em></h2>
        </div>
        <div className="rail-projects">
          {PROJECTS.filter((project) => project.slug !== 'personal-exploration').slice(0, 3).map((project) => (
            <button
              className="rail-project"
              key={project.slug}
              type="button"
              onClick={() => onSelectProject(project)}
              aria-label={`Open ${project.title} case study`}
            >
              <ImageWithFallback
                src={project.coverImage}
                alt=""
                className="rail-project-image"
                fallback={<span className="rail-project-fallback" />}
              />
              <span className="rail-project-number">{project.number}</span>
              <span className="rail-project-caption">
                <span>{project.category.split(' · ')[0]}</span>
                <span aria-hidden="true">⟶</span>
              </span>
            </button>
          ))}
        </div>
        <a className="rail-contact" href="#contact-section">
          <span>Always glad to meet<br />a fellow curious mind.</span>
          <span className="rail-contact-arrow" aria-hidden="true">→</span>
        </a>
      </aside>

      <div className="editorial-strip">
        <div className="strip-copy">
          <p className="strip-kicker">{PORTFOLIO_PROFILE.academics.academicYear} / CURRENT YEAR</p>
          <span className="strip-rule" />
          <p>{PORTFOLIO_PROFILE.academics.degree}</p>
          <p className="strip-affiliation">
            {PORTFOLIO_PROFILE.academics.college} · {PORTFOLIO_PROFILE.academics.university}
          </p>
        </div>
        <div className="strip-photo strip-photo-one">
          <ImageWithFallback
            src={PROJECTS[2].coverImage}
            alt={PROJECTS[2].coverImageAlt}
            className="strip-image"
            fallback={<span className="rail-project-fallback" />}
          />
        </div>
        <div className="strip-photo strip-photo-two">
          <ImageWithFallback
            src={PROJECTS[3].coverImage}
            alt="A landscape study in late afternoon light"
            className="strip-image"
            fallback={<span className="rail-project-fallback" />}
          />
        </div>
        <div
          className="strip-stamp"
          aria-label={`Current academic year ${PORTFOLIO_PROFILE.academics.academicYear}; graduating ${PORTFOLIO_PROFILE.academics.graduationYear}`}
        >
          <span>Graduating</span>
          <i />
          <span>{PORTFOLIO_PROFILE.academics.graduationYear}</span>
        </div>
      </div>
    </section>
  );
};
