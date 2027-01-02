import React from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import { ImageWithFallback } from './MediaWithFallback';

interface StudentSectionProps {
  reducedMotion: boolean;
}

interface SectionHeadingProps {
  number: string;
  label: string;
  title: React.ReactNode;
  note?: string;
  headingId: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ number, label, title, note, headingId }) => (
  <div className="section-heading">
    <div>
      <p className="eyebrow"><span className="eyebrow-mark" /> {number} / {label}</p>
      <h2 id={headingId}>{title}</h2>
    </div>
    {note && <span className="section-count">{note}</span>}
  </div>
);

const revealClass = (inView: boolean, reducedMotion: boolean) =>
  `reveal ${inView || reducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`;

export const AcademicSection: React.FC<StudentSectionProps> = ({ reducedMotion }) => {
  const { ref, inView } = useInView(0.08);
  const academics = PORTFOLIO_PROFILE.academics;

  return (
    <section
      id="academic-section"
      ref={ref}
      aria-labelledby="academic-heading"
      className={`academic-section section-wrap ${revealClass(inView, reducedMotion)}`}
    >
      <SectionHeading
        number="03"
        label="At college"
        title={<>What I&apos;m <em>studying.</em></>}
        note={`Year ${academics.academicYear} · expected graduation ${academics.graduationYear}`}
        headingId="academic-heading"
      />

      <div className="academic-overview">
        <div className="academic-degree">
          <span className="academic-label">Currently in year {academics.academicYear}</span>
          <h3>{academics.degree}</h3>
          <p>{academics.department}</p>
        </div>
        <dl className="academic-details">
          <div>
            <dt>College</dt>
            <dd>{academics.college}</dd>
          </div>
          <div>
            <dt>University</dt>
            <dd>{academics.university}</dd>
          </div>
          <div>
            <dt>Current year</dt>
            <dd>{academics.academicYear}</dd>
          </div>
          <div>
            <dt>Graduation</dt>
            <dd>{academics.graduationYear}</dd>
          </div>
        </dl>
      </div>

      <div className="academic-lists">
        <div>
          <p className="journal-label">Classes on my mind</p>
          <ol className="indexed-list">
            {academics.coursework.map((course, index) => (
              <li key={course}><span>0{index + 1}</span>{course}</li>
            ))}
          </ol>
        </div>
        <div>
          <p className="journal-label">Questions I&apos;m exploring</p>
          <ol className="indexed-list">
            {academics.interests.map((interest, index) => (
              <li key={interest}><span>0{index + 1}</span>{interest}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export const ExplorationSection: React.FC<StudentSectionProps> = ({ reducedMotion }) => {
  const { ref, inView } = useInView(0.08);

  return (
    <section
      id="exploration-section"
      ref={ref}
      aria-labelledby="exploration-heading"
      className={`exploration-section section-wrap ${revealClass(inView, reducedMotion)}`}
    >
      <SectionHeading
        number="04"
        label="Learning in public"
        title={<>Trying things, <em>keeping notes.</em></>}
        note={`Updated / ${PORTFOLIO_PROFILE.explorationUpdated}`}
        headingId="exploration-heading"
      />

      <div className="exploration-columns">
        <div className="exploration-column">
          <p className="journal-label">Currently learning</p>
          <ul className="indexed-list">
            {PORTFOLIO_PROFILE.currentlyLearning.map((item, index) => (
              <li key={item}><span>0{index + 1}</span>{item}</li>
            ))}
          </ul>
        </div>
        <div className="exploration-column">
          <p className="journal-label">Skills &amp; tools in practice</p>
          <ul className="indexed-list">
            {[...PORTFOLIO_PROFILE.practicedSkills, ...PORTFOLIO_PROFILE.tools].map((item, index) => (
              <li key={`${item}-${index}`}><span>0{index + 1}</span>{item}</li>
            ))}
          </ul>
        </div>
        <div className="exploration-column">
          <p className="journal-label">Questions I&apos;m curious about</p>
          <ul className="indexed-list">
            {PORTFOLIO_PROFILE.academics.interests.map((item, index) => (
              <li key={item}><span>0{index + 1}</span>{item}</li>
            ))}
          </ul>
        </div>
        <div className="exploration-column exploration-column-learning">
          <p className="journal-label">Experiments &amp; next builds</p>
          <p className="exploration-subheading">On my desk</p>
          <ul className="indexed-list">
            {PORTFOLIO_PROFILE.experiments.map((item, index) => (
              <li key={item}><span>0{index + 1}</span>{item}</li>
            ))}
          </ul>
          <p className="exploration-subheading">One day, soon</p>
          <ul className="indexed-list">
            {PORTFOLIO_PROFILE.nextBuilds.map((item, index) => (
              <li key={item}><span>0{index + 1}</span>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export const CampusLifeSection: React.FC<StudentSectionProps> = ({ reducedMotion }) => {
  const { ref, inView } = useInView(0.08);

  return (
    <section
      id="campus-section"
      ref={ref}
      aria-labelledby="campus-heading"
      className={`campus-section section-wrap ${revealClass(inView, reducedMotion)}`}
    >
      <SectionHeading
        number="05"
        label="Around campus"
        title={<>Learning beyond <em>the syllabus.</em></>}
        note="Clubs · workshops · events · people"
        headingId="campus-heading"
      />

      <div className="campus-intro">
        <p className="campus-lede">
          I want to remember the people, workshops, and small campus moments that never make
          it onto a syllabus.
        </p>
        <span className="academic-label">Add a caption and a photo when you have one</span>
      </div>
      <div className="campus-gallery">
        {PORTFOLIO_PROFILE.activities.map((activity, index) => (
          <article className={`campus-story campus-story-${index + 1}`} key={`${activity.category}-${index}`}>
            <div className="campus-story-visual">
              <ImageWithFallback
                src={activity.image}
                alt={activity.imageAlt ?? `${activity.category} — ${activity.title}`}
                className="campus-story-image"
                fallback={
                  <span className="campus-story-photo-prompt">
                    [ADD A PHOTO: {activity.category.replace(/^\[|\]$/g, '')}]
                  </span>
                }
              />
              <span className="campus-story-frame-number">PHOTO / 0{index + 1}</span>
            </div>
            <div className="campus-story-caption">
              <p className="activity-category">{activity.category}</p>
              <h3>{activity.title}</h3>
              <p className="activity-detail">{activity.detail}</p>
              <span className="activity-period">{activity.period}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export const JourneyTimelineSection: React.FC<StudentSectionProps> = ({ reducedMotion }) => {
  const { ref, inView } = useInView(0.08);
  const [activeMoment, setActiveMoment] = React.useState<number | null>(0);
  const moments = [
    ...PORTFOLIO_PROFILE.journey,
    ...PORTFOLIO_PROFILE.activities.map(({ category, title, period, detail }) => ({
      category,
      title,
      period,
      detail,
    })),
    ...PORTFOLIO_PROFILE.achievements.map(({ category, title, year, detail, organization }) => ({
      category,
      title,
      period: year,
      detail: `${detail} (${organization})`,
    })),
  ];

  return (
    <section
      id="timeline-section"
      ref={ref}
      aria-labelledby="timeline-heading"
      className={`journey-timeline-section section-wrap ${revealClass(inView, reducedMotion)}`}
    >
      <SectionHeading
        number="06"
        label="The timeline"
        title={<>Moments from my<br /><em>college years.</em></>}
        note="Pick a year or term to open a note"
        headingId="timeline-heading"
      />

      <div className="journey-timeline">
        {moments.map((moment, index) => {
          const isActive = activeMoment === index;
          const noteId = `journey-note-${index + 1}`;

          return (
            <article className={`journey-moment${isActive ? ' is-active' : ''}`} key={`${moment.category}-${index}`}>
              <span className="journey-moment-marker" aria-hidden="true" />
              <button
                type="button"
                className="journey-moment-trigger"
                aria-expanded={isActive}
                aria-controls={noteId}
                onClick={() => setActiveMoment(isActive ? null : index)}
              >
                <span className="journey-moment-index">0{index + 1}</span>
                <span className="journey-moment-main">
                  <span className="journey-moment-category">{moment.category}</span>
                  <span className="journey-moment-title">{moment.title}</span>
                </span>
                <span className="journey-moment-period">{moment.period}</span>
                <span className="journey-moment-toggle" aria-hidden="true">{isActive ? '−' : '+'}</span>
              </button>
              <div id={noteId} className="journey-moment-note" hidden={!isActive}>
                <p>{moment.detail}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
