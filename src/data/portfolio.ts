export type ArtworkType = 'topography' | 'constructivist' | 'wireframe3d' | 'slitscan';

export interface ProjectMediaSlot {
  id: string;
  kind: 'image' | 'video';
  label: string;
  caption: string;
  aspect: string;
}

export interface ProjectItem {
  index: string;
  slug: string;
  code: string;
  title: string;
  year: string;
  discipline: string;
  role: string;
  client: string;
  outcome: string;
  summary: string;
  challenge: string;
  approach: string;
  results: string[];
  artworkType: ArtworkType;
  mediaSlots: ProjectMediaSlot[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
}

export interface SocialLinkItem {
  label: string;
  url: string;
  placeholder: boolean;
}

export const PORTFOLIO_PROFILE = {
  name: '[YOUR NAME]',
  role: '[CREATIVE TECHNOLOGIST & DIGITAL ARCHITECT]',
  monographTitle: 'Mercurial',
  monographSubtitle: 'Monograph',
  intro:
    '[Short editorial introduction placeholder — crafting experimental digital architecture, tactile WebGL interfaces, and cinema-grade web systems.]',
  location: '[CITY, COUNTRY]',
  timezone: 'UTC+0',
  availability: "[SELECTED COMMISSIONS '26]",
  email: '[email@yourdomain.com]',
  pullQuote:
    '[Placeholder manifesto: Treating the browser not as a document, but as a tactile sculptural medium where typography and physics converge.]',
  bioParagraphs: [
    '[Extended bio paragraph 01: Describe your multidisciplinary background, obsession with craft, and how you bridge editorial visual design with experimental front-end engineering.]',
    '[Extended bio paragraph 02: Highlight collaborations with ambitious studios, founders, and cultural institutions—creating memorable digital flagship experiences.]',
  ],
  disciplines: [
    '01 · Art Direction',
    '02 · WebGL / GLSL',
    '03 · Design Systems',
    '04 · Kinetic Type',
    '05 · Spatial UI',
    '06 · Motion Architecture',
  ],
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
  socials: [
    { label: 'X / Twitter', url: '#social-x', placeholder: true },
    { label: 'GitHub', url: '#social-github', placeholder: true },
    { label: 'LinkedIn', url: '#social-linkedin', placeholder: true },
  ] as SocialLinkItem[],
};

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    slug: 'project-one',
    code: 'ARTIFACT // 01',
    title: '[PROJECT TITLE ONE]',
    year: '2026',
    discipline: 'Interactive · Topographic Shader',
    role: '[Lead Creative Technologist]',
    client: '[CLIENT / STUDIO PLACEHOLDER]',
    outcome: '[2026 · Placeholder Outcome Metric]',
    summary:
      '[Placeholder summary: An experimental WebGL terrain synthesizer translating real-time telemetry into sculptural monochrome elevation contours and tactile audio-visual feedback.]',
    challenge:
      '[Placeholder challenge: Describe the core creative or technical constraint solved in this project.]',
    approach:
      '[Placeholder approach: Detail the visual system, shader pipeline, typography, and interaction design crafted for this project.]',
    results: [
      '[Result Placeholder 01 — Key performance or engagement outcome]',
      '[Result Placeholder 02 — Recognition, launch impact, or adoption]',
    ],
    artworkType: 'topography',
    mediaSlots: [
      {
        id: '01-img-a',
        kind: 'image',
        label: '[IMAGE PLACEHOLDER 01 // HERO PLATE]',
        caption: 'FIG. 01A — Primary full-bleed interface composition',
        aspect: 'aspect-[16/10]',
      },
      {
        id: '01-vid-b',
        kind: 'video',
        label: '[VIDEO / MOTION REEL PLACEHOLDER 01]',
        caption: 'FIG. 01B — Real-time shader & scroll choreography capture',
        aspect: 'aspect-[16/9]',
      },
    ],
  },
  {
    index: '02',
    slug: 'project-two',
    code: 'ARTIFACT // 02',
    title: '[PROJECT TITLE TWO]',
    year: '2025',
    discipline: 'Editorial · Brand Monograph',
    role: '[Art Director & Front-End]',
    client: '[CLIENT / STUDIO PLACEHOLDER]',
    outcome: '[2025 · Placeholder Outcome Metric]',
    summary:
      '[Placeholder summary: A Swiss-inspired digital monograph for an architectural studio—pairing monumental serif typography with weighted page-turn transitions and hairline grids.]',
    challenge:
      '[Placeholder challenge: Describe the editorial hierarchy and pacing challenge addressed in this engagement.]',
    approach:
      '[Placeholder approach: Explain the grid system, typographic pairing, and custom motion choreography.]',
    results: [
      '[Result Placeholder 01 — Editorial or brand impact metric]',
      '[Result Placeholder 02 — Press, award, or client milestone]',
    ],
    artworkType: 'constructivist',
    mediaSlots: [
      {
        id: '02-img-a',
        kind: 'image',
        label: '[IMAGE PLACEHOLDER 02 // EDITORIAL SPREAD]',
        caption: 'FIG. 02A — Typographic spread & grid architecture',
        aspect: 'aspect-[16/10]',
      },
      {
        id: '02-vid-b',
        kind: 'video',
        label: '[VIDEO / MOTION REEL PLACEHOLDER 02]',
        caption: 'FIG. 02B — Page transition & interactive index study',
        aspect: 'aspect-[16/9]',
      },
    ],
  },
  {
    index: '03',
    slug: 'project-three',
    code: 'ARTIFACT // 03',
    title: '[PROJECT TITLE THREE]',
    year: '2025',
    discipline: 'Spatial UI · 3D Geometry',
    role: '[Design Engineer]',
    client: '[CLIENT / STUDIO PLACEHOLDER]',
    outcome: '[2025 · Placeholder Outcome Metric]',
    summary:
      '[Placeholder summary: A real-time 3D spatial inspection interface engineered for precision hardware visualization, combining zero-latency orbit controls with clinical HUD telemetry.]',
    challenge:
      '[Placeholder challenge: Balancing real-time 3D fidelity with instant load times and crisp legibility.]',
    approach:
      '[Placeholder approach: Custom WebGL pipeline, camera choreography, and minimal spatial HUD overlays.]',
    results: [
      '[Result Placeholder 01 — Rendering performance or conversion lift]',
      '[Result Placeholder 02 — Cross-device responsiveness milestone]',
    ],
    artworkType: 'wireframe3d',
    mediaSlots: [
      {
        id: '03-img-a',
        kind: 'image',
        label: '[IMAGE PLACEHOLDER 03 // SPATIAL VIEWPORT]',
        caption: 'FIG. 03A — 3D inspection state & HUD telemetry',
        aspect: 'aspect-[16/10]',
      },
      {
        id: '03-vid-b',
        kind: 'video',
        label: '[VIDEO / MOTION REEL PLACEHOLDER 03]',
        caption: 'FIG. 03B — Camera fly-in & wireframe X-ray toggle',
        aspect: 'aspect-[16/9]',
      },
    ],
  },
  {
    index: '04',
    slug: 'project-four',
    code: 'ARTIFACT // 04',
    title: '[PROJECT TITLE FOUR]',
    year: '2024',
    discipline: 'Creative Direction · Slit-Scan',
    role: '[Creative Director]',
    client: '[CLIENT / STUDIO PLACEHOLDER]',
    outcome: '[2024 · Placeholder Outcome Metric]',
    summary:
      '[Placeholder summary: An interactive kinetic ribbon and slit-scan exhibition archive celebrating experimental motion design and procedural typography.]',
    challenge:
      '[Placeholder challenge: Translating physical exhibition energy into an intuitive digital archive.]',
    approach:
      '[Placeholder approach: Procedural canvas visuals, kinetic type responses, and archival index navigation.]',
    results: [
      '[Result Placeholder 01 — Exhibition visitor or digital archive reach]',
      '[Result Placeholder 02 — Design community or client outcome]',
    ],
    artworkType: 'slitscan',
    mediaSlots: [
      {
        id: '04-img-a',
        kind: 'image',
        label: '[IMAGE PLACEHOLDER 04 // EXHIBITION ARCHIVE]',
        caption: 'FIG. 04A — Kinetic ribbon composition & index',
        aspect: 'aspect-[16/10]',
      },
      {
        id: '04-vid-b',
        kind: 'video',
        label: '[VIDEO / MOTION REEL PLACEHOLDER 04]',
        caption: 'FIG. 04B — Slit-scan motion study capture',
        aspect: 'aspect-[16/9]',
      },
    ],
  },
];
