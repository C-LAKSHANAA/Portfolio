import React from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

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
        label="The classroom"
        title={<>The shape of my <em>studies.</em></>}
        note={`${academics.academicYear} · graduating ${academics.graduationYear}`}
        headingId="academic-heading"
      />

      <div className="academic-overview">
        <div className="academic-degree">
          <span className="academic-label">Program / {academics.academicYear}</span>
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
          <p className="journal-label">Coursework on my mind</p>
          <ol className="indexed-list">
            {academics.coursework.map((course, index) => (
              <li key={course}><span>0{index + 1}</span>{course}</li>
            ))}
          </ol>
        </div>
        <div>
          <p className="journal-label">Questions I&apos;m following</p>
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
        note="Skills / tools / current curiosities"
        headingId="exploration-heading"
      />

      <div className="exploration-columns">
        <div className="exploration-column">
          <p className="journal-label">Things I&apos;ve practiced</p>
          <ul className="indexed-list">
            {PORTFOLIO_PROFILE.practicedSkills.map((skill, index) => (
              <li key={skill}><span>0{index + 1}</span>{skill}</li>
            ))}
          </ul>
        </div>
        <div className="exploration-column">
          <p className="journal-label">Tools I&apos;ve used</p>
          <ul className="indexed-list">
            {PORTFOLIO_PROFILE.tools.map((tool, index) => (
              <li key={tool}><span>0{index + 1}</span>{tool}</li>
            ))}
          </ul>
        </div>
        <div className="exploration-column exploration-column-learning">
          <p className="journal-label">Currently exploring</p>
          <ul className="indexed-list">
            {PORTFOLIO_PROFILE.currentlyLearning.map((item, index) => (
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
        note="A record of things I take part in"
        headingId="campus-heading"
      />

      <div className="campus-intro">
        <p className="campus-lede">
          College happens in the in-between moments, too. This is a place for the people,
          communities, and experiments that shape my days outside class.
        </p>
        <span className="academic-label">Clubs · Events · Making things together</span>
      </div>
      <div className="activity-list">
        {PORTFOLIO_PROFILE.activities.map((activity, index) => (
          <article className="activity-row" key={`${activity.category}-${index}`}>
            <span className="activity-index">0{index + 1}</span>
            <div className="activity-main">
              <p className="activity-category">{activity.category}</p>
              <h3>{activity.title}</h3>
              <p className="activity-detail">{activity.detail}</p>
            </div>
            <span className="activity-period">{activity.period}</span>
          </article>
        ))}
      </div>
    </section>
  );
};

export const AchievementsSection: React.FC<StudentSectionProps> = ({ reducedMotion }) => {
  const { ref, inView } = useInView(0.08);

  return (
    <section
      id="achievements-section"
      ref={ref}
      aria-labelledby="achievements-heading"
      className={`achievements-section section-wrap ${revealClass(inView, reducedMotion)}`}
    >
      <SectionHeading
        number="06"
        label="Little milestones"
        title={<>Things worth <em>remembering.</em></>}
        note="Awards / courses / moments"
        headingId="achievements-heading"
      />

      <div className="milestone-list">
        {PORTFOLIO_PROFILE.achievements.map((milestone, index) => (
          <article className="milestone-row" key={`${milestone.category}-${index}`}>
            <span className="milestone-index">0{index + 1}</span>
            <span className="milestone-category">{milestone.category}</span>
            <h3>{milestone.title}</h3>
            <span className="milestone-organization">{milestone.organization}</span>
            <span className="milestone-year">{milestone.year}</span>
          </article>
        ))}
      </div>
    </section>
  );
};
