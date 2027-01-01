import React from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export type SectionChapter =
  | 'hero'
  | 'selected-works'
  | 'academic-section'
  | 'journey-section'
  | 'about-section'
  | 'contact-section';

interface HudNavigationProps {
  activeSection: SectionChapter;
  onNavigate: (id: SectionChapter) => void;
}

const NAV_ITEMS: { id: SectionChapter; label: string }[] = [
  { id: 'selected-works', label: 'Work' },
  { id: 'academic-section', label: 'Academics' },
  { id: 'journey-section', label: 'Journey' },
  { id: 'about-section', label: 'About' },
  { id: 'contact-section', label: 'Contact' },
];

export const HudNavigation: React.FC<HudNavigationProps> = ({
  activeSection,
  onNavigate,
}) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, target: SectionChapter) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          aria-current={activeSection === 'hero' ? 'location' : undefined}
          className="site-brand"
        >
          <span className="brand-mark">{PORTFOLIO_PROFILE.name}</span>
          <sup className="brand-registration">PORTFOLIO</sup>
        </a>

        <nav aria-label="Primary Navigation" className="site-nav">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={isActive ? 'nav-link is-active' : 'nav-link'}
              >
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <a
          className="nav-project"
          href="#contact-section"
          onClick={(e) => handleLinkClick(e, 'contact-section')}
        >
          <span>Say hello</span><i aria-hidden="true">→</i>
        </a>
      </div>
    </header>
  );
};
