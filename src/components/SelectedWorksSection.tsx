import React from 'react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import { ImageWithFallback } from './MediaWithFallback';

interface SelectedWorksSectionProps {
  reducedMotion: boolean;
  onSelectProject: (project: ProjectItem) => void;
  onHoverTick: () => void;
}

export const SelectedWorksSection: React.FC<SelectedWorksSectionProps> = ({
  reducedMotion,
  onSelectProject,
  onHoverTick,
}) => {
  const { ref: revealRef, inView } = useInView(0.08);
  const countLabel = String(PROJECTS.length).padStart(2, '0');

  return (
    <section
      id="selected-works"
      ref={revealRef}
      className={`works-section section-wrap reveal ${
        inView || reducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow-mark" /> 02 / Project notes</p>
          <h2>Projects &amp; <em>explorations.</em></h2>
        </div>
        <span className="section-count">{countLabel} project notes · open one to read more</span>
      </div>

      <div className="project-list">
        {PROJECTS.map((project, index) => (
          <article key={project.slug} className={`project-item project-item-${index + 1}`}>
            <button
              type="button"
              className="project-button"
              aria-label={`Open project note for ${project.title}`}
              onClick={() => onSelectProject(project)}
              onMouseEnter={onHoverTick}
            >
              <span className="project-image-wrap">
                <ImageWithFallback
                  src={project.coverImage}
                  alt={project.coverImageAlt}
                  className={project.coverFit === 'contain' ? 'project-image project-image-contain' : 'project-image'}
                  fallback={<div className={`project-fallback project-fallback-${index + 1}`} />}
                />
                <span className="project-image-index">{project.code}</span>
                <span className="project-image-status">
                  {project.coverIsSample ? 'SAMPLE IMAGE' : 'STUDENT ILLUSTRATION'}
                </span>
                <span className="project-open">↗</span>
              </span>
              <span className="project-caption">
                <span>
                  <span className="project-category">{project.category}</span>
                  <span className="project-title">{project.title}</span>
                </span>
                <span className="project-year">{project.year} <i>↗</i></span>
              </span>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};
