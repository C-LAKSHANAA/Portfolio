import React from 'react';
import { PORTFOLIO_PROFILE, PROJECTS, ProjectItem } from '../data/portfolio';
import { ImageWithFallback } from './MediaWithFallback';

interface HeroSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectProject }) => {
  const railProjects = PROJECTS.filter((project) => project.slug !== 'personal-exploration').slice(0, 3);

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
          <h1 className="hero-headline">{PORTFOLIO_PROFILE.preferredName}</h1>
          <p className="hero-intro">{PORTFOLIO_PROFILE.intro}</p>
          <a className="hero-explore" href="#selected-works">
            <span className="hero-explore-icon" aria-hidden="true">→</span>
            <span>Explore<br />project notes</span>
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
          <span className="rail-eyebrow">Project notes / 01—{String(railProjects.length).padStart(2, '0')}</span>
          <h2>Class projects,<br />side projects,<br />and <em>open questions.</em></h2>
        </div>
        <div className="rail-projects">
          {railProjects.map((project, index) => (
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
                fallback={<span className={`rail-project-fallback project-fallback project-fallback-${index + 1}`} />}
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
          <span>A question in common?<br />Let&apos;s compare notes.</span>
          <span className="rail-contact-arrow" aria-hidden="true">→</span>
        </a>
      </aside>

      <div className="editorial-strip">
        <div className="strip-copy">
          <p className="strip-kicker">CURRENTLY / {PORTFOLIO_PROFILE.academics.academicYear}</p>
          <span className="strip-rule" />
          <p>{PORTFOLIO_PROFILE.academics.degree}</p>
          <p className="strip-affiliation">
            {PORTFOLIO_PROFILE.academics.college} · {PORTFOLIO_PROFILE.academics.university} · {PORTFOLIO_PROFILE.location}
          </p>
        </div>
        <div className="strip-photo strip-photo-one">
          <ImageWithFallback
            src={PROJECTS[2].coverImage}
            alt={PROJECTS[2].coverImageAlt}
            className="strip-image"
            fallback={<span className="project-fallback project-fallback-3" />}
          />
        </div>
        <div className="strip-photo strip-photo-two">
          <ImageWithFallback
            src={PROJECTS[3].coverImage}
            alt={PROJECTS[3].coverImageAlt}
            className="strip-image"
            fallback={<span className="project-fallback project-fallback-4" />}
          />
        </div>
        <div
          className="strip-stamp"
          aria-label={`Current year of study ${PORTFOLIO_PROFILE.academics.academicYear}; expected graduation ${PORTFOLIO_PROFILE.academics.graduationYear}`}
        >
          <span>Expected<br />graduation</span>
          <i />
          <span>{PORTFOLIO_PROFILE.academics.graduationYear}</span>
        </div>
      </div>
    </section>
  );
};
