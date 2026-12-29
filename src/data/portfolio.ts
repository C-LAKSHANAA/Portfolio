export type ArtworkType = 'topography' | 'constructivist' | 'wireframe3d' | 'slitscan';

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
  artworkType: ArtworkType;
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
  title: '[CREATIVE TECHNOLOGIST & DIGITAL ARCHITECT]',
  monographTitle: 'Mercurial',
  monographSubtitle: 'Monograph',
  intro:
    '[Short editorial introduction placeholder — crafting experimental digital architecture, tactile WebGL interfaces, and cinema-grade web systems.]',

  // 2. Location, Availability & Contact
  location: '[CITY, COUNTRY]',
  timezone: 'UTC+0',
  availability: "[SELECTED COMMISSIONS '26]",
  email: 'email@yourdomain.com',

  // 3. Profile Image & Resume (place files in public/assets/...)
  profileImage: '/assets/profile/profile-portrait.jpg',
  resumeUrl: '/assets/resume/your-name-resume.pdf',

  // 4. Social Links (replace '#' with your real https:// URLs)
  socials: [
    { label: 'X / Twitter', url: '#' },
    { label: 'GitHub', url: '#' },
    { label: 'LinkedIn', url: '#' },
  ] as SocialLinkItem[],

  // 5. About Section Copy
  pullQuote:
    '[Placeholder manifesto: Treating the browser not as a document, but as a tactile sculptural medium where typography and physics converge.]',
  bioParagraphs: [
    '[Extended bio paragraph 01: Describe your multidisciplinary background, obsession with craft, and how you bridge editorial visual design with experimental front-end engineering.]',
    '[Extended bio paragraph 02: Highlight collaborations with ambitious studios, founders, and cultural institutions—creating memorable digital flagship experiences.]',
  ],

  // 6. Skills & Capabilities
  skills: [
    '01 · Art Direction',
    '02 · WebGL / GLSL',
    '03 · Design Systems',
    '04 · Kinetic Type',
    '05 · Spatial UI',
    '06 · Motion Architecture',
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
    category: 'Interactive · Topographic Shader',
    shortDescription:
      '[Placeholder summary: An experimental WebGL terrain synthesizer translating real-time telemetry into sculptural monochrome elevation contours.]',
    fullDescription: [
      '[Case study paragraph 01: Describe the core creative or technical challenge solved in this project.]',
      '[Case study paragraph 02: Detail the visual system, shader pipeline, typography, and interaction design crafted for this project.]',
    ],
    role: '[Lead Creative Technologist]',
    client: '[CLIENT / STUDIO PLACEHOLDER]',
    tools: ['WebGL', 'GLSL', 'TypeScript', 'React'],
    coverImage: '/assets/projects/project-01-cover.jpg',
    galleryImages: [
      {
        src: '/assets/projects/project-01-gallery-1.jpg',
        caption: 'FIG. 01A — Primary full-bleed interface composition',
        placeholderLabel: '[IMAGE PLACEHOLDER 01A // HERO PLATE]',
      },
      {
        src: '/assets/projects/project-01-gallery-2.jpg',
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
    artworkType: 'topography',
  },
  {
    number: '02',
    slug: 'project-two',
    code: 'ARTIFACT // 02',
    title: '[PROJECT TITLE TWO]',
    year: '2025',
    category: 'Editorial · Brand Monograph',
    shortDescription:
      '[Placeholder summary: A Swiss-inspired digital monograph for an architectural studio—pairing monumental serif typography with hairline grids.]',
    fullDescription: [
      '[Case study paragraph 01: Describe the editorial hierarchy and pacing challenge addressed in this engagement.]',
      '[Case study paragraph 02: Explain the grid system, typographic pairing, and custom motion choreography.]',
    ],
    role: '[Art Director & Front-End]',
    client: '[CLIENT / STUDIO PLACEHOLDER]',
    tools: ['Art Direction', 'React', 'Tailwind CSS', 'Motion'],
    coverImage: '/assets/projects/project-02-cover.jpg',
    galleryImages: [
      {
        src: '/assets/projects/project-02-gallery-1.jpg',
        caption: 'FIG. 02A — Typographic spread & grid architecture',
        placeholderLabel: '[IMAGE PLACEHOLDER 02A // EDITORIAL SPREAD]',
      },
      {
        src: '/assets/projects/project-02-gallery-2.jpg',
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
    artworkType: 'constructivist',
  },
  {
    number: '03',
    slug: 'project-three',
    code: 'ARTIFACT // 03',
    title: '[PROJECT TITLE THREE]',
    year: '2025',
    category: 'Spatial UI · 3D Geometry',
    shortDescription:
      '[Placeholder summary: A real-time 3D spatial inspection interface engineered for precision hardware visualization and clinical HUD telemetry.]',
    fullDescription: [
      '[Case study paragraph 01: Balancing real-time 3D fidelity with instant load times and crisp legibility.]',
      '[Case study paragraph 02: Custom WebGL pipeline, camera choreography, and minimal spatial HUD overlays.]',
    ],
    role: '[Design Engineer]',
    client: '[CLIENT / STUDIO PLACEHOLDER]',
    tools: ['Three.js', 'WebGL', 'TypeScript', 'Spatial UI'],
    coverImage: '/assets/projects/project-03-cover.jpg',
    galleryImages: [
      {
        src: '/assets/projects/project-03-gallery-1.jpg',
        caption: 'FIG. 03A — 3D inspection state & HUD telemetry',
        placeholderLabel: '[IMAGE PLACEHOLDER 03A // SPATIAL VIEWPORT]',
      },
      {
        src: '/assets/projects/project-03-gallery-2.jpg',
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
    artworkType: 'wireframe3d',
  },
  {
    number: '04',
    slug: 'project-four',
    code: 'ARTIFACT // 04',
    title: '[PROJECT TITLE FOUR]',
    year: '2024',
    category: 'Creative Direction · Slit-Scan',
    shortDescription:
      '[Placeholder summary: An interactive kinetic ribbon and slit-scan exhibition archive celebrating experimental motion design.]',
    fullDescription: [
      '[Case study paragraph 01: Translating physical exhibition energy into an intuitive digital archive.]',
      '[Case study paragraph 02: Procedural canvas visuals, kinetic type responses, and archival index navigation.]',
    ],
    role: '[Creative Director]',
    client: '[CLIENT / STUDIO PLACEHOLDER]',
    tools: ['Canvas 2D', 'Creative Direction', 'CSS', 'Sound Design'],
    coverImage: '/assets/projects/project-04-cover.jpg',
    galleryImages: [
      {
        src: '/assets/projects/project-04-gallery-1.jpg',
        caption: 'FIG. 04A — Kinetic ribbon composition & index',
        placeholderLabel: '[IMAGE PLACEHOLDER 04A // EXHIBITION ARCHIVE]',
      },
      {
        src: '/assets/projects/project-04-gallery-2.jpg',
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
    artworkType: 'slitscan',
  },
];
