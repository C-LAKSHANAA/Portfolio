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
            alt="Portrait placeholder in golden-hour light"
            fetchPriority="high"
          />
        </div>
        <div className="hero-shade" aria-hidden="true" />

        <div className="hero-copy">
          <p className="hero-kicker">
            <span>{PORTFOLIO_PROFILE.title}</span><i />
          </p>
          <h1 className="hero-headline">
            Stories<br />Beyond<br /><em>Ordinary.</em>
          </h1>
          <a className="hero-explore" href="#selected-works">
            <span className="hero-explore-icon" aria-hidden="true">→</span>
            <span>Explore<br />our work</span>
          </a>
        </div>

        <div className="hero-photo-note">
          <span>People</span><span>Places</span><span>Perspectives</span>
        </div>
      </div>

      <aside className="story-rail" aria-label="Selected projects">
        <div className="rail-heading">
          <span className="rail-eyebrow">A selection / 01—03</span>
          <h2>Visual stories<br />for <em>real life.</em></h2>
        </div>
        <div className="rail-projects">
          {PROJECTS.slice(0, 3).map((project) => (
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
          <span>Let&apos;s create<br />something meaningful.</span>
          <span className="rail-contact-arrow" aria-hidden="true">→</span>
        </a>
      </aside>

      <div className="editorial-strip">
        <div className="strip-copy">
          <p className="strip-kicker">Turning moments<br />into meaning</p>
          <span className="strip-rule" />
          <p>{PORTFOLIO_PROFILE.intro}</p>
        </div>
        <div className="strip-photo strip-photo-one">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=82"
            alt="Sunlit portrait, placeholder image"
            className="strip-image"
            fallback={<span className="rail-project-fallback" />}
          />
        </div>
        <div className="strip-photo strip-photo-two">
          <ImageWithFallback
            src={PROJECTS[3].coverImage}
            alt="Sunlit landscape, placeholder image"
            className="strip-image"
            fallback={<span className="rail-project-fallback" />}
          />
        </div>
        <div className="strip-stamp" aria-label="Independent creative practice, established 2020">
          <span>Independent practice</span>
          <i />
          <span>Est. 2020</span>
        </div>
      </div>
    </section>
  );
};
