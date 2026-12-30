export interface ProjectGalleryImage {
  src: string;
  caption: string;
  placeholderLabel: string;
}

export interface ProjectItem {
  number: string;
  slug: string;
  code: string;
  title: string;
  year: string;
  category: string;
  shortDescription: string;
  fullDescription: string[];
  role: string;
  client: string;
  tools: string[];
  coverImage: string;
  galleryImages: ProjectGalleryImage[];
  videoUrl: string;
  outcomes: string[];
  externalUrl: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface SocialLinkItem {
  label: string;
  url: string;
}

/**
 * ============================================================================
 * PERSONAL PROFILE & SITE CONTENT
 * Edit the values below to personalize your portfolio.
 * ============================================================================
 */
export const PORTFOLIO_PROFILE = {
  // 1. Identity & Hero
  name: '[YOUR NAME]',
  title: '[CREATIVE DIRECTION & DIGITAL DESIGN]',
  intro:
    '[An independent creative practice shaping distinctive identities and digital experiences.]',

  // 2. Location, Availability & Contact
  location: '[CITY, COUNTRY]',
  timezone: 'UTC+0',
  availability: "[SELECTED COMMISSIONS '26]",
  email: 'email@yourdomain.com',

  // 3. Profile Image & Resume (place files in public/assets/...)
  profileImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=88',
  resumeUrl: '/assets/resume/your-name-resume.pdf',

  // 4. Social Links (replace '#' with your real https:// URLs)
  socials: [
    { label: 'X / Twitter', url: '#' },
    { label: 'GitHub', url: '#' },
    { label: 'LinkedIn', url: '#' },
  ] as SocialLinkItem[],

  // 5. About Section Copy
  pullQuote:
    '[Placeholder point of view: Make thoughtful ideas impossible to mistake, and impossible to forget.]',
  bioParagraphs: [
    '[Extended bio paragraph 01: Introduce your creative practice, the ideas that shape your work, and how you bring a distinct point of view to every brief.]',
    '[Extended bio paragraph 02: Share the studios, founders, and cultural voices you collaborate with to create enduring identities and digital experiences.]',
  ],

  // 6. Skills & Capabilities
  skills: [
    '01 · Creative Direction',
    '02 · Visual Identity',
    '03 · Digital Design',
    '04 · Editorial Systems',
    '05 · Motion Direction',
    '06 · Campaigns',
  ],

  // 7. Professional Experience Timeline
  experience: [
    {
      role: '[SENIOR CREATIVE TECHNOLOGIST]',
      organization: '[STUDIO / COMPANY]',
      period: '2024—PRESENT',
    },
    {
      role: '[INTERACTIVE ART DIRECTOR]',
      organization: '[DESIGN AGENCY]',
      period: '2022—2024',
    },
    {
      role: '[DIGITAL DESIGNER & DEVELOPER]',
      organization: '[INDEPENDENT PRACTICE]',
      period: '2020—2022',
    },
  ] as ExperienceItem[],

  // 8. Education
  education: [
    {
      degree: '[DEGREE / PROGRAM PLACEHOLDER]',
      institution: '[UNIVERSITY / INSTITUTION]',
      period: '2016—2020',
    },
  ] as EducationItem[],
};

/**
 * ============================================================================
 * SELECTED WORKS / PROJECTS
 * Add, reorder, or edit projects here. Every change updates the index,
 * hover previews, and case-study modals automatically.
 * ============================================================================
 */
export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    slug: 'project-one',
    code: 'ARTIFACT // 01',
    title: '[PROJECT TITLE ONE]',
    year: '2026',
    category: 'Architecture · Digital Editorial',
    shortDescription:
      '[Placeholder summary: A visual story for a forward-thinking architecture practice, pairing precise imagery with an expressive digital point of view.]',
    fullDescription: [
      '[Case study paragraph 01: Describe the creative challenge, the audience, and the idea that shaped this project.]',
      '[Case study paragraph 02: Detail the art direction, image language, typography, and digital experience developed for the story.]',
    ],
    role: '[Creative Director]',
    client: '[CLIENT / STUDIO PLACEHOLDER]',
    tools: ['Art Direction', 'Identity', 'Digital Design', 'Motion'],
    coverImage: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1800&q=85',
    galleryImages: [
      {
        src: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80',
        caption: 'FIG. 01A — Primary full-bleed interface composition',
        placeholderLabel: '[IMAGE PLACEHOLDER 01A // HERO PLATE]',
      },
      {
        src: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80',
        caption: 'FIG. 01B — Detail & typographic system study',
        placeholderLabel: '[IMAGE PLACEHOLDER 01B // DETAIL PLATE]',
      },
    ],
    videoUrl: '/assets/videos/project-01-reel.mp4',
    outcomes: [
      '[Outcome Placeholder 01 — Key performance or engagement result]',
      '[Outcome Placeholder 02 — Recognition, launch impact, or adoption]',
    ],
    externalUrl: '',
  },
  {
    number: '02',
    slug: 'project-two',
    code: 'ARTIFACT // 02',
    title: '[PROJECT TITLE TWO]',
    year: '2025',
    category: 'Interiors · Brand World',
    shortDescription:
      '[Placeholder summary: A richly textured brand world for a considered interiors studio, bringing its material sensibility into the digital space.]',
    fullDescription: [
      '[Case study paragraph 01: Describe the opportunity to translate a physical design language into a distinctive digital identity.]',
      '[Case study paragraph 02: Explain the image direction, typographic voice, and motion that bring the studio into focus.]',
    ],
    role: '[Art Director & Front-End]',
    client: '[CLIENT / STUDIO PLACEHOLDER]',
    tools: ['Art Direction', 'React', 'Tailwind CSS', 'Motion'],
    coverImage: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85',
    galleryImages: [
      {
        src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
        caption: 'FIG. 02A — Typographic spread & grid architecture',
        placeholderLabel: '[IMAGE PLACEHOLDER 02A // EDITORIAL SPREAD]',
      },
      {
        src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
        caption: 'FIG. 02B — Interactive index study',
        placeholderLabel: '[IMAGE PLACEHOLDER 02B // INDEX PLATE]',
      },
    ],
    videoUrl: '/assets/videos/project-02-reel.mp4',
    outcomes: [
      '[Outcome Placeholder 01 — Editorial or brand impact metric]',
      '[Outcome Placeholder 02 — Press, award, or client milestone]',
    ],
    externalUrl: '',
  },
  {
    number: '03',
    slug: 'project-three',
    code: 'ARTIFACT // 03',
    title: '[PROJECT TITLE THREE]',
    year: '2025',
    category: 'Cities · Digital Experience',
    shortDescription:
      '[Placeholder summary: A cinematic digital experience for a new landmark, balancing strong architectural photography and quiet editorial detail.]',
    fullDescription: [
      '[Case study paragraph 01: Establish the story behind the building and make its defining qualities clear at a glance.]',
      '[Case study paragraph 02: Shape the experience around architectural photography, clear pacing, and a confident typographic system.]',
    ],
    role: '[Design Engineer]',
    client: '[CLIENT / STUDIO PLACEHOLDER]',
    tools: ['Art Direction', 'Photography', 'Editorial', 'React'],
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85',
    galleryImages: [
      {
        src: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80',
        caption: 'FIG. 03A — 3D inspection state & HUD telemetry',
        placeholderLabel: '[IMAGE PLACEHOLDER 03A // SPATIAL VIEWPORT]',
      },
      {
        src: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80',
        caption: 'FIG. 03B — Wireframe X-ray architecture',
        placeholderLabel: '[IMAGE PLACEHOLDER 03B // WIREFRAME]',
      },
    ],
    videoUrl: '/assets/videos/project-03-reel.mp4',
    outcomes: [
      '[Outcome Placeholder 01 — Rendering performance or conversion lift]',
      '[Outcome Placeholder 02 — Cross-device responsiveness milestone]',
    ],
    externalUrl: '',
  },
  {
    number: '04',
    slug: 'project-four',
    code: 'ARTIFACT // 04',
    title: '[PROJECT TITLE FOUR]',
    year: '2024',
    category: 'Culture · Film & Campaign',
    shortDescription:
      '[Placeholder summary: An atmospheric campaign for an independent cultural project, inspired by movement, landscape, and late light.]',
    fullDescription: [
      '[Case study paragraph 01: Give an independent cultural project a visual language that feels unmistakably its own.]',
      '[Case study paragraph 02: Build a connected campaign across image-making, expressive typography, and a responsive digital home.]',
    ],
    role: '[Creative Director]',
    client: '[CLIENT / STUDIO PLACEHOLDER]',
    tools: ['Canvas 2D', 'Creative Direction', 'CSS', 'Sound Design'],
    coverImage: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1800&q=85',
    galleryImages: [
      {
        src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
        caption: 'FIG. 04A — Kinetic ribbon composition & index',
        placeholderLabel: '[IMAGE PLACEHOLDER 04A // EXHIBITION ARCHIVE]',
      },
      {
        src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        caption: 'FIG. 04B — Slit-scan motion study',
        placeholderLabel: '[IMAGE PLACEHOLDER 04B // MOTION STUDY]',
      },
    ],
    videoUrl: '/assets/videos/project-04-reel.mp4',
    outcomes: [
      '[Outcome Placeholder 01 — Exhibition visitor or digital archive reach]',
      '[Outcome Placeholder 02 — Design community or client outcome]',
    ],
    externalUrl: '',
  },
];
